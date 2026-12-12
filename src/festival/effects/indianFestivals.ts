import type { FestivalEffect, FestivalEffectOptions, FestivalId } from '../types';
import {
  createManagedCanvasLayer,
  getRadialGlowSprite,
  type ManagedLayerContext,
} from './baseCanvas';

export type PresetFestivalId =
  | 'newyear'
  | 'republic'
  | 'mahashivratri'
  | 'independence'
  | 'rakhi'
  | 'dussehra'
  | 'gurpurab';

interface FestivalVisualPreset {
  colors: string[];
  glowRgba: string;
  direction: 'fall' | 'rise';
  shape: 'petal' | 'spark' | 'confetti' | 'lamp';
  showCrescent?: boolean;
  crescentColor?: string;
  enableFireworks?: boolean;
}

const PRESETS: Record<PresetFestivalId, FestivalVisualPreset> = {
  newyear: {
    colors: ['#FDE68A', '#FBBF24', '#FFFFFF', '#38BDF8', '#F472B6'],
    glowRgba: 'rgba(251, 191, 36,',
    direction: 'fall',
    shape: 'spark',
    enableFireworks: true,
  },
  republic: {
    colors: ['#FF9933', '#FFFFFF', '#138808', '#1D4ED8'],
    glowRgba: 'rgba(255, 153, 51,',
    direction: 'fall',
    shape: 'confetti',
  },
  mahashivratri: {
    colors: ['#A5B4FC', '#C4B5FD', '#E0E7FF', '#38BDF8'],
    glowRgba: 'rgba(129, 140, 248,',
    direction: 'rise',
    shape: 'spark',
    showCrescent: true,
    crescentColor: '#E0E7FF',
  },
  independence: {
    colors: ['#FF9933', '#FFFFFF', '#138808', '#FACC15'],
    glowRgba: 'rgba(19, 136, 8,',
    direction: 'fall',
    shape: 'confetti',
  },
  rakhi: {
    colors: ['#FB7185', '#FBBF24', '#F97316', '#F43F5E'],
    glowRgba: 'rgba(244, 63, 94,',
    direction: 'fall',
    shape: 'petal',
  },
  dussehra: {
    colors: ['#F97316', '#FBBF24', '#EF4444', '#FDE047'],
    glowRgba: 'rgba(249, 115, 22,',
    direction: 'rise',
    shape: 'spark',
    enableFireworks: true,
  },
  gurpurab: {
    colors: ['#FBBF24', '#FDE68A', '#FB923C', '#FEF3C7'],
    glowRgba: 'rgba(251, 191, 36,',
    direction: 'rise',
    shape: 'lamp',
  },
};

interface Particle {
  x: number;
  y: number;
  vx: number;
  vy: number;
  size: number;
  rot: number;
  vRot: number;
  phase: number;
  alpha: number;
  color: string;
}

interface FireworkSpark {
  x: number;
  y: number;
  vx: number;
  vy: number;
  life: number;
  maxLife: number;
  size: number;
  color: string;
}

