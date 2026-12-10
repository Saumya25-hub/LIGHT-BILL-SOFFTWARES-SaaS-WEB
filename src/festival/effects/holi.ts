import type { FestivalEffect, FestivalEffectOptions } from '../types';
import {
  createManagedCanvasLayer,
  getRadialGlowSprite,
  isPointOverAvoid,
  type ManagedLayerContext,
} from './baseCanvas';

interface PaletteSet {
  rgbs: string[];
  hexes: string[];
}

const HOLI_PALETTES: PaletteSet[] = [
  {
    // Pink / Magenta
    rgbs: ['rgba(236, 72, 153,', 'rgba(217, 70, 239,', 'rgba(244, 63, 94,'],
    hexes: ['#EC4899', '#D946EF', '#F43F5E'],
  },
  {
    // Yellow / Orange
    rgbs: ['rgba(234, 179, 8,', 'rgba(249, 115, 22,', 'rgba(251, 146, 60,'],
    hexes: ['#EAB308', '#F97316', '#FB923C'],
  },
  {
    // Green / Blue
    rgbs: ['rgba(16, 185, 129,', 'rgba(2, 132, 199,', 'rgba(34, 197, 94,'],
    hexes: ['#10B981', '#0284C7', '#22C55E'],
  },
  {
    // Purple
    rgbs: ['rgba(124, 58, 237,', 'rgba(168, 85, 247,', 'rgba(236, 72, 153,'],
    hexes: ['#7C3AED', '#A855F7', '#EC4899'],
  },
];

interface GulalParticle {
  x: number;
  y: number;
  vx: number;
  vy: number;
  radius: number;
  grow: number;
  life: number;
  maxLife: number;
  colorRgb: string;
  alpha: number;
  phase: number;
}

interface WaterDroplet {
  x: number;
  y: number;
  vx: number;
  vy: number;
  size: number;
  colorHex: string;
  colorRgb: string;
  life: number;
  maxLife: number;
  fromJet?: boolean;
}

interface WaterBalloon {
  x: number;
  y: number;
  vx: number;
  vy: number;
  targetY: number;
  radius: number;
  colorHex: string;
  colorRgb: string;
}

interface SplatterDrip {
  dx: number;
  dy: number;
  len: number;
  speed: number;
  width: number;
}

interface GlassStain {
  x: number;
  y: number;
  radius: number;
  colorRgb: string;
  colorHex: string;
  life: number;
  maxLife: number;
  blobs: Array<{ dx: number; dy: number; r: number }>;
  drips: SplatterDrip[];
}

