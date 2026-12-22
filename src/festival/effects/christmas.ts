import type { FestivalEffect, FestivalEffectOptions } from '../types';
import {
  createManagedCanvasLayer,
  getRadialGlowSprite,
  isPointOverAvoid,
  type ManagedLayerContext,
} from './baseCanvas';

interface SnowFlake {
  x: number;
  y: number;
  depth: 0 | 1 | 2; // 0 = far, 1 = mid, 2 = near bokeh
  size: number;
  vy: number;
  vxBias: number;
  phase: number;
  freq: number;
  amp: number;
  rot: number;
  rotSpeed: number;
  alpha: number;
  crystalline: boolean;
  warmLit: boolean;
}

interface BurstSparkle {
  x: number;
  y: number;
  vx: number;
  vy: number;
  size: number;
  rot: number;
  vRot: number;
  star: boolean;
  color: string;
  life: number;
  maxLife: number;
}

interface TwinkleStar {
  xFrac: number;
  yFrac: number;
  r: number;
  phase: number;
  speed: number;
}

interface ShootingStar {
  x: number;
  y: number;
  vx: number;
  vy: number;
  life: number;
  maxLife: number;
}

interface HangingOrnament {
  anchorXFrac: number;
  anchorY: number;
  ropeLen: number;
  radius: number;
  angle: number;
  angVel: number;
  kind: 'bauble' | 'star';
  paletteIdx: number;
  phase: number;
}

interface DayGlitter {
  x: number;
  y: number;
  vy: number;
  vx: number;
  size: number;
  phase: number;
  rot: number;
}

interface AvoidBox {
  x: number;
  y: number;
  w: number;
  h: number;
}

export type TreePlacement = 'auto' | 'bottom-right' | 'bottom-left' | 'top-left' | 'top-right';

interface TreeBulb {
  u: number;
  v: number;
  paletteIdx: number;
  phase: number;
}

interface TreeLayout {
  baseX: number;
  baseY: number;
  height: number;
  width: number;
  spot: Exclude<TreePlacement, 'auto'>;
}

const TREE_CONFIG: {
  placement: TreePlacement;
  margin: number;
  offsets: Record<Exclude<TreePlacement, 'auto'>, { x: number; y: number }>;
} = {
  placement: 'auto',
  margin: 24,
  offsets: {
    'bottom-right': { x: -24, y: 0 },
    'bottom-left': { x: 24, y: 0 },
    'top-left': { x: 24, y: 84 },
    'top-right': { x: -24, y: 84 },
  },
};

const TREE_BULB_COLORS = [
  { hex: '#FFF4D2', rgba: 'rgba(255, 244, 210,' }, // warm white
  { hex: '#EF4444', rgba: 'rgba(239, 68, 68,' },   // festive red
  { hex: '#FBBF24', rgba: 'rgba(251, 191, 36,' },  // warm gold
  { hex: '#38BDF8', rgba: 'rgba(56, 189, 248,' },  // winter blue
];

const BULB_PALETTE = [
  { hex: '#FFF4D2', rgba: 'rgba(255, 244, 210,' }, // warm white
  { hex: '#EF4444', rgba: 'rgba(239, 68, 68,' },   // festive red
  { hex: '#22C55E', rgba: 'rgba(34, 197, 94,' },   // pine green
  { hex: '#FBBF24', rgba: 'rgba(251, 191, 36,' },  // warm gold
  { hex: '#38BDF8', rgba: 'rgba(56, 189, 248,' },  // winter ice blue
];

const ORNAMENT_PALETTES = [
  { hi: '#FCA5A5', mid: '#DC2626', lo: '#7F1D1D', reflect: '#FFF7ED' }, // crimson red
  { hi: '#FDE68A', mid: '#F59E0B', lo: '#92400E', reflect: '#FFFFFF' }, // champagne gold
  { hi: '#6EE7B7', mid: '#059669', lo: '#064E3B', reflect: '#ECFDF5' }, // deep emerald
  { hi: '#F8FAFC', mid: '#94A3B8', lo: '#334155', reflect: '#FFFFFF' }, // frosted silver
];

