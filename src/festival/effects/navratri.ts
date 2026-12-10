import type { FestivalEffect, FestivalEffectOptions } from '../types';
import { getNavratriColourOfDay, getTodayIST } from '../dateLogic';
import { createManagedCanvasLayer, getRadialGlowSprite, type ManagedLayerContext } from './baseCanvas';

interface StrikeSpark {
  x: number;
  y: number;
  vx: number;
  vy: number;
  color: string;
  size: number;
  life: number;
  maxLife: number;
}

interface RippleRing {
  x: number;
  y: number;
  r: number;
  maxR: number;
  color: string;
  life: number;
  maxLife: number;
}

interface MirrorGlitter {
  x: number;
  y: number;
  vy: number;
  vx: number;
  size: number;
  phase: number;
  color: string;
}

interface ConfettiBit {
  x: number;
  y: number;
  vx: number;
  vy: number;
  rot: number;
  vRot: number;
  color: string;
  size: number;
  life: number;
  maxLife: number;
}

interface InteractiveClash {
  x: number;
  y: number;
  life: number;
  maxLife: number;
}

const MAGENTA_HEX = '#EC4899';
const MAGENTA_RGB = 'rgba(236, 72, 153,';
const GOLD_HEX = '#FBBF24';
const GOLD_RGB = 'rgba(251, 191, 36,';

function getTempoAtTime(clockSec: number): number {
  const t = clockSec % 60;
  if (t < 12) return 90; // Slow Garba
  if (t < 15) return 90 + ((t - 12) / 3) * 25;
  if (t < 26) return 115; // Medium
  if (t < 29) return 115 + ((t - 26) / 3) * 25;
  if (t < 40) return 140; // Fast Dandiya
  if (t < 42) return 140 + ((t - 40) / 2) * 20;
  if (t < 50) return 160; // Climax
  // 50–60s cool-down back to 90 BPM
  return 160 - ((t - 50) / 10) * 70;
}

