import type { FestivalEffect, FestivalEffectOptions } from '../types';
import { createManagedCanvasLayer, getRadialGlowSprite, type ManagedLayerContext } from './baseCanvas';

let scriptLoadPromise: Promise<void> | null = null;

function ensureSBSkyShotsLoaded(): Promise<void> {
  if (typeof window !== 'undefined' && window.SBSkyShots) {
    return Promise.resolve();
  }
  if (scriptLoadPromise) return scriptLoadPromise;

  scriptLoadPromise = new Promise((resolve) => {
    const existing = document.querySelector<HTMLScriptElement>('script[data-sb-skyshots="1"]');
    if (existing) {
      if (window.SBSkyShots) {
        resolve();
        return;
      }
      existing.addEventListener('load', () => resolve(), { once: true });
      return;
    }

    const script = document.createElement('script');
    script.src = '/sb-skyshots.js';
    script.async = true;
    script.dataset.sbSkyshots = '1';
    script.addEventListener('load', () => resolve(), { once: true });
    script.addEventListener('error', () => resolve(), { once: true });
    document.body.appendChild(script);
  });

  return scriptLoadPromise;
}

interface FloatingSparkle {
  x: number;
  y: number;
  vy: number;
  vx: number;
  phase: number;
  size: number;
  alpha: number;
}