export function createChristmasEffect(): FestivalEffect {
  let layer: ManagedLayerContext | null = null;
  let hostEl: HTMLElement | null = null;
  let intensity = 1;
  let isPeak = false;
  let theme: 'night' | 'day' = 'night';
  let dayBlend = 0; // smoothly cross-fades 0 (night) <-> 1 (day) over 600ms
  let clock = 0;

  let flakes: SnowFlake[] = [];
  let sparkles: BurstSparkle[] = [];
  let stars: TwinkleStar[] = [];
  let shootingStars: ShootingStar[] = [];
  let ornaments: HangingOrnament[] = [];
  let dayGlitters: DayGlitter[] = [];

  // Wind & finale animation state
  let windGust = 0;
  let mouseWindImpulse = 0;
  let finaleBoost = 0; // decays from 1 -> 0 over ~4.2s
  let lightSyncPulse = 0; // synchronized golden flash across string lights

  // Night sleigh state
  let sleighActive = false;
  let sleighProgress = 0;
  let sleighTimer = 12; // first pass ~12s in Night mode, then every 42-56s
  let sleighSparkAccum = 0;
  let nextShootStarIn = 7;

  // Interactive pointer tracking
  let pointerPos: { x: number; y: number } | null = null;
  let pointerVel = { vx: 0, vy: 0 };
  let lastPointerTime = 0;
  let cachedAvoids: AvoidBox[] = [];
  let avoidTimer = 0;

  let toastEl: HTMLDivElement | null = null;
  let toastTimer: number | null = null;
  let toastRemoveTimer: number | null = null;
  let onHostMove: ((e: PointerEvent) => void) | null = null;
  let onHostClick: ((e: PointerEvent) => void) | null = null;
  let onResizeLayout: (() => void) | null = null;
  let hostResizeObs: ResizeObserver | null = null;
  let layoutRefreshTimers: number[] = [];

  // Christmas tree state & offscreen caches
  let treeLayout: TreeLayout | null = null;
  let treeLayoutDirty = true;
  let treeBulbs: TreeBulb[] = [];
  let treeHoverFlashTimer = 0; // seconds remaining of 2s fast light flash
  let treeHoverPuffCooldown = 0;
  let wasPointerNearTree = false;
  let treeStaticCache = new Map<string, HTMLCanvasElement>();

  const getAvoidBoxes = (): AvoidBox[] => {
    if (!hostEl) return [];
    const hostRect = hostEl.getBoundingClientRect();
    const out: AvoidBox[] = [];
    for (const sel of ['.hero-headline-avoid', '.hero-dashboard-avoid']) {
      const els = hostEl.querySelectorAll(sel);
      for (let i = 0; i < els.length; i++) {
        const r = els[i].getBoundingClientRect();
        out.push({
          x: r.left - hostRect.left,
          y: r.top - hostRect.top,
          w: r.width,
          h: r.height,
        });
      }
    }
    return out;
  };

  const getTreePlacementAvoidBoxes = (): AvoidBox[] => {
    if (!hostEl) return [];
    const hostRect = hostEl.getBoundingClientRect();
    const out: AvoidBox[] = [];
    const pushRect = (r: DOMRect) => {
      if (r.width <= 0 || r.height <= 0) return;
      if (r.bottom < hostRect.top - 10 || r.top > hostRect.bottom + 10) return;
      out.push({
        x: r.left - hostRect.left,
        y: r.top - hostRect.top,
        w: r.width,
        h: r.height,
      });
    };

    // Use tight bounding rects of visible children inside .hero-headline-avoid
    // (avoids blocking open horizontal space alongside narrower elements like the stat strip or centered mobile pills)
    const headlineCol = hostEl.querySelector('.hero-headline-avoid');
    if (headlineCol) {
      const children = headlineCol.children;
      for (let i = 0; i < children.length; i++) {
        const ch = children[i] as HTMLElement;
        if (ch.tagName === 'DIV' && ch.children.length > 0 && ch.querySelector('.grid, a, button, span')) {
          // For pill rows / CTA rows / stat grid wrappers, push tight child rects if stacked, or grid itself
          if (ch.querySelector('.grid')) {
            pushRect((ch.querySelector('.grid') as HTMLElement).getBoundingClientRect());
          } else {
            const sub = ch.children;
            for (let j = 0; j < sub.length; j++) {
              pushRect(sub[j].getBoundingClientRect());
            }
          }
        } else {
          pushRect(ch.getBoundingClientRect());
        }
      }
    }

    const selectors = [
      '.hero-dashboard-avoid',
      'button',
      '[aria-label="Dismiss festival greeting"]',
    ];
    for (const sel of selectors) {
      const els = hostEl.querySelectorAll(sel);
      for (let i = 0; i < els.length; i++) {
        const node = sel === '[aria-label="Dismiss festival greeting"]' ? els[i].parentElement : els[i];
        if (node) pushRect(node.getBoundingClientRect());
      }
    }

    const chatDock = document.querySelector('[title*="Signatures AI Copilot"]');
    if (chatDock) pushRect(chatDock.getBoundingClientRect());
    const chatTipClose = document.querySelector('[aria-label="Close Siggy tip"]');
    if (chatTipClose?.parentElement) pushRect(chatTipClose.parentElement.getBoundingClientRect());

    const navs = document.querySelectorAll('nav');
    for (let i = 0; i < navs.length; i++) {
      pushRect(navs[i].getBoundingClientRect());
    }

    return out;
  };

  const boxesOverlap = (a: AvoidBox, b: AvoidBox, margin: number): boolean =>
    a.x < b.x + b.w + margin &&
    a.x + a.w + margin > b.x &&
    a.y < b.y + b.h + margin &&
    a.y + a.h + margin > b.y;

  const ensureTreeBulbs = () => {
    if (treeBulbs.length > 0) return;
    const count = 26;
    for (let i = 0; i < count; i++) {
      const t = i / (count - 1);
      const yFrac = 0.24 + t * 0.65;
      const halfSpan = Math.max(0.08, (1 - yFrac) * 0.46);
      const turns = t * Math.PI * 5.2 + 0.55;
      treeBulbs.push({
        u: Math.sin(turns) * halfSpan,
        v: -yFrac,
        paletteIdx: i % TREE_BULB_COLORS.length,
        phase: i * 0.65,
      });
    }
  };

  const computeTreeLayout = (w: number, h: number): TreeLayout | null => {
    if (!hostEl || w < 120 || h < 180) return null;
    ensureTreeBulbs();

    const isMobile = layer ? layer.isMobile : w < 640;
    const height = isMobile ? 86 : Math.max(150, Math.min(235, Math.round(h * 0.27)));
    const width = Math.round(height * 0.72);
    const avoids = getTreePlacementAvoidBoxes();
    const margin = isMobile ? Math.min(18, TREE_CONFIG.margin) : TREE_CONFIG.margin;
    const hostRect = hostEl.getBoundingClientRect();

    const dashEl = hostEl.querySelector('.hero-dashboard-avoid');
    const dashRect = dashEl ? dashEl.getBoundingClientRect() : null;
    const dashLeft = dashRect ? dashRect.left - hostRect.left : w * 0.56;
    const dashRight = dashRect ? dashRect.right - hostRect.left : w * 0.84;
    const dashBottom = dashRect ? dashRect.bottom - hostRect.top : h * 0.76;
    const dashCenter = dashRect ? dashLeft + dashRect.width * 0.5 : w * 0.7;
    const rightOpenMidX = Math.min(w - width * 0.5 - 16, Math.max(dashRight + width * 0.5 + 16, (dashRight + w) * 0.5));
    const rightOpenBottomY = Math.min(h - 138, Math.max(height + 92, dashBottom));

    const fitsCleanly = (cx: number, bottomY: number, padMargin: number): boolean => {
      const box: AvoidBox = {
        x: cx - width * 0.5,
        y: bottomY - height,
        w: width,
        h: height,
      };
      if (box.x < 8 || box.x + box.w > w - 8 || box.y < 8 || box.y + box.h > h + 2) {
        return false;
      }
      for (let i = 0; i < avoids.length; i++) {
        if (boxesOverlap(box, avoids[i], padMargin)) return false;
      }
      return true;
    };

    const pickFromCandidates = (
      list: Array<{ spot: Exclude<TreePlacement, 'auto'>; x: number; y: number }>,
      padMargin: number
    ): TreeLayout | null => {
      for (const c of list) {
        if (fitsCleanly(c.x, c.y, padMargin)) {
          return { baseX: c.x, baseY: c.y, height, width, spot: c.spot };
        }
      }
      return null;
    };

    const brOff = TREE_CONFIG.offsets['bottom-right'];
    const blOff = TREE_CONFIG.offsets['bottom-left'];
    const tlOff = TREE_CONFIG.offsets['top-left'];
    const trOff = TREE_CONFIG.offsets['top-right'];

    if (TREE_CONFIG.placement !== 'auto') {
      const p = TREE_CONFIG.placement;
      if (p === 'bottom-right') {
        return { baseX: w - width * 0.5 + brOff.x, baseY: h + brOff.y, height, width, spot: p };
      }
      if (p === 'bottom-left') {
        return { baseX: width * 0.5 + blOff.x, baseY: h + blOff.y, height, width, spot: p };
      }
      if (p === 'top-left') {
        return { baseX: width * 0.5 + tlOff.x, baseY: tlOff.y + height, height, width, spot: p };
      }
      return { baseX: w - width * 0.5 + trOff.x, baseY: trOff.y + height, height, width, spot: p };
    }

    const candidates: Array<{ spot: Exclude<TreePlacement, 'auto'>; x: number; y: number }> = [
      // 1) Open right-side vertical sky beside dashboard card (above Siggy dock)
      { spot: 'bottom-right', x: rightOpenMidX, y: rightOpenBottomY },
      { spot: 'bottom-right', x: w - width * 0.5 - 22, y: rightOpenBottomY },
      // 2) Fallback clear slots near dashboard bottom corners or left edge
      { spot: 'bottom-right', x: dashLeft - width * 0.65, y: h + brOff.y },
      { spot: 'bottom-right', x: dashCenter, y: h + brOff.y },
      { spot: 'bottom-left', x: width * 0.5 + blOff.x, y: h + blOff.y },
      { spot: 'bottom-left', x: 360, y: h + blOff.y },
      { spot: 'bottom-left', x: w * 0.48, y: h + blOff.y },
      { spot: 'top-left', x: width * 0.5 + tlOff.x, y: tlOff.y + height },
      { spot: 'top-right', x: w - width * 0.5 + trOff.x, y: trOff.y + height },
    ];

    const strictHit = pickFromCandidates(candidates, margin);
    if (strictHit) return strictHit;

    const relaxedHit = pickFromCandidates(candidates, 12);
    if (relaxedHit) return relaxedHit;

    const zeroMarginHit = pickFromCandidates(candidates, 4);
    if (zeroMarginHit) return zeroMarginHit;

    let bestX = isMobile ? w - width * 0.5 - 10 : Math.max(width * 0.5 + 14, w * 0.54);
    let bestArea = Infinity;
    for (let cx = width * 0.5 + 8; cx <= w - width * 0.5 - 8; cx += 14) {
      const box = { x: cx - width * 0.5, y: h - height, w: width, h: height };
      let overlapArea = 0;
      for (let i = 0; i < avoids.length; i++) {
        const a = avoids[i];
        const ix = Math.max(0, Math.min(box.x + box.w, a.x + a.w + 8) - Math.max(box.x, a.x - 8));
        const iy = Math.max(0, Math.min(box.y + box.h, a.y + a.h + 8) - Math.max(box.y, a.y - 8));
        overlapArea += ix * iy;
      }
      if (overlapArea < bestArea) {
        bestArea = overlapArea;
        bestX = cx;
      }
    }
    return {
      baseX: bestX,
      baseY: h,
      height,
      width,
      spot: bestX > w * 0.5 ? 'bottom-right' : 'bottom-left',
    };
  };

  const inAnyAvoid = (x: number, y: number, pad = 14): boolean => {
    for (let i = 0; i < cachedAvoids.length; i++) {
      const b = cachedAvoids[i];
      if (x >= b.x - pad && x <= b.x + b.w + pad && y >= b.y - pad && y <= b.y + b.h + pad) {
        return true;
      }
    }
    return false;
  };

  const targetFlakeCount = (): number => {
    const snowStrength = Math.max(0.72, intensity);
    if (!layer) return 180;
    const baseMax = layer.isMobile ? 220 : 440;
    const capRoom = Math.max(80, Math.floor(layer.particleCap * 0.62));
    return Math.min(capRoom, Math.max(70, Math.round(baseMax * snowStrength * layer.qualityScale)));
  };

  const makeFlake = (randomY: boolean): SnowFlake => {
    const w = layer?.width || 1200;
    const h = layer?.height || 800;
    const roll = Math.random();
    const depth: 0 | 1 | 2 = roll < 0.5 ? 0 : roll < 0.86 ? 1 : 2;
    const crystalline = depth > 0 && Math.random() < (depth === 1 ? 0.08 : 0.14);

    let size: number;
    let vy: number;
    let alpha: number;
    if (depth === 0) {
      size = 1.2 + Math.random() * 1.4;
      vy = 18 + Math.random() * 16;
      alpha = 0.28 + Math.random() * 0.25;
    } else if (depth === 1) {
      size = crystalline ? 5.5 + Math.random() * 4.5 : 2.5 + Math.random() * 2.2;
      vy = 36 + Math.random() * 26;
      alpha = 0.55 + Math.random() * 0.3;
    } else {
      size = crystalline ? 9 + Math.random() * 5 : 7 + Math.random() * 9;
      vy = 64 + Math.random() * 40;
      alpha = 0.34 + Math.random() * 0.26;
    }

    return {
      x: Math.random() * w,
      y: randomY ? Math.random() * h : -18 - Math.random() * 40,
      depth,
      size,
      vy,
      vxBias: (Math.random() - 0.42) * 14,
      phase: Math.random() * Math.PI * 2,
      freq: 0.7 + Math.random() * 1.2,
      amp: (depth === 0 ? 8 : depth === 1 ? 16 : 26) * (0.6 + Math.random() * 0.8),
      rot: Math.random() * Math.PI * 2,
      rotSpeed: (Math.random() - 0.5) * 0.7,
      alpha,
      crystalline,
      warmLit: Math.random() < 0.22,
    };
  };

  const syncPools = () => {
    if (!layer) return;
    const w = layer.width;
    const h = layer.height;

    const desiredFlakes = targetFlakeCount();
    while (flakes.length < desiredFlakes) flakes.push(makeFlake(true));
    if (flakes.length > desiredFlakes) flakes.length = desiredFlakes;

    const starCount = Math.round((layer.isMobile ? 28 : 65) * intensity);
    while (stars.length < starCount) {
      stars.push({
        xFrac: 0.02 + Math.random() * 0.96,
        yFrac: 0.04 + Math.random() * 0.58,
        r: 0.8 + Math.random() * 1.5,
        phase: Math.random() * Math.PI * 2,
        speed: 1.2 + Math.random() * 2.4,
      });
    }
    if (stars.length > starCount) stars.length = starCount;

    const desiredOrnaments = Math.max(4, Math.min(6, Math.round(3.5 + 2.5 * intensity)));
    if (ornaments.length !== desiredOrnaments) {
      const specs: Array<{ xFrac: number; dropFrac: number; kind: 'bauble' | 'star'; pal: number; rad: number }> = [
        { xFrac: 0.055, dropFrac: 0.145, kind: 'bauble', pal: 0, rad: 13 },
        { xFrac: 0.94, dropFrac: 0.14, kind: 'bauble', pal: 1, rad: 14 },
        { xFrac: 0.125, dropFrac: 0.105, kind: 'star', pal: 1, rad: 11 },
        { xFrac: 0.875, dropFrac: 0.195, kind: 'bauble', pal: 2, rad: 13 },
        { xFrac: 0.545, dropFrac: 0.115, kind: 'bauble', pal: 3, rad: 12 },
        { xFrac: 0.625, dropFrac: 0.155, kind: 'star', pal: 3, rad: 11 },
      ];
      const anchorY = h < 640 ? 64 : 74;
      ornaments = specs.slice(0, desiredOrnaments).map((sp, i) => ({
        anchorXFrac: sp.xFrac,
        anchorY,
        ropeLen: Math.max(46, Math.min(135, h * sp.dropFrac)),
        radius: layer?.isMobile ? Math.round(sp.rad * 0.82) : sp.rad,
        angle: (i % 2 === 0 ? 1 : -1) * 0.05,
        angVel: 0,
        kind: sp.kind,
        paletteIdx: sp.pal,
        phase: i * 1.1,
      }));
    }

    const glitterTarget = Math.max(8, Math.round((layer.isMobile ? 14 : 28) * intensity));
    while (dayGlitters.length < glitterTarget) {
      dayGlitters.push({
        x: Math.random() * w,
        y: Math.random() * h,
        vy: 10 + Math.random() * 14,
        vx: (Math.random() - 0.5) * 10,
        size: 2 + Math.random() * 2.5,
        phase: Math.random() * Math.PI * 2,
        rot: Math.random() * Math.PI * 2,
      });
    }
    if (dayGlitters.length > glitterTarget) dayGlitters.length = glitterTarget;
  };

  const spawnSnowPuff = (cx: number, cy: number, count = 28, goldenRatio = 0.35) => {
    if (!layer) return;
    const maxAllowed = Math.max(40, layer.particleCap - flakes.length);
    const addCount = Math.min(count, Math.max(0, maxAllowed - sparkles.length));
    for (let i = 0; i < addCount; i++) {
      const ang = Math.random() * Math.PI * 2;
      const spd = 45 + Math.random() * 145;
      const isGold = Math.random() < goldenRatio;
      sparkles.push({
        x: cx,
        y: cy,
        vx: Math.cos(ang) * spd,
        vy: Math.sin(ang) * spd - 35,
        size: isGold ? 2.5 + Math.random() * 3.5 : 2 + Math.random() * 2.5,
        rot: Math.random() * Math.PI * 2,
        vRot: (Math.random() - 0.5) * 5,
        star: isGold || Math.random() < 0.35,
        color: isGold ? (Math.random() < 0.5 ? '#FBBF24' : '#FDE68A') : '#FFFFFF',
        life: 0,
        maxLife: 0.75 + Math.random() * 0.85,
      });
    }
  };

  const showMerryChristmasToast = () => {
    if (!hostEl) return;
    if (toastTimer !== null) clearTimeout(toastTimer);
    if (toastRemoveTimer !== null) clearTimeout(toastRemoveTimer);
    toastEl?.remove();

    const isDayMode = theme === 'day';
    const isCompact = layer ? layer.isMobile : window.innerWidth < 640;
    const el = document.createElement('div');
    el.setAttribute('data-xmas-toast', '1');
    el.textContent = '✨ Merry Christmas ✨';
    const posCss = isCompact
      ? 'position:absolute;top:66px;left:50%;transform:translateX(-50%);z-index:35;padding:5px 14px;border-radius:999px;font-family:"Space Grotesk",sans-serif;font-weight:800;font-size:11px;letter-spacing:0.1em;text-transform:uppercase;white-space:nowrap;pointer-events:none;transition:opacity 0.5s ease;opacity:1;'
      : 'position:absolute;top:92px;left:50%;transform:translateX(-50%);z-index:35;padding:9px 22px;border-radius:999px;font-family:"Space Grotesk",sans-serif;font-weight:800;font-size:13px;letter-spacing:0.12em;text-transform:uppercase;white-space:nowrap;pointer-events:none;transition:opacity 0.5s ease;opacity:1;';
    el.style.cssText = isDayMode
      ? `${posCss}background:rgba(255,255,255,0.95);border:1px solid rgba(180,83,9,0.55);color:#78350F;box-shadow:0 12px 32px rgba(0,0,0,0.18);`
      : `${posCss}background:rgba(11,13,19,0.92);border:1px solid rgba(251,191,36,0.72);color:#FDE68A;box-shadow:0 12px 32px rgba(0,0,0,0.6),0 0 22px rgba(251,191,36,0.28);`;
    hostEl.appendChild(el);
    toastEl = el;

    toastTimer = window.setTimeout(() => {
      if (toastEl === el) el.style.opacity = '0';
      toastRemoveTimer = window.setTimeout(() => {
        if (toastEl === el) {
          el.remove();
          toastEl = null;
        }
      }, 500);
    }, 3000);
  };

  const triggerFinale = () => {
    if (!layer) return;
    finaleBoost = 1;
    lightSyncPulse = 1;
    mouseWindImpulse += 130;

    // Synchronized golden star burst along the top garland
    const w = layer.width;
    const bursts = layer.isMobile ? 4 : 7;
    for (let i = 0; i < bursts; i++) {
      const bx = w * (0.12 + (0.76 * i) / Math.max(1, bursts - 1));
      spawnSnowPuff(bx, 86, layer.isMobile ? 16 : 24, 0.72);
    }
    // Kick ornaments into festive swing
    ornaments.forEach((o, i) => {
      o.angVel += (i % 2 === 0 ? 1 : -1) * 1.4;
    });

    showMerryChristmasToast();
  };

  const drawFourPointStar = (
    ctx: CanvasRenderingContext2D,
    x: number,
    y: number,
    r: number,
    rot: number,
    color: string,
    alpha: number
  ) => {
    ctx.save();
    ctx.translate(x, y);
    ctx.rotate(rot);
    ctx.globalAlpha = alpha;
    ctx.fillStyle = color;
    ctx.beginPath();
    for (let i = 0; i < 8; i++) {
      const rad = i % 2 === 0 ? r : r * 0.28;
      const a = (i * Math.PI) / 4;
      if (i === 0) ctx.moveTo(Math.cos(a) * rad, Math.sin(a) * rad);
      else ctx.lineTo(Math.cos(a) * rad, Math.sin(a) * rad);
    }
    ctx.closePath();
    ctx.fill();
    ctx.restore();
  };

  const drawFivePointStar = (
    ctx: CanvasRenderingContext2D,
    cx: number,
    cy: number,
    outerR: number,
    innerR: number
  ) => {
    ctx.beginPath();
    for (let i = 0; i < 10; i++) {
      const r = i % 2 === 0 ? outerR : innerR;
      const a = -Math.PI / 2 + (i * Math.PI) / 5;
      const px = cx + Math.cos(a) * r;
      const py = cy + Math.sin(a) * r;
      if (i === 0) ctx.moveTo(px, py);
      else ctx.lineTo(px, py);
    }
    ctx.closePath();
  };

  const drawCrystalSnowflake = (
    ctx: CanvasRenderingContext2D,
    x: number,
    y: number,
    r: number,
    rot: number,
    alpha: number,
    isDayMode: boolean
  ) => {
    ctx.save();
    ctx.translate(x, y);
    ctx.rotate(rot);
    ctx.globalAlpha = alpha;
    ctx.lineCap = 'round';

    if (isDayMode) {
      ctx.strokeStyle = 'rgba(100, 116, 139, 0.45)';
      ctx.lineWidth = Math.max(1.4, r * 0.24);
      for (let arm = 0; arm < 6; arm++) {
        const a = (arm * Math.PI) / 3;
        const ca = Math.cos(a);
        const sa = Math.sin(a);
        ctx.beginPath();
        ctx.moveTo(0, 0);
        ctx.lineTo(ca * r, sa * r);
        ctx.stroke();
      }
    }

    ctx.strokeStyle = isDayMode ? '#FFFFFF' : '#E0F2FE';
    ctx.lineWidth = Math.max(1, r * 0.14);
    for (let arm = 0; arm < 6; arm++) {
      ctx.save();
      ctx.rotate((arm * Math.PI) / 3);
      ctx.beginPath();
      ctx.moveTo(0, 0);
      ctx.lineTo(0, -r);
      // Sub-branches at 50% and 76% along arm
      ctx.moveTo(0, -r * 0.48);
      ctx.lineTo(-r * 0.24, -r * 0.66);
      ctx.moveTo(0, -r * 0.48);
      ctx.lineTo(r * 0.24, -r * 0.66);
      ctx.moveTo(0, -r * 0.76);
      ctx.lineTo(-r * 0.16, -r * 0.9);
      ctx.moveTo(0, -r * 0.76);
      ctx.lineTo(r * 0.16, -r * 0.9);
      ctx.stroke();
      ctx.restore();
    }
    ctx.restore();
  };

  const drawNightExtras = (ctx: CanvasRenderingContext2D, w: number, h: number) => {
    // 1. Twinkling starfield in open sky (strictly outside headline & dashboard card)
    ctx.save();
    for (let i = 0; i < stars.length; i++) {
      const s = stars[i];
      const sx = s.xFrac * w;
      const sy = s.yFrac * h;
      if (inAnyAvoid(sx, sy, 18)) continue;
      const tw = 0.28 + 0.62 * (0.5 + 0.5 * Math.sin(clock * s.speed + s.phase));
      ctx.fillStyle = `rgba(241, 245, 249, ${tw * intensity})`;
      ctx.beginPath();
      ctx.arc(sx, sy, s.r, 0, Math.PI * 2);
      ctx.fill();
      if (s.r > 1.7 && tw > 0.72) {
        drawFourPointStar(ctx, sx, sy, s.r * 2.4, 0, '#FFFBEB', (tw - 0.4) * intensity * 0.75);
      }
    }

    // 2. Shooting stars
    if (shootingStars.length > 0) {
      ctx.globalCompositeOperation = 'lighter';
      for (const sh of shootingStars) {
        const t = sh.life / sh.maxLife;
        const a = Math.sin(t * Math.PI) * 0.85 * intensity;
        const tailLen = 58;
        const mag = Math.hypot(sh.vx, sh.vy) || 1;
        const tx = sh.x - (sh.vx / mag) * tailLen;
        const ty = sh.y - (sh.vy / mag) * tailLen;
        const g = ctx.createLinearGradient(tx, ty, sh.x, sh.y);
        g.addColorStop(0, 'rgba(255,255,255,0)');
        g.addColorStop(1, `rgba(224,242,254,${a})`);
        ctx.strokeStyle = g;
        ctx.lineWidth = 2;
        ctx.beginPath();
        ctx.moveTo(tx, ty);
        ctx.lineTo(sh.x, sh.y);
        ctx.stroke();
      }
    }
    ctx.restore();

    // 3. Santa's sleigh + 3 reindeer silhouette crossing upper-right open sky every ~45s
    if (sleighActive) {
      const p = sleighProgress;
      const startX = w * 0.56;
      const endX = w * 0.99;
      const sx = startX + (endX - startX) * p;
      const arcLift = Math.sin(p * Math.PI) * h * 0.08;
      const sy = h * 0.19 - arcLift;
      const scale = Math.max(0.45, Math.min(1.05, (w * 0.12) / 150));

      ctx.save();
      ctx.translate(sx, sy);
      ctx.scale(scale, scale);

      // Soft moonlit rim halo behind silhouette so it stands out sharply on dark night sky
      const halo = getRadialGlowSprite('rgba(253, 230, 138,', 48);
      ctx.globalCompositeOperation = 'lighter';
      ctx.globalAlpha = 0.24 * intensity;
      ctx.drawImage(halo, -35, -36, 175, 72);

      ctx.globalCompositeOperation = 'source-over';
      ctx.globalAlpha = 0.88 * Math.min(1, Math.sin(p * Math.PI) * 3.2);
      ctx.fillStyle = '#090D16';
      ctx.strokeStyle = 'rgba(253, 230, 138, 0.55)';
      ctx.lineWidth = 1.1;

      // Sleigh body & runners (at x: 0..42)
      ctx.beginPath();
      ctx.moveTo(0, 6);
      ctx.quadraticCurveTo(8, 16, 28, 15);
      ctx.lineTo(36, 4);
      ctx.quadraticCurveTo(30, -4, 22, 2);
      ctx.lineTo(10, 2);
      ctx.quadraticCurveTo(4, -5, 0, 6);
      ctx.closePath();
      ctx.fill();
      ctx.stroke();

      // Sleigh runners
      ctx.beginPath();
      ctx.moveTo(-4, 18);
      ctx.quadraticCurveTo(18, 22, 42, 16);
      ctx.stroke();

      // Santa torso + hat cap silhouette seated inside
      ctx.beginPath();
      ctx.arc(17, -1, 4.5, 0, Math.PI * 2);
      ctx.arc(18, -7, 3, 0, Math.PI * 2);
      ctx.fill();

      // Reins line to reindeer team
      ctx.strokeStyle = 'rgba(251, 191, 36, 0.48)';
      ctx.lineWidth = 0.9;
      ctx.beginPath();
      ctx.moveTo(30, 4);
      ctx.lineTo(126, 2);
      ctx.stroke();

      // 3 leaping reindeer silhouettes
      ctx.fillStyle = '#090D16';
      ctx.strokeStyle = 'rgba(253, 230, 138, 0.5)';
      const deerXs = [60, 92, 124];
      deerXs.forEach((dx, di) => {
        const gallop = Math.sin(clock * 7 + di * 1.4) * 2.5;
        ctx.save();
        ctx.translate(dx, -2 + gallop * 0.5);
        // Body
        ctx.beginPath();
        ctx.ellipse(0, 4, 8, 3.6, -0.15, 0, Math.PI * 2);
        ctx.fill();
        ctx.stroke();
        // Neck & Head
        ctx.beginPath();
        ctx.moveTo(5, 2);
        ctx.lineTo(10, -4);
        ctx.lineTo(13, -3);
        ctx.lineTo(9, 4);
        ctx.closePath();
        ctx.fill();
        // Antlers
        ctx.beginPath();
        ctx.moveTo(9, -4);
        ctx.lineTo(7, -10);
        ctx.moveTo(10, -4);
        ctx.lineTo(12, -9);
        ctx.stroke();
        // Animated legs
        ctx.beginPath();
        ctx.moveTo(-5, 6);
        ctx.lineTo(-10, 12 + gallop);
        ctx.moveTo(5, 6);
        ctx.lineTo(10, 11 - gallop);
        ctx.stroke();
        // Lead reindeer subtle red nose dot
        if (di === 2) {
          ctx.fillStyle = '#EF4444';
          ctx.beginPath();
          ctx.arc(13.5, -3.2, 1.5, 0, Math.PI * 2);
          ctx.fill();
          ctx.fillStyle = '#090D16';
        }
        ctx.restore();
      });

      ctx.restore();
    }
  };

  const drawDayExtras = (ctx: CanvasRenderingContext2D, w: number, h: number) => {
    ctx.save();
    // 1. Subtle cool winter frost vignette at the 4 corners
    const cornerR = Math.max(w, h) * 0.28;
    const drawCornerFrost = (cx: number, cy: number) => {
      const g = ctx.createRadialGradient(cx, cy, 0, cx, cy, cornerR);
      g.addColorStop(0, `rgba(224, 242, 254, ${0.22 * intensity})`);
      g.addColorStop(1, 'rgba(224, 242, 254, 0)');
      ctx.fillStyle = g;
      ctx.fillRect(cx === 0 ? 0 : w - cornerR, cy === 0 ? 0 : h - cornerR, cornerR, cornerR);
    };
    drawCornerFrost(0, 0);
    drawCornerFrost(w, 0);

    // 2. Slow soft warm-winter morning sunbeams from top-left
    const rayAngles = [0.22, 0.36, 0.52];
    rayAngles.forEach((ang, i) => {
      const sway = Math.sin(clock * 0.25 + i * 1.3) * 0.04;
      const a = ang + sway;
      const len = Math.max(w, h) * 0.95;
      ctx.save();
      ctx.beginPath();
      ctx.moveTo(-40, -20);
      ctx.lineTo(Math.cos(a - 0.05) * len, Math.sin(a - 0.05) * len);
      ctx.lineTo(Math.cos(a + 0.07) * len, Math.sin(a + 0.07) * len);
      ctx.closePath();
      const grad = ctx.createLinearGradient(0, 0, Math.cos(a) * len * 0.7, Math.sin(a) * len * 0.7);
      grad.addColorStop(0, `rgba(255, 251, 235, ${0.14 * intensity})`);
      grad.addColorStop(0.6, `rgba(254, 243, 199, ${0.05 * intensity})`);
      grad.addColorStop(1, 'rgba(254, 243, 199, 0)');
      ctx.fillStyle = grad;
      ctx.fill();
      ctx.restore();
    });

    // 3. Soft drifting golden glitter specks (normal blend for crisp Day visibility)
    for (const gl of dayGlitters) {
      const twinkle = 0.45 + 0.55 * Math.sin(clock * 3.5 + gl.phase);
      const a = twinkle * 0.65 * intensity * (inAnyAvoid(gl.x, gl.y, 10) ? 0.35 : 1);
      drawFourPointStar(ctx, gl.x, gl.y, gl.size, gl.rot, '#D97706', a);
    }
    ctx.restore();
  };

  const getGarlandPoint = (t: number, w: number, h: number): { x: number; y: number } => {
    const isMobile = layer?.isMobile ?? false;
    const baseAnchorY = isMobile ? 64 : 74;
    const spanDip = 16;
    const anchors = isMobile ? 4 : 6;
    const swayX = (windGust + mouseWindImpulse * 0.15) * 0.05;
    const clampedT = Math.max(0, Math.min(1, t));
    const seg = clampedT * (anchors - 1);
    const localT = seg - Math.floor(seg);
    const sag = 4 * spanDip * localT * (1 - localT);
    const windLift = Math.sin(clock * 1.4 + clampedT * 8) * 1.4;
    return {
      x: clampedT * w + swayX * Math.sin(clampedT * Math.PI * 2),
      y: Math.min(h * 0.14, baseAnchorY + sag + windLift),
    };
  };

  const drawStringLights = (ctx: CanvasRenderingContext2D, w: number, h: number) => {
    const isDayMode = theme === 'day';
    const isMobile = layer?.isMobile ?? false;
    const patternIdx = Math.floor(clock / 20) % 5; // 5 patterns cycle every 20s

    const garlandCount = 1;
    for (let gIdx = 0; gIdx < garlandCount; gIdx++) {
      const bulbTotal = Math.max(24, Math.round((isMobile ? 24 : 42) * Math.max(0.78, intensity)));

      // 1. Crisp smooth catenary wire (single source of truth shared with bulbs & ornaments)
      ctx.save();
      ctx.strokeStyle = isDayMode ? 'rgba(51, 65, 85, 0.34)' : 'rgba(148, 163, 184, 0.32)';
      ctx.lineWidth = 1.25;
      ctx.lineCap = 'round';
      ctx.lineJoin = 'round';
      ctx.beginPath();
      const steps = 96;
      for (let i = 0; i <= steps; i++) {
        const pt = getGarlandPoint(i / steps, w, h);
        if (i === 0) ctx.moveTo(pt.x, pt.y);
        else ctx.lineTo(pt.x, pt.y);
      }
      ctx.stroke();

      // 2. Teardrop glass bulbs along exact wire path
      for (let i = 0; i < bulbTotal; i++) {
        const t = (i + 0.5) / bulbTotal;
        const pt = getGarlandPoint(t, w, h);
        const bx = pt.x;
        const by = pt.y;
        const pal = BULB_PALETTE[(i + gIdx * 2) % BULB_PALETTE.length];

        let lit = 0.85;
        if (lightSyncPulse > 0.02) {
          lit = 0.7 + 0.5 * Math.sin(clock * 14 + i * 0.35);
        } else if (patternIdx === 0) {
          // 0: steady gentle warmth
          lit = 0.78 + 0.18 * Math.sin(clock * 2 + i * 0.7);
        } else if (patternIdx === 1) {
          // 1: chase wave
          const wave = Math.sin(clock * 5 - i * 0.75);
          lit = wave > 0 ? 0.35 + wave * 0.65 : 0.25;
        } else if (patternIdx === 2) {
          // 2: alternate
          const evenBeat = Math.floor(clock * 1.8) % 2 === 0;
          lit = (i % 2 === 0) === evenBeat ? 1.0 : 0.28;
        } else if (patternIdx === 3) {
          // 3: random sparkle twinkle
          const hVal = Math.sin(i * 12.9898 + Math.floor(clock * 3.5) * 4.1414);
          lit = hVal > 0.25 ? 1.0 : 0.38;
        } else {
          // 4: slow fade breathe wave
          lit = 0.25 + 0.75 * (0.5 + 0.5 * Math.sin(clock * 2.2 - t * Math.PI * 4));
        }

        const bulbStrength = lit * (0.45 + 0.55 * intensity);
        const useGoldFlash = lightSyncPulse > 0.1;
        const glowRgba = useGoldFlash ? 'rgba(251, 191, 36,' : pal.rgba;
        const coreHex = useGoldFlash ? '#FEF3C7' : pal.hex;

        // Glow halo
        ctx.save();
        if (!isDayMode) ctx.globalCompositeOperation = 'lighter';
        const glowR = (isDayMode ? 13 : 22) * (0.7 + 0.45 * bulbStrength);
        const sprite = getRadialGlowSprite(glowRgba, 32);
        ctx.globalAlpha = (isDayMode ? 0.38 : 0.68) * bulbStrength;
        ctx.drawImage(sprite, bx - glowR, by + 5 - glowR, glowR * 2, glowR * 2);
        ctx.restore();

        // Metallic socket cap
        ctx.fillStyle = isDayMode ? '#334155' : '#475569';
        ctx.fillRect(bx - 2, by - 1, 4, 3.5);

        // Teardrop bulb glass body
        ctx.save();
        ctx.translate(bx, by + 2.5);
        ctx.rotate(Math.sin(clock * 1.5 + i) * 0.05 + windGust * 0.002);
        ctx.beginPath();
        ctx.moveTo(0, 0);
        ctx.bezierCurveTo(3.4, 2.2, 3.6, 7.2, 0, 8.8);
        ctx.bezierCurveTo(-3.6, 7.2, -3.4, 2.2, 0, 0);
        ctx.closePath();
        ctx.globalAlpha = 0.42 + 0.58 * bulbStrength;
        ctx.fillStyle = coreHex;
        ctx.fill();
        if (isDayMode) {
          ctx.strokeStyle = 'rgba(15, 23, 42, 0.38)';
          ctx.lineWidth = 0.7;
          ctx.stroke();
        }
        // Bright inner specular highlight
        ctx.fillStyle = '#FFFFFF';
        ctx.globalAlpha = 0.75 * bulbStrength;
        ctx.beginPath();
        ctx.arc(-0.9, 4.2, 0.95, 0, Math.PI * 2);
        ctx.fill();
        ctx.restore();
      }
      ctx.restore();
    }
  };

  const drawHangingOrnaments = (ctx: CanvasRenderingContext2D, w: number, h: number, dt: number) => {
    const isDayMode = theme === 'day';
    const windTorque = (windGust + mouseWindImpulse * 0.6) * 0.014;

    for (let i = 0; i < ornaments.length; i++) {
      const o = ornaments[i];
      // Pendulum step
      const gOverL = 12 / Math.max(0.45, o.ropeLen / 100);
      const breeze = windTorque + Math.sin(clock * 1.3 + o.phase) * 0.14;
      const angAcc = -gOverL * Math.sin(o.angle) + breeze - 0.62 * o.angVel;
      o.angVel += angAcc * dt;
      o.angle = Math.max(-0.62, Math.min(0.62, o.angle + o.angVel * dt));

      // Lock ornament anchor directly onto the live garland wire curve (zero gap / zero misalignment)
      const anchorPt = getGarlandPoint(o.anchorXFrac, w, h);
      const ax = anchorPt.x;
      const ay = anchorPt.y;
      o.anchorY = ay;
      const bx = ax + Math.sin(o.angle) * o.ropeLen;
      const by = ay + Math.cos(o.angle) * o.ropeLen;

      // Hover velocity nudge near ornament
      if (pointerPos) {
        const dist = Math.hypot(pointerPos.x - bx, pointerPos.y - by);
        if (dist < o.radius * 3.2) {
          o.angVel += Math.max(-2.5, Math.min(2.5, pointerVel.vx * 0.0022));
        }
      }

      // Skip overlap with hero text boxes just in case of small viewports
      if (inAnyAvoid(bx, by, 6)) continue;

      ctx.save();
      ctx.globalAlpha = Math.min(1, 0.55 + 0.45 * intensity);

      // Tiny gold clip bead seated directly on the garland wire
      ctx.fillStyle = isDayMode ? '#B45309' : '#FBBF24';
      ctx.beginPath();
      ctx.arc(ax, ay, 2.2, 0, Math.PI * 2);
      ctx.fill();

      // Thin gold hanging string starting at exact wire contact point
      ctx.strokeStyle = isDayMode ? 'rgba(180, 83, 9, 0.78)' : 'rgba(251, 191, 36, 0.78)';
      ctx.lineWidth = 1.1;
      ctx.beginPath();
      ctx.moveTo(ax, ay);
      ctx.lineTo(bx, by);
      ctx.stroke();

      ctx.translate(bx, by);
      // Match exact pendulum rope angle so the crown ring stays locked onto the string end
      ctx.rotate(-o.angle);

      const pal = ORNAMENT_PALETTES[o.paletteIdx % ORNAMENT_PALETTES.length];

      if (o.kind === 'star') {
        // Metallic hanging 5-point Christmas star
        if (!isDayMode) {
          const glow = getRadialGlowSprite('rgba(251, 191, 36,', 36);
          ctx.save();
          ctx.globalCompositeOperation = 'lighter';
          ctx.globalAlpha = 0.35 * intensity;
          ctx.drawImage(glow, -o.radius * 2, -o.radius * 2, o.radius * 4, o.radius * 4);
          ctx.restore();
        }
        const grad = ctx.createLinearGradient(-o.radius, -o.radius, o.radius, o.radius);
        grad.addColorStop(0, pal.hi);
        grad.addColorStop(0.55, pal.mid);
        grad.addColorStop(1, pal.lo);
        ctx.fillStyle = grad;
        drawFivePointStar(ctx, 0, o.radius * 0.45, o.radius * 1.15, o.radius * 0.48);
        ctx.fill();
        ctx.strokeStyle = isDayMode ? 'rgba(120, 53, 15, 0.55)' : 'rgba(254, 243, 199, 0.65)';
        ctx.lineWidth = 0.9;
        ctx.stroke();
      } else {
        // Glossy 3D bauble
        const cy = o.radius;
        if (!isDayMode) {
          const glow = getRadialGlowSprite('rgba(251, 191, 36,', 36);
          ctx.save();
          ctx.globalCompositeOperation = 'lighter';
          ctx.globalAlpha = 0.22 * intensity;
          ctx.drawImage(glow, -o.radius * 2, cy - o.radius * 2, o.radius * 4, o.radius * 4);
          ctx.restore();
        } else {
          // Soft Day drop shadow
          ctx.fillStyle = 'rgba(15, 23, 42, 0.16)';
          ctx.beginPath();
          ctx.arc(1.5, cy + 2.5, o.radius, 0, Math.PI * 2);
          ctx.fill();
        }

        // Spherical radial shading
        const g = ctx.createRadialGradient(
          -o.radius * 0.35,
          cy - o.radius * 0.35,
          o.radius * 0.12,
          0,
          cy,
          o.radius
        );
        g.addColorStop(0, pal.hi);
        g.addColorStop(0.45, pal.mid);
        g.addColorStop(1, pal.lo);
        ctx.fillStyle = g;
        ctx.beginPath();
        ctx.arc(0, cy, o.radius, 0, Math.PI * 2);
        ctx.fill();

        if (isDayMode) {
          ctx.strokeStyle = 'rgba(15, 23, 42, 0.25)';
          ctx.lineWidth = 0.8;
          ctx.stroke();
        }

        // Specular crescent highlight
        ctx.fillStyle = 'rgba(255, 255, 255, 0.72)';
        ctx.beginPath();
        ctx.ellipse(-o.radius * 0.36, cy - o.radius * 0.34, o.radius * 0.24, o.radius * 0.12, -0.7, 0, Math.PI * 2);
        ctx.fill();

        // Tiny string-light reflection glint on bauble
        const glintColor = BULB_PALETTE[i % BULB_PALETTE.length].hex;
        ctx.fillStyle = glintColor;
        ctx.globalAlpha = 0.65 * intensity;
        ctx.beginPath();
        ctx.arc(o.radius * 0.38, cy - o.radius * 0.18, 1.4, 0, Math.PI * 2);
        ctx.fill();

        // Fluted gold crown cap + eyelet ring
        ctx.globalAlpha = 0.95;
        ctx.fillStyle = '#D97706';
        ctx.fillRect(-3.5, -2.5, 7, 4.5);
        ctx.strokeStyle = '#FEF3C7';
        ctx.lineWidth = 1;
        ctx.beginPath();
        ctx.arc(0, -4, 2.2, 0, Math.PI * 2);
        ctx.stroke();
      }
      ctx.restore();
    }
  };

  const drawSnowMoundsAndCap = (ctx: CanvasRenderingContext2D, w: number, h: number) => {
    const isDayMode = theme === 'day';
    const baseAlpha = (isDayMode ? 0.55 : 0.22) * intensity;

    // 0. Cool wintry glacial atmosphere mist along top & edges (realistic cold feel)
    ctx.save();
    const topFrost = ctx.createLinearGradient(0, 0, 0, Math.min(240, h * 0.34));
    topFrost.addColorStop(0, isDayMode ? `rgba(219, 234, 254, ${0.22 * intensity})` : `rgba(186, 230, 253, ${0.14 * intensity})`);
    topFrost.addColorStop(1, 'rgba(224, 242, 254, 0)');
    ctx.fillStyle = topFrost;
    ctx.fillRect(0, 0, w, Math.min(240, h * 0.34));

    const bottomMist = ctx.createLinearGradient(0, h - Math.min(180, h * 0.25), 0, h);
    bottomMist.addColorStop(0, 'rgba(224, 242, 254, 0)');
    bottomMist.addColorStop(1, isDayMode ? `rgba(226, 232, 240, ${0.24 * intensity})` : `rgba(148, 163, 184, ${0.14 * intensity})`);
    ctx.fillStyle = bottomMist;
    ctx.fillRect(0, h - Math.min(180, h * 0.25), w, Math.min(180, h * 0.25));
    ctx.restore();

    // 1. Subtle soft snow drifts hugging the very bottom edge of hero stage
    ctx.save();
    const g = ctx.createLinearGradient(0, h - 22, 0, h);
    g.addColorStop(0, 'rgba(241, 245, 249, 0)');
    g.addColorStop(1, isDayMode ? `rgba(255, 255, 255, ${baseAlpha})` : `rgba(224, 242, 254, ${baseAlpha})`);
    ctx.fillStyle = g;
    ctx.beginPath();
    ctx.moveTo(0, h);
    for (let x = 0; x <= w; x += 24) {
      const mound = Math.sin(x * 0.008) * 6 + Math.cos(x * 0.02) * 3;
      ctx.lineTo(x, h - 10 - Math.max(0, mound));
    }
    ctx.lineTo(w, h);
    ctx.closePath();
    ctx.fill();

    // 2. Subtle thin frost rim sitting gracefully along the top edge of the dashboard preview card
    if (hostEl && !layer?.isMobile) {
      const cardEl = hostEl.querySelector('.hero-dashboard-avoid');
      if (cardEl) {
        const hostRect = hostEl.getBoundingClientRect();
        const cr = cardEl.getBoundingClientRect();
        const cx = cr.left - hostRect.left + 18;
        const cy = cr.top - hostRect.top;
        const cw = Math.max(40, cr.width - 36);
        if (cw > 60 && cy > 40) {
          const capGrad = ctx.createLinearGradient(0, cy - 7, 0, cy + 2);
          capGrad.addColorStop(0, isDayMode ? `rgba(255,255,255,${0.7 * intensity})` : `rgba(224,242,254,${0.38 * intensity})`);
          capGrad.addColorStop(1, 'rgba(255,255,255,0)');
          ctx.fillStyle = capGrad;
          ctx.beginPath();
          ctx.moveTo(cx, cy + 1);
          ctx.quadraticCurveTo(cx + cw * 0.25, cy - 6, cx + cw * 0.5, cy - 4);
          ctx.quadraticCurveTo(cx + cw * 0.78, cy - 7, cx + cw, cy + 1);
          ctx.closePath();
          ctx.fill();
        }
      }
    }
    ctx.restore();
  };

  const getTreeStaticCache = (
    variant: 'base' | 'decor',
    mode: 'night' | 'day',
    treeH: number,
    treeW: number
  ): HTMLCanvasElement => {
    const padX = Math.max(26, Math.round(treeW * 0.42));
    const padTop = Math.max(18, Math.round(treeH * 0.16));
    const padBottom = 14;
    const key = `${variant}_${mode}_${treeH}`;
    const existing = treeStaticCache.get(key);
    if (existing) return existing;

    if (treeStaticCache.size > 8) {
      const firstKey = treeStaticCache.keys().next().value;
      if (firstKey !== undefined) treeStaticCache.delete(firstKey);
    }

    const scale = 2;
    const cw = treeW + padX * 2;
    const ch = treeH + padTop + padBottom;
    const off = document.createElement('canvas');
    off.width = Math.round(cw * scale);
    off.height = Math.round(ch * scale);
    const c = off.getContext('2d');
    if (!c) return off;

    c.scale(scale, scale);
    const cx = cw * 0.5;
    const baseY = ch - padBottom;
    const isDayMode = mode === 'day';

    const potH = Math.max(9, treeH * 0.11);
    const trunkH = Math.max(6, treeH * 0.08);
    const foliageBottomY = baseY - potH * 0.8 - trunkH * 0.65;
    const foliageTopY = baseY - treeH * 0.89;
    const foliageH = Math.max(36, foliageBottomY - foliageTopY);

    if (variant === 'base') {
      if (isDayMode) {
        c.fillStyle = 'rgba(15, 23, 42, 0.22)';
        c.beginPath();
        c.ellipse(cx + 2, baseY + 1, treeW * 0.48, 5, 0, 0, Math.PI * 2);
        c.fill();
      }
      const moundG = c.createLinearGradient(0, baseY - 11, 0, baseY + 6);
      moundG.addColorStop(0, isDayMode ? '#FFFFFF' : '#E2E8F0');
      moundG.addColorStop(1, isDayMode ? '#CBD5E1' : '#94A3B8');
      c.fillStyle = moundG;
      c.beginPath();
      c.moveTo(cx - treeW * 0.58, baseY + 2);
      c.quadraticCurveTo(cx - treeW * 0.28, baseY - 10, cx, baseY - 6);
      c.quadraticCurveTo(cx + treeW * 0.3, baseY - 11, cx + treeW * 0.58, baseY + 2);
      c.closePath();
      c.fill();

      const trunkW = Math.max(6, treeW * 0.12);
      const trunkGrad = c.createLinearGradient(cx - trunkW * 0.5, 0, cx + trunkW * 0.5, 0);
      trunkGrad.addColorStop(0, '#3E2212');
      trunkGrad.addColorStop(0.5, '#6B3F24');
      trunkGrad.addColorStop(1, '#2B170C');
      c.fillStyle = trunkGrad;
      c.fillRect(cx - trunkW * 0.5, foliageBottomY - 4, trunkW, trunkH + 6);

      const potTopW = Math.max(14, treeW * 0.27);
      const potBotW = Math.max(10, treeW * 0.19);
      const potY0 = baseY - potH;
      const potGrad = c.createLinearGradient(cx - potTopW * 0.5, potY0, cx + potTopW * 0.5, baseY);
      potGrad.addColorStop(0, '#FDE68A');
      potGrad.addColorStop(0.45, '#D97706');
      potGrad.addColorStop(1, '#78350F');
      c.fillStyle = potGrad;
      c.beginPath();
      c.moveTo(cx - potTopW * 0.5, potY0);
      c.lineTo(cx + potTopW * 0.5, potY0);
      c.lineTo(cx + potBotW * 0.5, baseY - 1);
      c.lineTo(cx - potBotW * 0.5, baseY - 1);
      c.closePath();
      c.fill();
      c.fillStyle = '#FEF3C7';
      c.fillRect(cx - potTopW * 0.54, potY0 - 2, potTopW * 1.08, 3);

      const tierCount = 5;
      for (let t = 0; t < tierCount; t++) {
        const progress = t / (tierCount - 1);
        const yBot = foliageBottomY - foliageH * progress * 0.72;
        const tierSpan = foliageH * (0.42 - progress * 0.12);
        const yTop = Math.max(foliageTopY, yBot - tierSpan);
        const halfW = treeW * (0.5 - progress * 0.34);
        const asym = (t % 2 === 0 ? 1 : -1) * (treeW * 0.025);

        const buildTierPath = () => {
          c.beginPath();
          c.moveTo(cx + asym * 0.3, yTop);
          const steps = 4;
          for (let s = 1; s <= steps; s++) {
            const st = s / steps;
            const px = cx + halfW * st + (s % 2 === 1 ? -2.2 : 1.8) + asym * st;
            const py = yTop + (yBot - yTop) * st;
            c.lineTo(px, py);
          }
          const notches = 5;
          for (let n = notches - 1; n >= 0; n--) {
            const nt = n / notches;
            const nx = cx - halfW + halfW * 2 * nt + asym * (1 - Math.abs(nt - 0.5));
            const ny = yBot + (n % 2 === 1 ? -3.4 : 2.6);
            c.lineTo(nx, ny);
          }
          for (let s = steps; s >= 1; s--) {
            const st = s / steps;
            const px = cx - halfW * st + (s % 2 === 1 ? 2.2 : -1.8) + asym * st;
            const py = yTop + (yBot - yTop) * st;
            c.lineTo(px, py);
          }
          c.closePath();
        };

        buildTierPath();
        const pineGrad = c.createLinearGradient(cx, yTop, cx, yBot + 4);
        if (isDayMode) {
          pineGrad.addColorStop(0, '#228B54');
          pineGrad.addColorStop(0.55, '#146B3E');
          pineGrad.addColorStop(1, '#0B3F25');
        } else {
          pineGrad.addColorStop(0, '#1D7447');
          pineGrad.addColorStop(0.55, '#0E5231');
          pineGrad.addColorStop(1, '#06281A');
        }
        c.fillStyle = pineGrad;
        c.fill();

        if (isDayMode) {
          c.strokeStyle = 'rgba(6, 40, 26, 0.38)';
          c.lineWidth = 0.7;
          c.stroke();
        }

        c.save();
        buildTierPath();
        c.clip();
        c.strokeStyle = isDayMode ? 'rgba(187, 247, 208, 0.16)' : 'rgba(110, 231, 183, 0.14)';
        c.lineWidth = 0.85;
        const needleCols = 14;
        for (let k = 0; k < needleCols; k++) {
          const frac = (k + 0.5) / needleCols - 0.5;
          const nx = cx + frac * halfW * 1.7;
          const ny = yTop + (yBot - yTop) * (0.28 + ((k * 37) % 10) * 0.06);
          c.beginPath();
          c.moveTo(nx, ny);
          c.lineTo(nx + frac * 7, ny + 4.5);
          c.stroke();
        }
        c.restore();

        const snowY = yTop + (yBot - yTop) * 0.32;
        const snowHalf = halfW * 0.78;
        c.save();
        c.fillStyle = 'rgba(148, 163, 184, 0.36)';
        c.beginPath();
        c.moveTo(cx - snowHalf, snowY + 2.5);
        c.quadraticCurveTo(cx - snowHalf * 0.35, yTop + 6, cx, yTop + 1.5);
        c.quadraticCurveTo(cx + snowHalf * 0.35, yTop + 6, cx + snowHalf, snowY + 2.5);
        c.quadraticCurveTo(cx + snowHalf * 0.45, snowY + 6.5, cx, snowY + 2.5);
        c.quadraticCurveTo(cx - snowHalf * 0.45, snowY + 6.5, cx - snowHalf, snowY + 2.5);
        c.closePath();
        c.fill();

        c.fillStyle = isDayMode ? '#FFFFFF' : '#F1F5F9';
        c.beginPath();
        c.moveTo(cx - snowHalf, snowY + 1);
        c.quadraticCurveTo(cx - snowHalf * 0.35, yTop + 4, cx, yTop);
        c.quadraticCurveTo(cx + snowHalf * 0.35, yTop + 4, cx + snowHalf, snowY + 1);
        c.quadraticCurveTo(cx + snowHalf * 0.45, snowY + 4.5, cx, snowY + 1);
        c.quadraticCurveTo(cx - snowHalf * 0.45, snowY + 4.5, cx - snowHalf, snowY + 1);
        c.closePath();
        c.fill();
        c.restore();
      }
    } else {
      c.save();
      c.strokeStyle = isDayMode ? 'rgba(217, 119, 6, 0.85)' : 'rgba(253, 224, 71, 0.78)';
      c.lineWidth = Math.max(1.1, treeW * 0.017);
      c.lineCap = 'round';
      for (let curve = 0; curve < 3; curve++) {
        const y0 = foliageBottomY - foliageH * (0.16 + curve * 0.25);
        const hw = treeW * (0.41 - curve * 0.11);
        c.beginPath();
        c.moveTo(cx - hw, y0);
        c.quadraticCurveTo(cx, y0 + 9, cx + hw, y0 - 4);
        c.stroke();
      }
      c.restore();

      const baubleSpecs: Array<{ u: number; v: number; pal: number }> = [
        { u: -0.27, v: -0.22, pal: 0 },
        { u: 0.24, v: -0.25, pal: 1 },
        { u: -0.04, v: -0.34, pal: 3 },
        { u: -0.19, v: -0.49, pal: 1 },
        { u: 0.18, v: -0.53, pal: 0 },
        { u: 0.02, v: -0.66, pal: 3 },
        { u: -0.09, v: -0.77, pal: 0 },
      ];
      const bRad = Math.max(2.6, Math.min(4.8, treeH * 0.032));
      for (const b of baubleSpecs) {
        const bx = cx + b.u * treeW;
        const by = baseY + b.v * treeH;
        const pal = ORNAMENT_PALETTES[b.pal % ORNAMENT_PALETTES.length];
        const bg = c.createRadialGradient(-bRad * 0.35 + bx, -bRad * 0.35 + by, bRad * 0.1, bx, by, bRad);
        bg.addColorStop(0, pal.hi);
        bg.addColorStop(0.5, pal.mid);
        bg.addColorStop(1, pal.lo);
        c.fillStyle = bg;
        c.beginPath();
        c.arc(bx, by, bRad, 0, Math.PI * 2);
        c.fill();
        c.fillStyle = 'rgba(255,255,255,0.82)';
        c.beginPath();
        c.arc(bx - bRad * 0.34, by - bRad * 0.34, bRad * 0.28, 0, Math.PI * 2);
        c.fill();
      }

      const gifts = [
        { dx: -treeW * 0.31, w: Math.max(10, treeW * 0.16), h: Math.max(8, treeH * 0.075), box: '#DC2626', rib: '#FDE047' },
        { dx: treeW * 0.19, w: Math.max(9, treeW * 0.145), h: Math.max(7, treeH * 0.068), box: '#2563EB', rib: '#F8FAFC' },
        { dx: -treeW * 0.14, w: Math.max(8, treeW * 0.13), h: Math.max(6, treeH * 0.056), box: '#059669', rib: '#FBBF24' },
      ];
      for (const g of gifts) {
        const gx = cx + g.dx;
        const gy = baseY - g.h;
        c.fillStyle = g.box;
        c.fillRect(gx, gy, g.w, g.h);
        if (isDayMode) {
          c.strokeStyle = 'rgba(15,23,42,0.28)';
          c.lineWidth = 0.7;
          c.strokeRect(gx, gy, g.w, g.h);
        }
        c.fillStyle = g.rib;
        c.fillRect(gx + g.w * 0.42, gy, g.w * 0.16, g.h);
        c.fillRect(gx, gy + g.h * 0.36, g.w, g.h * 0.18);
        c.beginPath();
        c.arc(gx + g.w * 0.38, gy - 1.5, 2, 0, Math.PI * 2);
        c.arc(gx + g.w * 0.62, gy - 1.5, 2, 0, Math.PI * 2);
        c.fill();
      }
    }

    treeStaticCache.set(key, off);
    return off;
  };

  const drawChristmasTree = (ctx: CanvasRenderingContext2D, w: number, h: number) => {
    if (treeLayoutDirty || !treeLayout) {
      treeLayout = computeTreeLayout(w, h);
      treeLayoutDirty = false;
    }
    if (!treeLayout) return;

    const { baseX, baseY, height: treeH, width: treeW } = treeLayout;
    const isDayMode = theme === 'day';
    const padX = Math.max(26, Math.round(treeW * 0.42));
    const padTop = Math.max(18, Math.round(treeH * 0.16));
    const padBottom = 14;
    const cw = treeW + padX * 2;
    const ch = treeH + padTop + padBottom;

    const swayAngle = Math.sin(clock * 1.45 + 0.4) * 0.015 + windGust * 0.00022;
    const decorFactor = intensity >= 0.58 ? 1 : 0;
    const isSteadyWarmOnly = intensity < 0.35;
    const allowGarlandTwinkle = intensity >= 0.35;
    const lowDetail = layer ? layer.qualityScale < 0.78 : false;

    ctx.save();
    ctx.translate(baseX, baseY);
    ctx.rotate(swayAngle);

    if (!isDayMode && !lowDetail) {
      const snowGlow = getRadialGlowSprite('rgba(251, 191, 36,', 36);
      ctx.save();
      ctx.globalCompositeOperation = 'lighter';
      ctx.globalAlpha = (0.2 + finaleBoost * 0.25) * Math.min(1, intensity + 0.2);
      ctx.drawImage(snowGlow, -treeW * 0.75, -18, treeW * 1.5, 34);
      ctx.restore();
    }

    if (dayBlend < 0.99) {
      const nightBase = getTreeStaticCache('base', 'night', treeH, treeW);
      ctx.save();
      ctx.globalAlpha = 1 - dayBlend;
      ctx.drawImage(nightBase, -cw * 0.5, -(ch - padBottom), cw, ch);
      ctx.restore();
    }
    if (dayBlend > 0.01) {
      const dayBase = getTreeStaticCache('base', 'day', treeH, treeW);
      ctx.save();
      ctx.globalAlpha = dayBlend;
      ctx.drawImage(dayBase, -cw * 0.5, -(ch - padBottom), cw, ch);
      ctx.restore();
    }

    if (decorFactor > 0) {
      if (dayBlend < 0.99) {
        const nightDecor = getTreeStaticCache('decor', 'night', treeH, treeW);
        ctx.save();
        ctx.globalAlpha = (1 - dayBlend) * decorFactor;
        ctx.drawImage(nightDecor, -cw * 0.5, -(ch - padBottom), cw, ch);
        ctx.restore();
      }
      if (dayBlend > 0.01) {
        const dayDecor = getTreeStaticCache('decor', 'day', treeH, treeW);
        ctx.save();
        ctx.globalAlpha = dayBlend * decorFactor;
        ctx.drawImage(dayDecor, -cw * 0.5, -(ch - padBottom), cw, ch);
        ctx.restore();
      }
    }

    const fastFlash = treeHoverFlashTimer > 0;
    const patternIdx = Math.floor(clock / 20) % 5;
    const bulbRadius = Math.max(1.7, Math.min(3.1, treeH * 0.02));
    for (let i = 0; i < treeBulbs.length; i++) {
      const b = treeBulbs[i];
      const bx = b.u * treeW;
      const by = b.v * treeH;
      const pal = isSteadyWarmOnly ? TREE_BULB_COLORS[0] : TREE_BULB_COLORS[b.paletteIdx];

      let lit = 0.88;
      if (lightSyncPulse > 0.05) {
        lit = 0.78 + 0.45 * Math.sin(clock * 15 + i * 0.4);
      } else if (fastFlash) {
        lit = 0.35 + 0.75 * (0.5 + 0.5 * Math.sin(clock * 20 + i * 1.1));
      } else if (allowGarlandTwinkle) {
        if (patternIdx === 0) {
          lit = 0.76 + 0.2 * Math.sin(clock * 2.2 + b.phase);
        } else if (patternIdx === 1) {
          const wv = Math.sin(clock * 5.2 - i * 0.65);
          lit = wv > 0 ? 0.35 + wv * 0.65 : 0.25;
        } else if (patternIdx === 2) {
          const evenBeat = Math.floor(clock * 2) % 2 === 0;
          lit = (i % 2 === 0) === evenBeat ? 1 : 0.28;
        } else if (patternIdx === 3) {
          const hVal = Math.sin(i * 19.13 + Math.floor(clock * 4) * 3.71);
          lit = hVal > 0.15 ? 1 : 0.34;
        } else {
          lit = 0.3 + 0.7 * (0.5 + 0.5 * Math.sin(clock * 2.4 - (i / treeBulbs.length) * Math.PI * 3));
        }
      }

      const useGoldPulse = lightSyncPulse > 0.12;
      const coreColor = useGoldPulse ? '#FEF3C7' : pal.hex;
      const glowRgba = useGoldPulse ? 'rgba(251, 191, 36,' : pal.rgba;

      if (!lowDetail) {
        ctx.save();
        if (!isDayMode) ctx.globalCompositeOperation = 'lighter';
        const haloR = (isDayMode ? 5.5 : 10.5) * (0.75 + 0.35 * lit);
        const glow = getRadialGlowSprite(glowRgba, 24);
        ctx.globalAlpha = (isDayMode ? 0.34 : 0.72) * lit;
        ctx.drawImage(glow, bx - haloR, by - haloR, haloR * 2, haloR * 2);
        ctx.restore();
      }

      ctx.fillStyle = coreColor;
      ctx.globalAlpha = 0.5 + 0.5 * lit;
      ctx.beginPath();
      ctx.arc(bx, by, bulbRadius, 0, Math.PI * 2);
      ctx.fill();
      if (isDayMode) {
        ctx.strokeStyle = 'rgba(15, 23, 42, 0.35)';
        ctx.lineWidth = 0.6;
        ctx.stroke();
      }
    }

    ctx.globalAlpha = 0.85;
    for (let s = 0; s < 6; s++) {
      const sx = ((s % 2 === 0 ? -1 : 1) * (0.14 + s * 0.05)) * treeW;
      const sy = -(0.28 + s * 0.095) * treeH;
      const glint = 0.35 + 0.65 * Math.abs(Math.sin(clock * 2.4 + s * 1.7));
      ctx.fillStyle = isDayMode ? `rgba(255,255,255,${glint})` : `rgba(224,242,254,${glint})`;
      ctx.beginPath();
      ctx.arc(sx, sy, 1.35, 0, Math.PI * 2);
      ctx.fill();
    }

    const starY = -treeH * 0.92;
    const starOuter = Math.max(5.5, Math.min(10.5, treeH * 0.068)) * (1 + finaleBoost * 0.25);
    const starPulse = 0.8 + 0.2 * Math.sin(clock * 3.2) + finaleBoost * 0.35;
    if (!lowDetail) {
      ctx.save();
      if (!isDayMode) ctx.globalCompositeOperation = 'lighter';
      const starHaloR = starOuter * (isDayMode ? 2.4 : 3.8) * starPulse;
      const starSprite = getRadialGlowSprite('rgba(251, 191, 36,', 32);
      ctx.globalAlpha = (isDayMode ? 0.45 : 0.85) * Math.min(1, starPulse);
      ctx.drawImage(starSprite, -starHaloR, starY - starHaloR, starHaloR * 2, starHaloR * 2);
      ctx.restore();
    }
    ctx.globalAlpha = 1;
    const starGrad = ctx.createLinearGradient(-starOuter, starY - starOuter, starOuter, starY + starOuter);
    starGrad.addColorStop(0, '#FFFBEB');
    starGrad.addColorStop(0.45, '#FBBF24');
    starGrad.addColorStop(1, '#B45309');
    ctx.fillStyle = starGrad;
    drawFivePointStar(ctx, 0, starY, starOuter, starOuter * 0.43);
    ctx.fill();
    ctx.strokeStyle = isDayMode ? 'rgba(120, 53, 15, 0.55)' : 'rgba(254, 243, 199, 0.85)';
    ctx.lineWidth = 0.7;
    ctx.stroke();

    drawFourPointStar(
      ctx,
      0,
      starY,
      starOuter * (0.95 + finaleBoost * 0.55),
      clock * 0.7,
      '#FFFBEB',
      (isDayMode ? 0.55 : 0.82) * Math.min(1, starPulse)
    );

    ctx.restore();
  };

  const triggerTreeInteractionPuff = (force = false) => {
    if (!treeLayout || !layer) return;
    if (!force && treeHoverPuffCooldown > 0) return;
    treeHoverFlashTimer = 2.0;
    treeHoverPuffCooldown = 1.2;
    const midY = treeLayout.baseY - treeLayout.height * 0.5;
    spawnSnowPuff(treeLayout.baseX, midY, layer.isMobile ? 12 : 16, 0.25);
  };

  const drawSnowAndSparkles = (ctx: CanvasRenderingContext2D) => {
    const isDayMode = theme === 'day';
    const whiteBokeh = getRadialGlowSprite('rgba(241, 245, 249,', 24);
    const warmBokeh = getRadialGlowSprite('rgba(253, 230, 138,', 24);
    const dayShadowEdge = getRadialGlowSprite('rgba(100, 116, 139,', 24);

    // Snowflakes
    const snowAlphaFloor = Math.max(0.72, intensity);
    for (let i = 0; i < flakes.length; i++) {
      const f = flakes[i];
      const avoidFade = inAnyAvoid(f.x, f.y, 4) ? 0.38 : 1;
      const effAlpha = f.alpha * avoidFade * (0.55 + 0.45 * snowAlphaFloor);

      if (f.crystalline) {
        drawCrystalSnowflake(ctx, f.x, f.y, f.size, f.rot, effAlpha, isDayMode);
        continue;
      }

      if (f.depth === 2) {
        // Near soft bokeh radial sprite
        ctx.save();
        if (!isDayMode) ctx.globalCompositeOperation = 'lighter';
        if (isDayMode) {
          ctx.globalAlpha = effAlpha * 0.35;
          ctx.drawImage(dayShadowEdge, f.x - f.size * 1.05, f.y - f.size * 1.05, f.size * 2.1, f.size * 2.1);
        }
        const nearTopWarm = f.y < 140 && f.warmLit && !isDayMode;
        ctx.globalAlpha = effAlpha;
        ctx.drawImage(
          nearTopWarm ? warmBokeh : whiteBokeh,
          f.x - f.size,
          f.y - f.size,
          f.size * 2,
          f.size * 2
        );
        ctx.restore();
      } else {
        // Far & Mid crisp snow circles
        ctx.save();
        if (!isDayMode && f.depth === 1) ctx.globalCompositeOperation = 'lighter';
        ctx.globalAlpha = effAlpha;
        if (isDayMode) {
          ctx.fillStyle = 'rgba(100, 116, 139, 0.45)';
          ctx.beginPath();
          ctx.arc(f.x + 0.5, f.y + 0.7, f.size + 0.45, 0, Math.PI * 2);
          ctx.fill();
        }
        ctx.fillStyle = isDayMode ? '#FFFFFF' : f.warmLit && f.y < 140 ? '#FEF3C7' : '#E0F2FE';
        ctx.beginPath();
        ctx.arc(f.x, f.y, f.size, 0, Math.PI * 2);
        ctx.fill();
        ctx.restore();
      }
    }

    // Burst & Sleigh Sparkles
    if (sparkles.length > 0) {
      ctx.save();
      if (!isDayMode) ctx.globalCompositeOperation = 'lighter';
      for (let i = 0; i < sparkles.length; i++) {
        const sp = sparkles[i];
        const t = sp.life / sp.maxLife;
        const a = Math.max(0, 1 - t) * (isDayMode ? 0.9 : 1);
        const col = isDayMode && sp.color === '#FFFFFF' ? '#F8FAFC' : sp.color;
        if (sp.star) {
          drawFourPointStar(ctx, sp.x, sp.y, sp.size * (1 - 0.35 * t), sp.rot, col, a);
        } else {
          ctx.globalAlpha = a;
          ctx.fillStyle = col;
          ctx.beginPath();
          ctx.arc(sp.x, sp.y, sp.size * 0.55, 0, Math.PI * 2);
          ctx.fill();
        }
      }
      ctx.restore();
    }
  };

  return {
    id: 'christmas',

    start(container: HTMLElement, opts: FestivalEffectOptions) {
      hostEl = container;
      intensity = Math.max(0.25, opts.intensity);
      isPeak = Boolean(opts.isPeak);
      theme = opts.theme;
      dayBlend = opts.theme === 'day' ? 1 : 0;
      clock = 0;
      windGust = 0;
      mouseWindImpulse = 0;
      finaleBoost = 0;
      lightSyncPulse = 0;
      sleighActive = false;
      sleighTimer = 11;
      flakes = [];
      sparkles = [];
      stars = [];
      shootingStars = [];
      ornaments = [];
      dayGlitters = [];

      treeLayout = null;
      treeLayoutDirty = true;
      treeBulbs = [];
      treeHoverFlashTimer = 0;
      treeHoverPuffCooldown = 0;
      wasPointerNearTree = false;
      treeStaticCache.clear();

      layer = createManagedCanvasLayer(container, 'christmas', opts.theme, 1);
      cachedAvoids = getAvoidBoxes();
      syncPools();

      onResizeLayout = () => {
        treeLayoutDirty = true;
      };
      window.addEventListener('resize', onResizeLayout);
      window.addEventListener('orientationchange', onResizeLayout);
      if (typeof ResizeObserver !== 'undefined') {
        hostResizeObs = new ResizeObserver(() => {
          treeLayoutDirty = true;
        });
        hostResizeObs.observe(container);
      }
      layoutRefreshTimers.forEach((id) => clearTimeout(id));
      layoutRefreshTimers = [140, 420].map((ms) =>
        window.setTimeout(() => {
          treeLayoutDirty = true;
        }, ms)
      );

      // Interactive pointer move -> wind push, ornament hover swing & tree hover flash
      onHostMove = (e: PointerEvent) => {
        if (!hostEl) return;
        const rect = hostEl.getBoundingClientRect();
        const nx = e.clientX - rect.left;
        const ny = e.clientY - rect.top;
        const now = performance.now();
        const dtMs = Math.max(8, now - lastPointerTime);
        if (pointerPos) {
          pointerVel = {
            vx: ((nx - pointerPos.x) / dtMs) * 1000,
            vy: ((ny - pointerPos.y) / dtMs) * 1000,
          };
          mouseWindImpulse = Math.max(
            -95,
            Math.min(95, mouseWindImpulse + Math.max(-18, Math.min(18, pointerVel.vx * 0.016)))
          );
        }
        pointerPos = { x: nx, y: ny };
        lastPointerTime = now;

        if (treeLayout) {
          const hitR = Math.max(48, treeLayout.height * 0.65);
          const nearTree = Math.hypot(nx - treeLayout.baseX, ny - (treeLayout.baseY - treeLayout.height * 0.48)) <= hitR;
          if (nearTree && !wasPointerNearTree) {
            triggerTreeInteractionPuff(false);
          }
          wasPointerNearTree = nearTree;
        }
      };
      hostEl.addEventListener('pointermove', onHostMove, { passive: true });

      // Click/tap near tree or on empty hero sky -> release snow puff + swing nearest ornament
      onHostClick = (e: PointerEvent) => {
        if (!hostEl || !layer) return;
        const target = e.target as HTMLElement | null;
        if (
          target?.closest('a, button, input, select, textarea, [role="button"], [data-no-fw]')
        ) {
          return;
        }
        const rect = hostEl.getBoundingClientRect();
        const cx = e.clientX - rect.left;
        const cy = e.clientY - rect.top;

        if (treeLayout) {
          const hitR = Math.max(52, treeLayout.height * 0.72);
          if (Math.hypot(cx - treeLayout.baseX, cy - (treeLayout.baseY - treeLayout.height * 0.48)) <= hitR) {
            triggerTreeInteractionPuff(true);
          }
        }

        if (isPointOverAvoid(hostEl, cx, cy)) return;

        spawnSnowPuff(cx, cy, layer.isMobile ? 22 : 34, 0.45);

        // Swing nearest hanging ornament
        let bestIdx = -1;
        let bestDist = Infinity;
        for (let i = 0; i < ornaments.length; i++) {
          const o = ornaments[i];
          const pt = getGarlandPoint(o.anchorXFrac, layer.width, layer.height);
          const ox = pt.x + Math.sin(o.angle) * o.ropeLen;
          const oy = pt.y + Math.cos(o.angle) * o.ropeLen;
          const d = Math.hypot(cx - ox, cy - oy);
          if (d < bestDist) {
            bestDist = d;
            bestIdx = i;
          }
        }
        if (bestIdx >= 0) {
          const o = ornaments[bestIdx];
          const pt = getGarlandPoint(o.anchorXFrac, layer.width, layer.height);
          o.angVel += (cx >= pt.x ? -1 : 1) * 1.9;
        }
      };
      hostEl.addEventListener('pointerdown', onHostClick);

      if (isPeak) {
        window.setTimeout(() => {
          if (layer) triggerFinale();
        }, 280);
      }

      layer.startLoop((dt) => {
        if (!layer) return;
        const ctx = layer.ctx;
        const w = layer.width;
        const h = layer.height;
        clock += dt;

        avoidTimer -= dt;
        if (avoidTimer <= 0) {
          avoidTimer = 0.7;
          cachedAvoids = getAvoidBoxes();
          treeLayoutDirty = true;
        }
        if (treeHoverFlashTimer > 0) treeHoverFlashTimer = Math.max(0, treeHoverFlashTimer - dt);
        if (treeHoverPuffCooldown > 0) treeHoverPuffCooldown = Math.max(0, treeHoverPuffCooldown - dt);

        // Wind simulation (smooth gusts + decaying pointer & finale impulses)
        const naturalGust =
          Math.sin(clock * 0.35) * 18 + Math.sin(clock * 0.92 + 1.4) * 11 + (finaleBoost * 85 * Math.sin(clock * 3.2));
        mouseWindImpulse *= Math.pow(0.18, dt);
        windGust = naturalGust + mouseWindImpulse;

        if (finaleBoost > 0) finaleBoost = Math.max(0, finaleBoost - dt / 4.2);
        if (lightSyncPulse > 0) lightSyncPulse = Math.max(0, lightSyncPulse - dt / 3.0);

        syncPools();

        // 600ms live Day/Night cross-fade
        const targetBlend = theme === 'day' ? 1 : 0;
        if (dayBlend < targetBlend) dayBlend = Math.min(1, dayBlend + dt / 0.6);
        else if (dayBlend > targetBlend) dayBlend = Math.max(0, dayBlend - dt / 0.6);

        // Update snowfall
        for (let i = 0; i < flakes.length; i++) {
          const f = flakes[i];
          const layerWindScale = f.depth === 0 ? 0.35 : f.depth === 1 ? 0.75 : 1.15;
          const sway = Math.sin(clock * f.freq + f.phase) * f.amp;
          const speedBoost = 1 + finaleBoost * 0.65;

          let pushVx = 0;
          if (pointerPos) {
            const dx = f.x - pointerPos.x;
            const dy = f.y - pointerPos.y;
            const d2 = dx * dx + dy * dy;
            if (d2 > 1 && d2 < 9500) {
              const push = (1 - d2 / 9500) * 65;
              pushVx = (dx / Math.sqrt(d2)) * push + pointerVel.vx * 0.04;
            }
          }

          f.x += (f.vxBias + sway + windGust * layerWindScale + pushVx) * dt;
          f.y += f.vy * speedBoost * dt;
          f.rot += f.rotSpeed * dt;

          if (f.y > h + 22) {
            f.y = -18;
            f.x = Math.random() * w;
          }
          if (f.x < -28) f.x = w + 24;
          else if (f.x > w + 28) f.x = -24;
        }

        // Night shooting star & sleigh scheduler
        if (dayBlend < 0.99) {
          nextShootStarIn -= dt;
          if (nextShootStarIn <= 0) {
            nextShootStarIn = 11 + Math.random() * 8;
            shootingStars.push({
              x: w * (0.25 + Math.random() * 0.55),
              y: h * (0.06 + Math.random() * 0.16),
              vx: (Math.random() < 0.5 ? 1 : -1) * (240 + Math.random() * 140),
              vy: 95 + Math.random() * 75,
              life: 0,
              maxLife: 0.75 + Math.random() * 0.35,
            });
          }

          if (!sleighActive) {
            sleighTimer -= dt;
            if (sleighTimer <= 0) {
              sleighActive = true;
              sleighProgress = 0;
              sleighSparkAccum = 0;
            }
          } else {
            sleighProgress += dt / 11; // crosses gracefully over 11 seconds
            sleighSparkAccum += dt;
            if (sleighSparkAccum >= 0.06) {
              sleighSparkAccum = 0;
              const sx = w * (0.56 + 0.43 * sleighProgress);
              const sy = h * 0.19 - Math.sin(sleighProgress * Math.PI) * h * 0.08 + 8;
              sparkles.push({
                x: sx + (Math.random() - 0.5) * 8,
                y: sy + (Math.random() - 0.5) * 6,
                vx: -25 - Math.random() * 20,
                vy: 14 + Math.random() * 20,
                size: 1.8 + Math.random() * 2,
                rot: Math.random() * Math.PI,
                vRot: 2,
                star: true,
                color: Math.random() < 0.5 ? '#FDE68A' : '#FBBF24',
                life: 0,
                maxLife: 0.8 + Math.random() * 0.5,
              });
            }
            if (sleighProgress >= 1) {
              sleighActive = false;
              sleighTimer = 42 + Math.random() * 14;
            }
          }
        }
        if (dayBlend > 0.01) {
          // Day glitter update
          for (const gl of dayGlitters) {
            gl.x += (gl.vx + windGust * 0.3) * dt;
            gl.y += gl.vy * dt;
            gl.rot += dt * 1.1;
            if (gl.y > h + 15) {
              gl.y = -12;
              gl.x = Math.random() * w;
            }
            if (gl.x < -15) gl.x = w + 12;
            else if (gl.x > w + 15) gl.x = -12;
          }
        }

        // Update shooting stars
        for (let i = shootingStars.length - 1; i >= 0; i--) {
          const sh = shootingStars[i];
          sh.life += dt;
          sh.x += sh.vx * dt;
          sh.y += sh.vy * dt;
          if (sh.life >= sh.maxLife) shootingStars.splice(i, 1);
        }

        // Update sparkles
        for (let i = sparkles.length - 1; i >= 0; i--) {
          const sp = sparkles[i];
          sp.life += dt;
          sp.vy += 95 * dt;
          sp.vx *= Math.pow(0.45, dt);
          sp.x += (sp.vx + windGust * 0.35) * dt;
          sp.y += sp.vy * dt;
          sp.rot += sp.vRot * dt;
          if (sp.life >= sp.maxLife) sparkles.splice(i, 1);
        }

        // Clear & Render (with 600ms Night <-> Day cross-fade)
        ctx.clearRect(0, 0, w, h);

        if (dayBlend < 0.99) {
          ctx.save();
          ctx.globalAlpha = 1 - dayBlend;
          drawNightExtras(ctx, w, h);
          ctx.restore();
        }
        if (dayBlend > 0.01) {
          ctx.save();
          ctx.globalAlpha = dayBlend;
          drawDayExtras(ctx, w, h);
          ctx.restore();
        }

        drawSnowMoundsAndCap(ctx, w, h);
        drawChristmasTree(ctx, w, h);
        drawStringLights(ctx, w, h);
        drawHangingOrnaments(ctx, w, h, dt);
        drawSnowAndSparkles(ctx);
      });
    },

    setIntensity(v: number) {
      intensity = Math.max(0.25, v);
      syncPools();
    },

    setTheme(nextTheme: 'night' | 'day') {
      theme = nextTheme;
      layer?.setTheme(nextTheme);
    },

    finale() {
      triggerFinale();
    },

    stop() {
      if (toastTimer !== null) clearTimeout(toastTimer);
      if (toastRemoveTimer !== null) clearTimeout(toastRemoveTimer);
      toastEl?.remove();
      toastEl = null;

      if (hostEl && onHostMove) {
        hostEl.removeEventListener('pointermove', onHostMove);
      }
      if (hostEl && onHostClick) {
        hostEl.removeEventListener('pointerdown', onHostClick);
      }
      if (onResizeLayout) {
        window.removeEventListener('resize', onResizeLayout);
        window.removeEventListener('orientationchange', onResizeLayout);
      }
      hostResizeObs?.disconnect();
      hostResizeObs = null;
      layoutRefreshTimers.forEach((id) => clearTimeout(id));
      layoutRefreshTimers = [];
      onResizeLayout = null;
      onHostMove = null;
      onHostClick = null;

      treeStaticCache.clear();
      treeLayout = null;
      treeBulbs = [];

      flakes = [];
      sparkles = [];
      stars = [];
      shootingStars = [];
      ornaments = [];
      dayGlitters = [];
      pointerPos = null;
      hostEl = null;

      layer?.destroy();
      layer = null;
    },
  };
}