export function createHoliEffect(): FestivalEffect {
  let layer: ManagedLayerContext | null = null;
  let hostEl: HTMLElement | null = null;
  let intensity = 1;
  let clock = 0;

  let puffs: GulalParticle[] = [];
  let droplets: WaterDroplet[] = [];
  let balloons: WaterBalloon[] = [];
  let stains: GlassStain[] = [];

  let nextBurstTimer = 0.6;
  let nextJetTimer = 1.4;
  let nextBalloonTimer = 2.8;
  let tiltWindX = 0;
  let prevMouse: { x: number; y: number; time: number } | null = null;
  let holdStart: { x: number; y: number; time: number } | null = null;
  let moveCounter = 0;

  let onPointerDown: ((e: PointerEvent) => void) | null = null;
  let onPointerUp: ((e: PointerEvent) => void) | null = null;
  let onPointerCancel: (() => void) | null = null;
  let onPointerMove: ((e: PointerEvent) => void) | null = null;
  let onDeviceOrientation: ((e: DeviceOrientationEvent) => void) | null = null;

  const getCurrentPalette = (): PaletteSet => {
    const cycle = Math.floor(clock / 30);
    return HOLI_PALETTES[cycle % HOLI_PALETTES.length];
  };

  // 30s choreography phase: returns storm factor [0.22 .. 1.0]
  const getChoreoScale = (): { label: 'drizzle' | 'buildup' | 'storm' | 'settle'; drive: number } => {
    const t = clock % 30;
    if (t < 7) return { label: 'drizzle', drive: 0.28 };
    if (t < 15) return { label: 'buildup', drive: 0.58 };
    if (t < 22) return { label: 'storm', drive: 1.0 };
    return { label: 'settle', drive: 0.34 };
  };

  const pickColor = () => {
    const pal = getCurrentPalette();
    const idx = Math.floor(Math.random() * pal.rgbs.length);
    return { rgb: pal.rgbs[idx], hex: pal.hexes[idx] };
  };

  const spawnPowderBurst = (
    ox: number,
    oy: number,
    dirX: number,
    dirY: number,
    count: number,
    scale = 1,
    forcedRgb?: string
  ) => {
    if (!layer) return;
    const cap = layer.particleCap;
    const chosen = forcedRgb ?? pickColor().rgb;
    const pal = getCurrentPalette();

    for (let i = 0; i < count; i++) {
      if (puffs.length >= cap) puffs.shift();
      const spreadAngle = Math.atan2(dirY, dirX) + (Math.random() - 0.5) * 1.25;
      const spd = (65 + Math.random() * 240) * Math.min(1.4, scale);
      puffs.push({
        x: ox + (Math.random() - 0.5) * 20,
        y: oy + (Math.random() - 0.5) * 20,
        vx: Math.cos(spreadAngle) * spd,
        vy: Math.sin(spreadAngle) * spd - 22,
        radius: (14 + Math.random() * 24) * Math.min(1.35, scale),
        grow: 16 + Math.random() * 24,
        life: 0,
        maxLife: 1.6 + Math.random() * 1.5,
        colorRgb: Math.random() < 0.78 ? chosen : pal.rgbs[Math.floor(Math.random() * pal.rgbs.length)],
        alpha: 0.34 + Math.random() * 0.22,
        phase: Math.random() * Math.PI * 2,
      });
    }
  };

  const addGlassStain = (sx: number, sy: number, rgb: string, hex: string, scale = 1) => {
    if (!layer) return;
    // Cap stains on glass layer at 9 so screen stays sharp & performant
    if (stains.length >= 9) stains.shift();
    const baseR = (28 + Math.random() * 34) * Math.min(1.4, scale);
    const blobs = Array.from({ length: 6 }, () => ({
      dx: (Math.random() - 0.5) * baseR * 1.15,
      dy: (Math.random() - 0.5) * baseR * 0.95,
      r: baseR * (0.32 + Math.random() * 0.45),
    }));
    const drips = Array.from({ length: 3 + Math.floor(Math.random() * 3) }, () => ({
      dx: (Math.random() - 0.5) * baseR * 0.9,
      dy: baseR * 0.25,
      len: 4 + Math.random() * 8,
      speed: 8 + Math.random() * 14,
      width: 2.2 + Math.random() * 2.5,
    }));
    stains.push({
      x: Math.max(40, Math.min(layer.width - 40, sx)),
      y: Math.max(85, Math.min(layer.height - 95, sy)),
      radius: baseR,
      colorRgb: rgb,
      colorHex: hex,
      life: 0,
      maxLife: 6 + Math.random() * 4,
      blobs,
      drips,
    });
  };

  const spawnBalloon = () => {
    if (!layer || balloons.length >= 4) return;
    const { width, height } = layer;
    const fromLeft = Math.random() < 0.5;
    const { rgb, hex } = pickColor();
    const startX = fromLeft ? -20 : width + 20;
    const startY = height * (0.48 + Math.random() * 0.28);
    const speedX = (fromLeft ? 1 : -1) * (240 + Math.random() * 190);
    balloons.push({
      x: startX,
      y: startY,
      vx: speedX,
      vy: -(240 + Math.random() * 140),
      targetY: height * (0.14 + Math.random() * 0.36),
      radius: 9 + Math.random() * 4,
      colorHex: hex,
      colorRgb: rgb,
    });
  };

  const firePichkariJet = (fromLeft: boolean) => {
    if (!layer) return;
    const { width, height, isMobile } = layer;
    const { rgb, hex } = pickColor();
    const ox = fromLeft ? 16 : width - 16;
    const oy = height - 42;
    const drops = Math.round((isMobile ? 16 : 28) * Math.max(0.5, intensity));

    for (let i = 0; i < drops; i++) {
      const spread = (Math.random() - 0.5) * 0.24;
      const baseAngle = fromLeft ? -Math.PI * 0.28 : -Math.PI * 0.72;
      const spd = 420 + i * 11 + Math.random() * 90;
      if (droplets.length >= layer.particleCap) droplets.shift();
      droplets.push({
        x: ox,
        y: oy,
        vx: Math.cos(baseAngle + spread) * spd,
        vy: Math.sin(baseAngle + spread) * spd,
        size: 2.5 + Math.random() * 3.2,
        colorHex: hex,
        colorRgb: rgb,
        life: 0,
        maxLife: 1.05 + Math.random() * 0.45,
        fromJet: true,
      });
    }
  };

  const triggerStormBurst = () => {
    if (!layer) return;
    const { width: w, height: h, isMobile } = layer;
    const pal = getCurrentPalette();
    const n = Math.round((isMobile ? 22 : 42) * Math.max(0.5, intensity));
    spawnPowderBurst(0, h * 0.32, 1, -0.15, n, 1.2, pal.rgbs[0]);
    spawnPowderBurst(w, h * 0.28, -1, -0.1, n, 1.2, pal.rgbs[1 % pal.rgbs.length]);
    firePichkariJet(true);
    firePichkariJet(false);
    spawnBalloon();
  };

  return {
    id: 'holi',
    start(container: HTMLElement, opts: FestivalEffectOptions) {
      hostEl = container;
      intensity = Math.max(0.25, opts.intensity);
      layer = createManagedCanvasLayer(container, 'holi', 'day', 1);
      clock = opts.isPeak ? 15 : 0; // Start straight into Colour Storm on peak day
      puffs = [];
      droplets = [];
      balloons = [];
      stains = [];
      tiltWindX = 0;

      if (opts.isPeak) {
        triggerStormBurst();
      } else {
        const w = layer.width;
        const h = layer.height;
        spawnPowderBurst(0, h * 0.38, 1, -0.2, Math.round(20 * intensity));
        spawnPowderBurst(w, h * 0.34, -1, -0.2, Math.round(20 * intensity));
      }

      onPointerDown = (e: PointerEvent) => {
        const target = e.target as HTMLElement | null;
        if (!target || target.closest('a,button,input,textarea,select,label,[data-no-fw]') || !layer) return;
        const r = container.getBoundingClientRect();
        holdStart = {
          x: e.clientX - r.left,
          y: e.clientY - r.top,
          time: performance.now(),
        };
      };

      const releaseBurst = (cx: number, cy: number) => {
        if (!layer) return;
        const holdMs = holdStart ? performance.now() - holdStart.time : 0;
        holdStart = null;
        const charge = Math.min(2.3, 1 + (holdMs / 750) * 1.3);
        const { rgb, hex } = pickColor();
        const count = Math.round((layer.isMobile ? 20 : 34) * intensity * charge);
        spawnPowderBurst(cx, cy, 0, -1, Math.round(count * 0.6), charge, rgb);
        spawnPowderBurst(cx, cy, 1, 0, Math.round(count * 0.4), charge, rgb);

        for (let i = 0; i < Math.round(14 * charge); i++) {
          const ang = Math.random() * Math.PI * 2;
          const spd = (90 + Math.random() * 190) * charge;
          droplets.push({
            x: cx,
            y: cy,
            vx: Math.cos(ang) * spd,
            vy: Math.sin(ang) * spd - 40,
            size: 3 + Math.random() * 3.5,
            colorHex: hex,
            colorRgb: rgb,
            life: 0,
            maxLife: 0.7 + Math.random() * 0.45,
          });
        }
        if (charge > 1.3) {
          addGlassStain(cx, cy, rgb, hex, charge * 0.75);
        }
      };

      onPointerUp = (e: PointerEvent) => {
        if (!holdStart || !layer) return;
        const r = container.getBoundingClientRect();
        releaseBurst(e.clientX - r.left, e.clientY - r.top);
      };

      onPointerCancel = () => {
        holdStart = null;
      };

      onPointerMove = (e: PointerEvent) => {
        if (!layer) return;
        const r = container.getBoundingClientRect();
        const mx = e.clientX - r.left;
        const my = e.clientY - r.top;
        const now = performance.now();

        // Push nearby powder particles like localized cursor wind
        if (prevMouse && now - prevMouse.time < 90) {
          const dtMove = Math.max(0.008, (now - prevMouse.time) / 1000);
          const mvx = Math.max(-450, Math.min(450, (mx - prevMouse.x) / dtMove));
          const mvy = Math.max(-450, Math.min(450, (my - prevMouse.y) / dtMove));
          for (let i = 0; i < puffs.length; i++) {
            const p = puffs[i];
            const dx = p.x - mx;
            const dy = p.y - my;
            const distSq = dx * dx + dy * dy;
            if (distSq < 15000) {
              const force = 1 - distSq / 15000;
              p.vx += mvx * force * 0.16;
              p.vy += mvy * force * 0.16;
            }
          }
        }
        prevMouse = { x: mx, y: my, time: now };

        if (e.pointerType !== 'touch' && ++moveCounter % 4 === 0 && puffs.length < layer.particleCap) {
          const { rgb } = pickColor();
          puffs.push({
            x: mx,
            y: my,
            vx: (Math.random() - 0.5) * 45,
            vy: -15 + (Math.random() - 0.5) * 35,
            radius: 10 + Math.random() * 14,
            grow: 12,
            life: 0,
            maxLife: 0.75 + Math.random() * 0.35,
            colorRgb: rgb,
            alpha: 0.24,
            phase: Math.random() * Math.PI * 2,
          });
        }
      };

      // Attach passive tilt wind only when browser exposes DeviceOrientation without a gated permission prompt
      if (
        typeof DeviceOrientationEvent !== 'undefined' &&
        typeof (DeviceOrientationEvent as unknown as { requestPermission?: unknown }).requestPermission !== 'function'
      ) {
        onDeviceOrientation = (e: DeviceOrientationEvent) => {
          if (typeof e.gamma === 'number') {
            tiltWindX = Math.max(-90, Math.min(90, e.gamma * 2.2));
          }
        };
        window.addEventListener('deviceorientation', onDeviceOrientation, { passive: true });
      }

      container.addEventListener('pointerdown', onPointerDown);
      container.addEventListener('pointerup', onPointerUp);
      container.addEventListener('pointercancel', onPointerCancel);
      container.addEventListener('pointermove', onPointerMove, { passive: true });

      layer.startLoop((dt) => {
        if (!layer || !hostEl) return;
        clock += dt;
        const { ctx, width, height, isMobile } = layer;
        ctx.clearRect(0, 0, width, height);

        const choreo = getChoreoScale();
        const windX = Math.sin(clock * 0.35) * 28 + Math.cos(clock * 0.17) * 16 + tiltWindX;

        // Edge gulal bursts driven by choreography intensity
        nextBurstTimer -= dt;
        if (nextBurstTimer <= 0) {
          nextBurstTimer = (2.6 - choreo.drive * 1.55) / Math.max(0.5, intensity) + Math.random() * 0.8;
          const fromLeft = Math.random() < 0.5;
          const count = Math.round((isMobile ? 16 : 32) * intensity * (0.45 + choreo.drive * 0.75));
          spawnPowderBurst(
            fromLeft ? 0 : width,
            height * (0.18 + Math.random() * 0.54),
            fromLeft ? 1 : -1,
            -0.25 + (Math.random() - 0.5) * 0.35,
            count,
            0.85 + choreo.drive * 0.35
          );
        }

        // Pichkari jets during build-up & storm
        nextJetTimer -= dt;
        if (nextJetTimer <= 0 && (choreo.label === 'buildup' || choreo.label === 'storm')) {
          nextJetTimer = choreo.label === 'storm' ? 1.5 + Math.random() : 2.8 + Math.random() * 1.2;
          firePichkariJet(Math.random() < 0.5);
        }

        // Flying water balloons from margins
        nextBalloonTimer -= dt;
        if (nextBalloonTimer <= 0 && choreo.drive >= 0.45) {
          nextBalloonTimer = choreo.label === 'storm' ? 1.8 + Math.random() : 3.2 + Math.random() * 1.4;
          spawnBalloon();
        }

        // ALWAYS normal blending in Day mode with saturated colors + soft shadows + capped opacity
        ctx.save();
        ctx.globalCompositeOperation = 'source-over';

        // 1. Glass splatter stains + vertical drip streaks
        for (let i = stains.length - 1; i >= 0; i--) {
          const st = stains[i];
          st.life += dt;
          if (st.life >= st.maxLife) {
            stains.splice(i, 1);
            continue;
          }
          const p = st.life / st.maxLife;
          const fade = p < 0.12 ? p / 0.12 : 1 - (p - 0.12) / 0.88;
          const uiDim = isPointOverAvoid(hostEl, st.x, st.y) ? 0.22 : 0.72;
          ctx.globalAlpha = fade * 0.38 * intensity * uiDim;

          const sprite = getRadialGlowSprite(st.colorRgb, 48);
          ctx.drawImage(sprite, st.x - st.radius, st.y - st.radius, st.radius * 2, st.radius * 2);

          ctx.fillStyle = st.colorHex;
          for (const b of st.blobs) {
            ctx.beginPath();
            ctx.arc(st.x + b.dx, st.y + b.dy, b.r * 0.55, 0, Math.PI * 2);
            ctx.fill();
          }

          // Slow gravity drip streaks
          ctx.strokeStyle = st.colorHex;
          ctx.lineCap = 'round';
          for (const d of st.drips) {
            d.len = Math.min(72, d.len + d.speed * dt * (1 - p * 0.6));
            ctx.lineWidth = d.width;
            ctx.beginPath();
            ctx.moveTo(st.x + d.dx, st.y + d.dy);
            ctx.lineTo(st.x + d.dx, st.y + d.dy + d.len);
            ctx.stroke();
          }
        }

        // 2. Billowing gulal powder clouds with wind, turbulence & drag
        for (let i = puffs.length - 1; i >= 0; i--) {
          const g = puffs[i];
          g.life += dt;
          if (g.life >= g.maxLife) {
            puffs.splice(i, 1);
            continue;
          }
          const drag = Math.pow(0.945, dt * 60);
          g.vx = g.vx * drag + windX * 0.6 * dt + Math.sin(clock * 2.2 + g.phase) * 12 * dt;
          g.vy = g.vy * drag + 16 * dt + Math.cos(clock * 1.8 + g.phase) * 8 * dt;
          g.x += g.vx * dt;
          g.y += g.vy * dt;
          g.radius += g.grow * dt;

          const progress = g.life / g.maxLife;
          const fade = Math.sin(Math.min(1, progress) * Math.PI);
          const dimOverUi = isPointOverAvoid(hostEl, g.x, g.y) ? 0.24 : 1;
          // Total alpha cap keeps hero copy crisp
          ctx.globalAlpha = Math.min(0.48, g.alpha * fade * (0.55 + intensity * 0.45)) * dimOverUi;
          const sprite = getRadialGlowSprite(g.colorRgb, 48);
          ctx.drawImage(sprite, g.x - g.radius, g.y - g.radius, g.radius * 2, g.radius * 2);
        }

        // 3. Flying water balloons bursting into splashes
        for (let i = balloons.length - 1; i >= 0; i--) {
          const b = balloons[i];
          b.vy += 320 * dt;
          b.x += b.vx * dt;
          b.y += b.vy * dt;

          if (b.vy > 0 && b.y >= b.targetY) {
            // Burst balloon into mist + droplets + glass splatter
            spawnPowderBurst(b.x, b.y, 0, 0, Math.round(14 * intensity), 0.9, b.colorRgb);
            for (let k = 0; k < 18; k++) {
              const ang = Math.random() * Math.PI * 2;
              const spd = 85 + Math.random() * 190;
              droplets.push({
                x: b.x,
                y: b.y,
                vx: Math.cos(ang) * spd,
                vy: Math.sin(ang) * spd - 35,
                size: 3 + Math.random() * 3.5,
                colorHex: b.colorHex,
                colorRgb: b.colorRgb,
                life: 0,
                maxLife: 0.65 + Math.random() * 0.4,
              });
            }
            addGlassStain(b.x, b.y, b.colorRgb, b.colorHex, 1);
            balloons.splice(i, 1);
            continue;
          }

          if (b.x < -60 || b.x > width + 60 || b.y > height + 40) {
            balloons.splice(i, 1);
            continue;
          }

          ctx.save();
          ctx.globalAlpha = 0.92;
          ctx.shadowColor = 'rgba(0, 0, 0, 0.28)';
          ctx.shadowBlur = 6;
          ctx.fillStyle = b.colorHex;
          ctx.beginPath();
          ctx.ellipse(b.x, b.y, b.radius * 1.1, b.radius * 0.88, Math.atan2(b.vy, b.vx), 0, Math.PI * 2);
          ctx.fill();
          // Gloss highlight on water balloon
          ctx.fillStyle = 'rgba(255,255,255,0.45)';
          ctx.beginPath();
          ctx.arc(b.x - 2, b.y - 2.5, b.radius * 0.28, 0, Math.PI * 2);
          ctx.fill();
          ctx.restore();
        }

        // 4. Pichkari water droplets & splash beads
        for (let i = droplets.length - 1; i >= 0; i--) {
          const d = droplets[i];
          d.life += dt;
          if (d.life >= d.maxLife || d.y > height + 20) {
            // Pichkari mist break at end of jet arc
            if (d.fromJet && Math.random() < 0.22 && puffs.length < layer.particleCap) {
              puffs.push({
                x: d.x,
                y: d.y,
                vx: d.vx * 0.14,
                vy: d.vy * 0.1,
                radius: 10,
                grow: 16,
                life: 0,
                maxLife: 0.9,
                colorRgb: d.colorRgb,
                alpha: 0.22,
                phase: 0,
              });
            }
            droplets.splice(i, 1);
            continue;
          }
          d.vy += 420 * dt;
          d.vx += windX * 0.35 * dt;
          d.x += d.vx * dt;
          d.y += d.vy * dt;

          const dimOverUi = isPointOverAvoid(hostEl, d.x, d.y) ? 0.3 : 1;
          ctx.globalAlpha = (1 - d.life / d.maxLife) * 0.82 * dimOverUi;
          ctx.fillStyle = d.colorHex;
          ctx.beginPath();
          ctx.arc(d.x, d.y, d.size, 0, Math.PI * 2);
          ctx.fill();
        }

        ctx.restore();
      });
    },
    setIntensity(v: number) {
      intensity = Math.max(0.25, v);
    },
    setTheme(nextTheme: 'night' | 'day') {
      layer?.setTheme(nextTheme);
    },
    finale() {
      triggerStormBurst();
    },
    stop() {
      if (hostEl && onPointerDown) hostEl.removeEventListener('pointerdown', onPointerDown);
      if (hostEl && onPointerUp) hostEl.removeEventListener('pointerup', onPointerUp);
      if (hostEl && onPointerCancel) hostEl.removeEventListener('pointercancel', onPointerCancel);
      if (hostEl && onPointerMove) hostEl.removeEventListener('pointermove', onPointerMove);
      if (onDeviceOrientation) window.removeEventListener('deviceorientation', onDeviceOrientation);
      layer?.destroy();
      layer = null;
      hostEl = null;
      puffs = [];
      droplets = [];
      balloons = [];
      stains = [];
    },
  };
}