export function createDiwaliEffect(): FestivalEffect {
  let hostEl: HTMLElement | null = null;
  let layer: ManagedLayerContext | null = null;
  let intensity = 1;
  let theme: 'night' | 'day' = 'night';
  let soundOn = false;
  let active = false;
  let mountedSkyIntensity: number | null = null;
  let clock = 0;
  let sparkles: FloatingSparkle[] = [];

  const initOrUpdateSkyShots = async () => {
    await ensureSBSkyShotsLoaded();
    if (!active || !hostEl || !window.SBSkyShots) return;

    // Only destroy & re-init SBSkyShots when intensity actually changed
    if (mountedSkyIntensity === intensity) return;
    mountedSkyIntensity = intensity;

    window.SBSkyShots.destroy();
    window.SBSkyShots.init({
      container: hostEl,
      avoid: ['.hero-headline-avoid', '.hero-dashboard-avoid'],
      respectReducedMotion: false,
      maxParticles: Math.round(2600 * intensity),
      maxParticlesMobile: Math.round(1000 * intensity),
      showGap: [6 / intensity, 10 / intensity],
      introFinale: intensity === 1,
    });
    window.SBSkyShots.setTheme(theme);
    window.SBSkyShots.setSound(soundOn);
    window.SBSkyShots.setEnabled(true);
  };

  const seedSparkles = (w: number, h: number) => {
    const count = Math.round((layer?.isMobile ? 22 : 46) * intensity);
    sparkles = Array.from({ length: count }, () => ({
      x: Math.random() * w,
      y: Math.random() * h,
      vy: -(10 + Math.random() * 18),
      vx: (Math.random() - 0.5) * 10,
      phase: Math.random() * Math.PI * 2,
      size: 1.1 + Math.random() * 1.8,
      alpha: 0.35 + Math.random() * 0.55,
    }));
  };

  const drawToranGarland = (ctx: CanvasRenderingContext2D, w: number, alpha: number) => {
    const swags = Math.max(5, Math.round(w / 175));
    const segW = w / swags;
    const drop = Math.min(44, Math.max(26, w * 0.032));

    ctx.save();
    ctx.globalAlpha = alpha * (theme === 'day' ? 0.65 : 0.92);

    for (let i = 0; i < swags; i++) {
      const x0 = i * segW;
      const x1 = (i + 1) * segW;
      const mx = (x0 + x1) * 0.5;
      const sway = Math.sin(clock * 1.4 + i * 0.9) * 2.5;

      // Dark golden garland cord
      ctx.strokeStyle = 'rgba(217, 119, 6, 0.78)';
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.moveTo(x0, 4);
      ctx.quadraticCurveTo(mx, drop + sway, x1, 4);
      ctx.stroke();

      // Mango leaves + marigold flowers along arc
      const beads = 7;
      for (let b = 0; b <= beads; b++) {
        const t = b / beads;
        const px = (1 - t) * (1 - t) * x0 + 2 * (1 - t) * t * mx + t * t * x1;
        const py = (1 - t) * (1 - t) * 4 + 2 * (1 - t) * t * (drop + sway) + t * t * 4;

        // Subtle emerald leaf hanging down
        if (b > 0 && b < beads && b % 2 === 1) {
          ctx.fillStyle = '#15803D';
          ctx.beginPath();
          ctx.ellipse(px, py + 9, 3.2, 8.5, Math.sin(clock + b) * 0.08, 0, Math.PI * 2);
          ctx.fill();
        }

        // Layered marigold bloom (orange outer + bright gold center)
        const r = b === 0 || b === beads ? 6.5 : 5.2;
        ctx.fillStyle = b % 2 === 0 ? '#F97316' : '#FACC15';
        ctx.beginPath();
        ctx.arc(px, py, r, 0, Math.PI * 2);
        ctx.fill();

        ctx.fillStyle = '#FEF08A';
        ctx.beginPath();
        ctx.arc(px - 1, py - 1, r * 0.42, 0, Math.PI * 2);
        ctx.fill();
      }
    }
    ctx.restore();
  };

  const drawDiyaRow = (ctx: CanvasRenderingContext2D, w: number, h: number, alpha: number) => {
    const diyaCount = Math.max(4, Math.round((layer?.isMobile ? 6 : 12) * Math.max(0.35, intensity)));
    const yBase = h - 78; // Seated right above bottom ticker edge
    const warmGlow = getRadialGlowSprite('rgba(255, 165, 35,', 44);

    ctx.save();
    for (let i = 0; i < diyaCount; i++) {
      const t = (i + 0.5) / diyaCount;
      const dx = w * (0.04 + t * 0.92);
      const dy = yBase + Math.sin(i * 1.7) * 3;
      const flicker = 0.85 + 0.15 * Math.sin(clock * 11.5 + i * 2.1) + 0.07 * Math.cos(clock * 19 + i);

      // Additive warm glow aura behind flame
      ctx.globalCompositeOperation = theme === 'day' ? 'source-over' : 'lighter';
      ctx.globalAlpha = alpha * 0.58 * flicker;
      ctx.drawImage(warmGlow, dx - 32 * flicker, dy - 38 * flicker, 64 * flicker, 64 * flicker);

      ctx.globalCompositeOperation = 'source-over';
      ctx.globalAlpha = alpha * 0.95;

      // Terracotta earthen bowl with radial highlight
      const potGrad = ctx.createLinearGradient(dx - 13, dy, dx + 13, dy + 9);
      potGrad.addColorStop(0, '#B45309');
      potGrad.addColorStop(0.5, '#9A3412');
      potGrad.addColorStop(1, '#451A03');
      ctx.fillStyle = potGrad;
      ctx.beginPath();
      ctx.moveTo(dx - 13, dy);
      ctx.quadraticCurveTo(dx, dy + 12, dx + 13, dy);
      ctx.closePath();
      ctx.fill();

      // Golden rim
      ctx.strokeStyle = 'rgba(251, 191, 36, 0.55)';
      ctx.lineWidth = 1;
      ctx.beginPath();
      ctx.ellipse(dx, dy, 12.5, 2.5, 0, 0, Math.PI * 2);
      ctx.stroke();

      // Living flame teardrop
      const flameH = 14 * flicker;
      const swayX = Math.sin(clock * 8 + i * 1.3) * 1.6;
      const flameGrad = ctx.createLinearGradient(dx, dy - flameH, dx, dy);
      flameGrad.addColorStop(0, '#FFFFFF');
      flameGrad.addColorStop(0.45, '#FDE047');
      flameGrad.addColorStop(1, '#EA580C');
      ctx.fillStyle = flameGrad;
      ctx.beginPath();
      ctx.moveTo(dx, dy - 1);
      ctx.bezierCurveTo(dx - 5, dy - 4, dx - 3, dy - flameH * 0.7, dx + swayX, dy - flameH);
      ctx.bezierCurveTo(dx + 3, dy - flameH * 0.7, dx + 5, dy - 4, dx, dy - 1);
      ctx.fill();
    }
    ctx.restore();
  };

  return {
    id: 'diwali',
    start(container: HTMLElement, opts: FestivalEffectOptions) {
      active = true;
      hostEl = container;
      intensity = Math.max(0.25, opts.intensity);
      theme = opts.theme ?? 'night';
      soundOn = !!opts.soundEnabled;

      layer = createManagedCanvasLayer(container, 'diwali', theme, 2);
      seedSparkles(layer.width, layer.height);
      void initOrUpdateSkyShots();

      layer.startLoop((dt) => {
        if (!layer) return;
        clock += dt;
        const { ctx, width, height, particleCap } = layer;
        ctx.clearRect(0, 0, width, height);

        const decorAlpha = Math.max(0.35, Math.min(1, 0.28 + intensity * 0.72));
        drawToranGarland(ctx, width, decorAlpha);
        drawDiyaRow(ctx, width, height, decorAlpha);

        // Slow drifting festive amber sparkles
        const limit = Math.min(sparkles.length, particleCap);
        ctx.save();
        ctx.globalCompositeOperation = theme === 'day' ? 'source-over' : 'lighter';
        for (let i = 0; i < limit; i++) {
          const s = sparkles[i];
          s.x += (s.vx + Math.sin(clock + s.phase) * 6) * dt;
          s.y += s.vy * dt;
          if (s.y < -10) {
            s.y = height - 40;
            s.x = Math.random() * width;
          }
          if (s.x < 0) s.x = width;
          if (s.x > width) s.x = 0;

          const tw = 0.45 + 0.55 * Math.sin(clock * 4.5 + s.phase);
          ctx.globalAlpha = s.alpha * tw * decorAlpha * 0.85;
          ctx.fillStyle = '#FCD34D';
          ctx.beginPath();
          ctx.arc(s.x, s.y, s.size, 0, Math.PI * 2);
          ctx.fill();
        }
        ctx.restore();
      });
    },
    setIntensity(v: number) {
      const clamped = Math.max(0.25, v);
      if (clamped === intensity) return;
      intensity = clamped;
      if (layer) seedSparkles(layer.width, layer.height);
      void initOrUpdateSkyShots();
    },
    setTheme(nextTheme: 'night' | 'day') {
      theme = nextTheme;
      layer?.setTheme(nextTheme);
      window.SBSkyShots?.setTheme(nextTheme);
    },
    setSound(on: boolean) {
      soundOn = on;
      window.SBSkyShots?.setSound(on);
    },
    finale() {
      window.SBSkyShots?.finale();
    },
    stop() {
      active = false;
      mountedSkyIntensity = null;
      window.SBSkyShots?.destroy();
      layer?.destroy();
      layer = null;
      hostEl = null;
      sparkles = [];
    },
  };
}