export function createNavratriEffect(): FestivalEffect {
  let hostEl: HTMLElement | null = null;
  let layer: ManagedLayerContext | null = null;
  let intensity = 1;
  let clock = 0;
  let beatAccum = 0;
  let dayColour = getNavratriColourOfDay(getTodayIST());

  let sparks: StrikeSpark[] = [];
  let ripples: RippleRing[] = [];
  let glitters: MirrorGlitter[] = [];
  let confetti: ConfettiBit[] = [];
  let clashes: InteractiveClash[] = [];
  let lastPairBeats: number[] = [];
  let lastMoveTime = 0;

  let onHostPointerDown: ((e: PointerEvent) => void) | null = null;
  let onHostPointerMove: ((e: PointerEvent) => void) | null = null;

  const getPaletteHex = (): string[] => [
    dayColour.hex,
    dayColour.hex,
    dayColour.hex,
    MAGENTA_HEX,
    GOLD_HEX,
  ];

  const getPaletteRgb = (): string[] => [
    dayColour.rgbBase,
    dayColour.rgbBase,
    MAGENTA_RGB,
    GOLD_RGB,
  ];

  const seedGlitter = () => {
    if (!layer) return;
    const count = Math.round((layer.isMobile ? 28 : 60) * Math.max(0.4, intensity));
    const cols = [dayColour.hex, GOLD_HEX, '#F8FAFC', MAGENTA_HEX];
    glitters = Array.from({ length: count }, (_, i) => ({
      x: Math.random() * layer!.width,
      y: Math.random() * layer!.height,
      vy: -(16 + Math.random() * 24),
      vx: (Math.random() - 0.5) * 14,
      size: 1.8 + Math.random() * 2.4,
      phase: Math.random() * Math.PI * 2,
      color: cols[i % cols.length],
    }));
  };

  const spawnStrikeBurst = (sx: number, sy: number, primaryHex: string, scale = 1) => {
    if (!layer) return;
    const count = Math.round((layer.isMobile ? 9 : 16) * intensity * scale);
    const cols = [primaryHex, GOLD_HEX, MAGENTA_HEX];
    for (let i = 0; i < count; i++) {
      if (sparks.length >= layer.particleCap) sparks.shift();
      const ang = Math.random() * Math.PI * 2;
      const spd = (55 + Math.random() * 145) * scale;
      sparks.push({
        x: sx,
        y: sy,
        vx: Math.cos(ang) * spd,
        vy: Math.sin(ang) * spd - 24,
        color: cols[i % cols.length],
        size: 1.8 + Math.random() * 1.6,
        life: 0,
        maxLife: 0.42 + Math.random() * 0.28,
      });
    }

    if (ripples.length < 28) {
      ripples.push({
        x: sx,
        y: sy,
        r: 4,
        maxR: (36 + Math.random() * 18) * scale,
        color: primaryHex,
        life: 0,
        maxLife: 0.55,
      });
    }
  };

  const spawnConfettiBurst = () => {
    if (!layer) return;
    const { width, height, isMobile, particleCap } = layer;
    const cols = getPaletteHex();
    const count = Math.round((isMobile ? 48 : 96) * Math.max(0.5, intensity));
    for (let i = 0; i < count; i++) {
      if (confetti.length >= particleCap) confetti.shift();
      confetti.push({
        x: width * (0.08 + Math.random() * 0.84),
        y: height * (0.06 + Math.random() * 0.26),
        vx: (Math.random() - 0.5) * 150,
        vy: -25 + Math.random() * 75,
        rot: Math.random() * Math.PI * 2,
        vRot: (Math.random() - 0.5) * 6,
        color: cols[i % cols.length],
        size: 4 + Math.random() * 4,
        life: 0,
        maxLife: 2.3 + Math.random() * 1.3,
      });
    }
  };

  const drawBeatEdgeGlow = (ctx: CanvasRenderingContext2D, w: number, h: number, beatPulse: number) => {
    const a = (0.05 + beatPulse * 0.14) * intensity;
    ctx.save();
    ctx.globalCompositeOperation = 'lighter';

    const topGrad = ctx.createLinearGradient(0, 0, 0, Math.min(110, h * 0.14));
    topGrad.addColorStop(0, `${dayColour.rgbBase} ${a})`);
    topGrad.addColorStop(1, 'rgba(0,0,0,0)');
    ctx.fillStyle = topGrad;
    ctx.fillRect(0, 0, w, Math.min(110, h * 0.14));

    const sideW = Math.min(90, w * 0.08);
    const leftGrad = ctx.createLinearGradient(0, 0, sideW, 0);
    leftGrad.addColorStop(0, `${MAGENTA_RGB} ${a * 0.85})`);
    leftGrad.addColorStop(1, 'rgba(0,0,0,0)');
    ctx.fillStyle = leftGrad;
    ctx.fillRect(0, 0, sideW, h);

    const rightGrad = ctx.createLinearGradient(w, 0, w - sideW, 0);
    rightGrad.addColorStop(0, `${GOLD_RGB} ${a * 0.85})`);
    rightGrad.addColorStop(1, 'rgba(0,0,0,0)');
    ctx.fillStyle = rightGrad;
    ctx.fillRect(w - sideW, 0, sideW, h);
    ctx.restore();
  };

  const drawTopStringLights = (
    ctx: CanvasRenderingContext2D,
    w: number,
    beatAccumVal: number,
    beatPulse: number
  ) => {
    const bulbs = Math.max(14, Math.round(w / 46));
    const cols = getPaletteHex();
    const glowBases = getPaletteRgb();

    ctx.save();
    ctx.strokeStyle = 'rgba(255, 255, 255, 0.22)';
    ctx.lineWidth = 1.25;
    ctx.beginPath();
    ctx.moveTo(0, 8);
    ctx.quadraticCurveTo(w * 0.5, 26, w, 8);
    ctx.stroke();

    ctx.globalCompositeOperation = 'lighter';
    for (let i = 0; i <= bulbs; i++) {
      const t = i / bulbs;
      const bx = t * w;
      const by = (1 - t) * (1 - t) * 8 + 2 * (1 - t) * t * 26 + t * t * 8;
      // Travelling wave locked strictly to the beat counter
      const wave = 0.5 + 0.5 * Math.sin(beatAccumVal * Math.PI * 1.0 - i * 0.55);
      const brightness = (0.3 + wave * 0.5 + beatPulse * 0.35) * intensity;
      const col = cols[i % cols.length];
      const glowSprite = getRadialGlowSprite(glowBases[i % glowBases.length], 22);

      const gSize = 24 + beatPulse * 8;
      ctx.globalAlpha = Math.min(1, brightness);
      ctx.drawImage(glowSprite, bx - gSize * 0.5, by - gSize * 0.5, gSize, gSize);

      ctx.fillStyle = col;
      ctx.beginPath();
      ctx.arc(bx, by, 3.2 + beatPulse * 1.1, 0, Math.PI * 2);
      ctx.fill();
    }
    ctx.restore();
  };

  const drawGarbaCircleAndDandiya = (
    ctx: CanvasRenderingContext2D,
    w: number,
    h: number,
    bpm: number,
    beatAccumVal: number,
    beatPulse: number
  ) => {
    const cx = w * 0.52;
    const cy = h * 0.48;
    const baseR = Math.min(w, h) * 0.36;
    const tempoRatio = bpm / 90;
    const cols = getPaletteHex();

    ctx.save();
    ctx.translate(cx, cy);

    // 1. Slow Mandala Backdrop (~15% opacity)
    ctx.save();
    ctx.rotate(clock * 0.1 * tempoRatio);
    ctx.globalAlpha = 0.15 * intensity;
    ctx.strokeStyle = dayColour.hex;
    ctx.lineWidth = 1.25;
    [baseR * 0.56, baseR * 0.78, baseR].forEach((rad) => {
      ctx.beginPath();
      ctx.arc(0, 0, rad, 0, Math.PI * 2);
      ctx.stroke();
    });
    for (let i = 0; i < 16; i++) {
      ctx.rotate(Math.PI / 8);
      ctx.beginPath();
      ctx.moveTo(baseR * 0.56, 0);
      ctx.lineTo(baseR, 0);
      ctx.stroke();
    }
    ctx.restore();

    // 2. 3 Concentric Orbiting Garba Light-Dot Rings (alternating CW / CCW / CW)
    ctx.globalCompositeOperation = 'lighter';
    const rings = layer?.isMobile ? [0.62, 0.94] : [0.56, 0.78, 1.0];
    rings.forEach((mult, rIdx) => {
      const rx = baseR * mult;
      const ry = rx * 0.78;
      const dir = rIdx % 2 === 0 ? 1 : -1;
      const dots = Math.round((14 + rIdx * 6) * Math.max(0.55, intensity));
      const speed = (0.28 + rIdx * 0.08) * tempoRatio * dir;

      for (let d = 0; d < dots; d++) {
        const ang = (d / dots) * Math.PI * 2 + clock * speed;
        const dx = Math.cos(ang) * rx;
        const dy = Math.sin(ang) * ry;
        const col = cols[(d + rIdx) % cols.length];
        ctx.globalAlpha = (0.48 + beatPulse * 0.3) * intensity;
        ctx.fillStyle = col;
        ctx.beginPath();
        ctx.arc(dx, dy, 2.6 + beatPulse * 1.1, 0, Math.PI * 2);
        ctx.fill();
      }
    });
    ctx.restore();

    // 3. Travelling Wave of Dandiya Stick Pairs Around the Circle
    const pairCount = layer?.isMobile ? 8 : 12;
    if (lastPairBeats.length !== pairCount) {
      lastPairBeats = new Array(pairCount).fill(-1);
    }

    for (let i = 0; i < pairCount; i++) {
      const ang = (i / pairCount) * Math.PI * 2 - Math.PI / 2;
      const px = cx + Math.cos(ang) * (baseR * 1.02);
      const py = cy + Math.sin(ang) * (baseR * 0.8);

      // Wave stagger: one pair after another strikes along the circle
      const localPhase = beatAccumVal - (i / pairCount) * 1.0;
      const pairBeat = Math.floor(localPhase);
      const pairFrac = localPhase - pairBeat;

      if (pairBeat > lastPairBeats[i]) {
        lastPairBeats[i] = pairBeat;
        if (localPhase >= 0) {
          spawnStrikeBurst(px, py - 10, cols[i % cols.length], 0.85);
        }
      }

      const swing = Math.abs(Math.sin(Math.max(0, pairFrac) * Math.PI)) * 0.58;
      const stickLen = layer?.isMobile ? 22 : 28;
      const cLeft = i % 2 === 0 ? dayColour.hex : MAGENTA_HEX;
      const cRight = GOLD_HEX;

      ctx.save();
      ctx.translate(px, py);
      ctx.rotate(ang + Math.PI / 2);
      ctx.globalAlpha = Math.max(0.45, intensity * 0.88);

      const drawStick = (side: -1 | 1, color: string) => {
        ctx.save();
        ctx.rotate(side * (0.12 + swing));
        ctx.shadowColor = color;
        ctx.shadowBlur = 10;
        ctx.strokeStyle = color;
        ctx.lineWidth = 3.2;
        ctx.lineCap = 'round';
        ctx.beginPath();
        ctx.moveTo(side * 4, stickLen * 0.4);
        ctx.lineTo(side * -3, -stickLen * 0.6);
        ctx.stroke();

        ctx.strokeStyle = GOLD_HEX;
        ctx.lineWidth = 1.6;
        ctx.beginPath();
        ctx.moveTo(side * 1.5, 0);
        ctx.lineTo(0, -stickLen * 0.28);
        ctx.stroke();
        ctx.restore();
      };

      drawStick(-1, cLeft);
      drawStick(1, cRight);
      ctx.restore();
    }
  };

  return {
    id: 'navratri',
    start(container: HTMLElement, opts: FestivalEffectOptions) {
      hostEl = container;
      intensity = Math.max(0.25, opts.intensity);
      dayColour = getNavratriColourOfDay(opts.effectiveDate || getTodayIST());
      layer = createManagedCanvasLayer(container, 'navratri', 'night', 1);

      clock = 0;
      beatAccum = 0;
      sparks = [];
      ripples = [];
      confetti = [];
      clashes = [];
      lastPairBeats = [];
      seedGlitter();

      if (opts.isPeak) {
        spawnConfettiBurst();
      }

      onHostPointerDown = (e: PointerEvent) => {
        const target = e.target as HTMLElement | null;
        if (!target || target.closest('a,button,input,textarea,select,label,[data-no-fw]') || !layer) return;
        const rect = container.getBoundingClientRect();
        const x = e.clientX - rect.left;
        const y = e.clientY - rect.top;
        clashes.push({ x, y, life: 0, maxLife: 0.45 });
        spawnStrikeBurst(x, y, dayColour.hex, 1.35);
      };

      onHostPointerMove = (e: PointerEvent) => {
        if (!layer) return;
        const now = performance.now();
        if (now - lastMoveTime < 28) return;
        lastMoveTime = now;
        const rect = container.getBoundingClientRect();
        const x = e.clientX - rect.left;
        const y = e.clientY - rect.top;
        for (let i = 0; i < 2; i++) {
          if (sparks.length >= layer.particleCap) sparks.shift();
          sparks.push({
            x: x + (Math.random() - 0.5) * 8,
            y: y + (Math.random() - 0.5) * 8,
            vx: (Math.random() - 0.5) * 55,
            vy: -25 - Math.random() * 45,
            color: i === 0 ? dayColour.hex : GOLD_HEX,
            size: 1.8 + Math.random() * 1.4,
            life: 0,
            maxLife: 0.45 + Math.random() * 0.2,
          });
        }
      };

      container.addEventListener('pointerdown', onHostPointerDown);
      container.addEventListener('pointermove', onHostPointerMove, { passive: true });

      layer.startLoop((dt) => {
        if (!layer) return;
        clock += dt;
        const bpm = getTempoAtTime(clock);
        beatAccum += (bpm / 60) * dt;
        const beatFrac = beatAccum - Math.floor(beatAccum);
        const beatPulse = Math.exp(-beatFrac * 5.2);

        const { ctx, width, height } = layer;
        ctx.clearRect(0, 0, width, height);

        drawBeatEdgeGlow(ctx, width, height, beatPulse);
        drawTopStringLights(ctx, width, beatAccum, beatPulse);
        drawGarbaCircleAndDandiya(ctx, width, height, bpm, beatAccum, beatPulse);

        // Sparkling mirror-work (abhla) glitter drifting upward
        ctx.save();
        ctx.globalCompositeOperation = 'lighter';
        for (const g of glitters) {
          g.y += g.vy * dt;
          g.x += (g.vx + Math.sin(clock * 1.5 + g.phase) * 10) * dt;
          if (g.y < -10) {
            g.y = height + 8;
            g.x = Math.random() * width;
          }
          const tw = 0.25 + 0.75 * Math.pow(0.5 + 0.5 * Math.sin(clock * 6 + g.phase), 2);
          ctx.globalAlpha = tw * 0.75 * intensity;
          ctx.fillStyle = g.color;
          ctx.save();
          ctx.translate(g.x, g.y);
          ctx.rotate(Math.PI / 4 + clock * 0.8);
          ctx.fillRect(-g.size * 0.5, -g.size * 0.5, g.size, g.size);
          ctx.restore();
        }
        ctx.restore();

        // Click/tap interactive crossed dandiya clash visual
        for (let i = clashes.length - 1; i >= 0; i--) {
          const cl = clashes[i];
          cl.life += dt;
          if (cl.life >= cl.maxLife) {
            clashes.splice(i, 1);
            continue;
          }
          const alpha = 1 - cl.life / cl.maxLife;
          ctx.save();
          ctx.translate(cl.x, cl.y);
          ctx.globalAlpha = alpha * 0.95;
          [-0.45, 0.45].forEach((rot, idx) => {
            ctx.save();
            ctx.rotate(rot * (1 - cl.life * 1.1));
            ctx.strokeStyle = idx === 0 ? dayColour.hex : MAGENTA_HEX;
            ctx.shadowColor = idx === 0 ? dayColour.hex : GOLD_HEX;
            ctx.shadowBlur = 12;
            ctx.lineWidth = 4;
            ctx.lineCap = 'round';
            ctx.beginPath();
            ctx.moveTo(0, 18);
            ctx.lineTo(0, -18);
            ctx.stroke();
            ctx.restore();
          });
          ctx.restore();
        }

        // Expanding beat & clash ripple rings
        ctx.save();
        ctx.globalCompositeOperation = 'lighter';
        for (let i = ripples.length - 1; i >= 0; i--) {
          const rp = ripples[i];
          rp.life += dt;
          if (rp.life >= rp.maxLife) {
            ripples.splice(i, 1);
            continue;
          }
          const p = rp.life / rp.maxLife;
          rp.r = 4 + p * rp.maxR;
          ctx.globalAlpha = (1 - p) * 0.65 * intensity;
          ctx.strokeStyle = rp.color;
          ctx.lineWidth = 1.6;
          ctx.beginPath();
          ctx.arc(rp.x, rp.y, rp.r, 0, Math.PI * 2);
          ctx.stroke();
        }

        // Strike & mouse-trail sparks
        for (let i = sparks.length - 1; i >= 0; i--) {
          const s = sparks[i];
          s.life += dt;
          if (s.life >= s.maxLife) {
            sparks.splice(i, 1);
            continue;
          }
          s.vy += 170 * dt;
          s.x += s.vx * dt;
          s.y += s.vy * dt;
          ctx.globalAlpha = Math.max(0, 1 - s.life / s.maxLife) * intensity;
          ctx.fillStyle = s.color;
          ctx.beginPath();
          ctx.arc(s.x, s.y, s.size, 0, Math.PI * 2);
          ctx.fill();
        }
        ctx.restore();

        // Peak / finale confetti
        for (let i = confetti.length - 1; i >= 0; i--) {
          const c = confetti[i];
          c.life += dt;
          if (c.life >= c.maxLife) {
            confetti.splice(i, 1);
            continue;
          }
          c.vx *= Math.pow(0.98, dt * 60);
          c.vy += 85 * dt;
          c.x += (c.vx + Math.sin(clock * 3 + i) * 20) * dt;
          c.y += c.vy * dt;
          c.rot += c.vRot * dt;

          ctx.save();
          ctx.globalAlpha = Math.max(0, 1 - c.life / c.maxLife) * 0.85;
          ctx.translate(c.x, c.y);
          ctx.rotate(c.rot);
          ctx.fillStyle = c.color;
          ctx.fillRect(-c.size * 0.5, -c.size * 0.3, c.size, c.size * 0.6);
          ctx.restore();
        }
      });
    },
    setIntensity(v: number) {
      intensity = Math.max(0.25, v);
      seedGlitter();
    },
    setTheme(nextTheme: 'night' | 'day') {
      layer?.setTheme(nextTheme);
    },
    finale() {
      spawnConfettiBurst();
      if (layer) {
        spawnStrikeBurst(layer.width * 0.52, layer.height * 0.42, dayColour.hex, 1.8);
      }
    },
    stop() {
      if (hostEl && onHostPointerDown) hostEl.removeEventListener('pointerdown', onHostPointerDown);
      if (hostEl && onHostPointerMove) hostEl.removeEventListener('pointermove', onHostPointerMove);
      layer?.destroy();
      layer = null;
      hostEl = null;
      sparks = [];
      ripples = [];
      glitters = [];
      confetti = [];
      clashes = [];
    },
  };
}