export function createIndianFestivalEffect(id: PresetFestivalId): FestivalEffect {
  const preset = PRESETS[id];
  let layer: ManagedLayerContext | null = null;
  let intensity = 1;
  let theme: 'night' | 'day' = 'night';
  let clock = 0;
  let boost = 0;
  let particles: Particle[] = [];
  let sparks: FireworkSpark[] = [];
  let nextBurstTimer = 0.6;

  const targetCount = () => {
    if (!layer) return 60;
    const base = layer.isMobile ? 55 : 120;
    return Math.min(layer.particleCap, Math.max(28, Math.round(base * Math.max(0.6, intensity) * layer.qualityScale)));
  };

  const makeParticle = (randomY: boolean): Particle => {
    const w = layer?.width || 1200;
    const h = layer?.height || 800;
    const rise = preset.direction === 'rise';
    return {
      x: Math.random() * w,
      y: randomY ? Math.random() * h : rise ? h + 20 : -20,
      vx: (Math.random() - 0.5) * 22,
      vy: rise ? -(22 + Math.random() * 34) : 26 + Math.random() * 38,
      size: preset.shape === 'confetti' ? 5 + Math.random() * 5 : 2.5 + Math.random() * 3.5,
      rot: Math.random() * Math.PI * 2,
      vRot: (Math.random() - 0.5) * 2.4,
      phase: Math.random() * Math.PI * 2,
      alpha: 0.48 + Math.random() * 0.45,
      color: preset.colors[Math.floor(Math.random() * preset.colors.length)],
    };
  };

  const spawnFireworkBurst = () => {
    if (!layer) return;
    const w = layer.width;
    const h = layer.height;
    const cx = w * (0.18 + Math.random() * 0.68);
    const cy = h * (0.14 + Math.random() * 0.28);
    const burstColor = preset.colors[Math.floor(Math.random() * preset.colors.length)];
    const count = layer.isMobile ? 24 : 40;
    for (let i = 0; i < count; i++) {
      const ang = (i / count) * Math.PI * 2 + (Math.random() - 0.5) * 0.14;
      const spd = 75 + Math.random() * 145;
      sparks.push({
        x: cx,
        y: cy,
        vx: Math.cos(ang) * spd,
        vy: Math.sin(ang) * spd,
        life: 0,
        maxLife: 1.0 + Math.random() * 0.55,
        size: 1.8 + Math.random() * 2.1,
        color: i % 3 === 0 ? '#FFFFFF' : burstColor,
      });
    }
  };

  const syncPool = () => {
    const want = targetCount();
    while (particles.length < want) particles.push(makeParticle(true));
    if (particles.length > want) particles.length = want;
  };

  return {
    id: id as FestivalId,

    start(container: HTMLElement, opts: FestivalEffectOptions) {
      intensity = Math.max(0.25, opts.intensity);
      theme = opts.theme;
      clock = 0;
      boost = 0;
      particles = [];
      sparks = [];
      nextBurstTimer = 0.5;
      layer = createManagedCanvasLayer(container, id, opts.theme, 1);
      syncPool();

      layer.startLoop((dt) => {
        if (!layer) return;
        const { ctx, width: w, height: h } = layer;
        clock += dt;
        if (boost > 0) boost = Math.max(0, boost - dt * 0.4);

        ctx.clearRect(0, 0, w, h);

        // Ambient glow
        const glow = getRadialGlowSprite(preset.glowRgba, 64);
        ctx.save();
        if (theme === 'night') ctx.globalCompositeOperation = 'lighter';
        ctx.globalAlpha = (theme === 'day' ? 0.14 : 0.26) * Math.max(0.55, intensity);
        ctx.drawImage(glow, w * 0.62, -h * 0.1, w * 0.48, h * 0.55);
        ctx.restore();

        // Optional Crescent Moon for Maha Shivaratri
        if (preset.showCrescent && preset.crescentColor) {
          const mx = w * 0.86;
          const my = h * 0.17;
          const mr = layer.isMobile ? 16 : 24;
          ctx.save();
          ctx.globalAlpha = (theme === 'day' ? 0.45 : 0.88) * Math.max(0.6, intensity);
          const moonGlow = getRadialGlowSprite(preset.glowRgba, 48);
          ctx.drawImage(moonGlow, mx - mr * 2.5, my - mr * 2.5, mr * 5, mr * 5);
          ctx.fillStyle = preset.crescentColor;
          ctx.beginPath();
          ctx.arc(mx, my, mr, 0, Math.PI * 2);
          ctx.fill();
          ctx.globalCompositeOperation = 'destination-out';
          ctx.beginPath();
          ctx.arc(mx + mr * 0.42, my - mr * 0.22, mr * 0.86, 0, Math.PI * 2);
          ctx.fill();
          ctx.restore();
        }

        // Fireworks for New Year & Dussehra
        if (preset.enableFireworks) {
          nextBurstTimer -= dt;
          if (nextBurstTimer <= 0) {
            spawnFireworkBurst();
            nextBurstTimer = layer.isMobile ? 1.8 + Math.random() * 1.4 : 1.1 + Math.random() * 1.1;
          }
          for (let i = sparks.length - 1; i >= 0; i--) {
            const s = sparks[i];
            s.life += dt;
            if (s.life >= s.maxLife) {
              sparks.splice(i, 1);
              continue;
            }
            s.vy += 85 * dt;
            s.vx *= Math.pow(0.28, dt);
            s.x += s.vx * dt;
            s.y += s.vy * dt;
            const t = s.life / s.maxLife;
            ctx.save();
            if (theme === 'night') ctx.globalCompositeOperation = 'lighter';
            ctx.globalAlpha = Math.max(0, 1 - t) * (theme === 'day' ? 0.72 : 0.95);
            ctx.fillStyle = s.color;
            ctx.beginPath();
            ctx.arc(s.x, s.y, s.size * (1 - 0.35 * t), 0, Math.PI * 2);
            ctx.fill();
            ctx.restore();
          }
        }

        const speedScale = 1 + boost * 0.8;
        for (let i = 0; i < particles.length; i++) {
          const p = particles[i];
          const sway = Math.sin(clock * 1.4 + p.phase) * 14;
          p.x += (p.vx + sway) * dt;
          p.y += p.vy * speedScale * dt;
          p.rot += p.vRot * dt;

          if (preset.direction === 'rise' && p.y < -24) {
            p.y = h + 18;
            p.x = Math.random() * w;
          } else if (preset.direction === 'fall' && p.y > h + 24) {
            p.y = -18;
            p.x = Math.random() * w;
          }
          if (p.x < -20) p.x = w + 16;
          else if (p.x > w + 20) p.x = -16;

          ctx.save();
          ctx.translate(p.x, p.y);
          ctx.rotate(p.rot);
          ctx.globalAlpha = p.alpha * (0.55 + 0.45 * Math.max(0.6, intensity));
          if (theme === 'night' && preset.shape !== 'confetti') {
            ctx.globalCompositeOperation = 'lighter';
          }
          ctx.fillStyle = p.color;

          if (preset.shape === 'confetti' || preset.shape === 'petal') {
            ctx.beginPath();
            ctx.ellipse(0, 0, p.size, p.size * 0.48, 0, 0, Math.PI * 2);
            ctx.fill();
          } else if (preset.shape === 'lamp') {
            const g = getRadialGlowSprite(preset.glowRgba, 24);
            ctx.drawImage(g, -p.size * 2.2, -p.size * 2.2, p.size * 4.4, p.size * 4.4);
            ctx.beginPath();
            ctx.arc(0, 0, p.size * 0.65, 0, Math.PI * 2);
            ctx.fill();
          } else {
            ctx.beginPath();
            ctx.arc(0, 0, p.size * 0.72, 0, Math.PI * 2);
            ctx.fill();
          }
          ctx.restore();
        }
      });
    },

    setIntensity(v: number) {
      intensity = Math.max(0.25, v);
      syncPool();
    },

    setTheme(next: 'night' | 'day') {
      theme = next;
      layer?.setTheme(next);
    },

    finale() {
      boost = 1;
      if (preset.enableFireworks) {
        spawnFireworkBurst();
        spawnFireworkBurst();
      }
    },

    stop() {
      if (layer) {
        void layer.fadeOutAndDestroy(450);
        layer = null;
      }
      particles = [];
      sparks = [];
    },
  };
}
