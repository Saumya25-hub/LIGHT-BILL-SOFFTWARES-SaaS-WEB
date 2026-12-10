import type { FestivalEffect, FestivalEffectOptions } from '../types';
import { createManagedCanvasLayer, getRadialGlowSprite, type ManagedLayerContext } from './baseCanvas';

interface Petal {
  x: number;
  y: number;
  vx: number;
  vy: number;
  rot: number;
  vRot: number;
  size: number;
  colorDay: string;
  colorNight: string;
  phase: number;
}

const GANESH_IMAGE_CANDIDATES = [
  '/festival/ganesh.webp',
  '/festival/ganesh.png',
  '/festival/ganesh.jpg',
  '/festival/ganesh.jpeg',
];

let warnedMissingGanesh = false;

export function createGaneshEffect(): FestivalEffect {
  let hostEl: HTMLElement | null = null;
  let layer: ManagedLayerContext | null = null;
  let frameWrap: HTMLDivElement | null = null;
  let archEl: HTMLDivElement | null = null;
  let intensity = 1;
  let theme: 'night' | 'day' = 'night';
  let isVisarjanOrFirst = false;
  let gulalPulseTimer = 0;
  let clock = 0;
  let stopped = false;
  let petals: Petal[] = [];

  const seedPetals = () => {
    if (!layer) return;
    const count = Math.round((layer.isMobile ? 22 : 44) * Math.max(0.4, intensity));
    const pairs = [
      { day: '#EA580C', night: '#FB923C' }, // Marigold orange
      { day: '#D97706', night: '#FACC15' }, // Turmeric gold
      { day: '#E11D48', night: '#FB7185' }, // Rose crimson
      { day: '#BE185D', night: '#F472B6' }, // Deep gulal rose
    ];
    petals = Array.from({ length: count }, () => {
      const pair = pairs[Math.floor(Math.random() * pairs.length)];
      return {
        x: Math.random() * layer!.width,
        y: Math.random() * layer!.height,
        vx: -6 + Math.random() * 14,
        vy: 20 + Math.random() * 24,
        rot: Math.random() * Math.PI * 2,
        vRot: (Math.random() - 0.5) * 1.4,
        size: 4.5 + Math.random() * 4.5,
        colorDay: pair.day,
        colorNight: pair.night,
        phase: Math.random() * Math.PI * 2,
      };
    });
  };

  const applyFrameTheme = () => {
    if (!frameWrap || !archEl) return;
    const alpha = Math.max(0.55, Math.min(1, 0.4 + intensity * 0.6));
    frameWrap.style.opacity = String(alpha);
    if (theme === 'day') {
      archEl.style.borderColor = 'rgba(217, 119, 6, 0.9)';
      archEl.style.background =
        'radial-gradient(circle at 50% 40%, rgba(254, 243, 199, 0.96), rgba(251, 191, 36, 0.42) 72%, rgba(120, 53, 15, 0.55))';
      archEl.style.boxShadow =
        '0 14px 30px rgba(15, 23, 42, 0.34), 0 0 22px rgba(245, 158, 11, 0.4), inset 0 0 18px rgba(255, 251, 235, 0.65)';
    } else {
      archEl.style.borderColor = 'rgba(251, 191, 36, 0.85)';
      archEl.style.background =
        'radial-gradient(circle at 50% 40%, rgba(120, 53, 15, 0.72), rgba(28, 18, 10, 0.94))';
      archEl.style.boxShadow =
        '0 0 34px rgba(251, 191, 36, 0.42), 0 16px 36px rgba(0, 0, 0, 0.72), inset 0 0 20px rgba(251, 191, 36, 0.22)';
    }
  };

  const mountGaneshFrame = () => {
    if (!hostEl) return;
    const wrap = document.createElement('div');
    wrap.className = 'sb-ganesh-frame-wrap';
    wrap.setAttribute('aria-hidden', 'true');
    // z-index 12: strictly above canvas layer (z-1) and sparks (z-10), below hero text/cards (z-20) and navbar (z-50)
    wrap.style.cssText =
      'position:absolute;top:86px;right:max(2.6%,14px);width:clamp(120px,14vw,220px);aspect-ratio:1/1.16;z-index:12;pointer-events:none;user-select:none;transition:opacity 0.6s ease;opacity:0;';

    const arch = document.createElement('div');
    arch.style.cssText =
      'position:relative;width:100%;height:100%;border-radius:50% 50% 16px 16px / 44% 44% 14px 14px;border:2px solid rgba(251,191,36,0.85);overflow:hidden;display:flex;align-items:center;justify-content:center;transition:box-shadow 0.4s ease,border-color 0.4s ease,background 0.4s ease;';

    wrap.appendChild(arch);
    hostEl.appendChild(wrap);
    frameWrap = wrap;
    archEl = arch;

    const tryLoadCandidate = (idx: number) => {
      if (stopped || !hostEl || !frameWrap || !archEl) return;

      if (idx >= GANESH_IMAGE_CANDIDATES.length) {
        if (!warnedMissingGanesh) {
          warnedMissingGanesh = true;
          console.warn(
            '[Festival:ganesh] No Ganesh photo found at /festival/ganesh.{webp,png,jpg,jpeg}. Place ganesh.webp in public/festival/.'
          );
        }
        if (import.meta.env.DEV) {
          archEl.style.borderStyle = 'dashed';
          const placeholder = document.createElement('div');
          placeholder.style.cssText =
            'padding:12px;text-align:center;font-family:"JetBrains Mono",monospace;font-size:11px;line-height:1.4;font-weight:700;color:#FDE68A;text-shadow:0 1px 4px rgba(0,0,0,0.85);';
          placeholder.textContent = 'Place ganesh.webp in public/festival/';
          archEl.appendChild(placeholder);
          applyFrameTheme();
        } else {
          // Avoid rendering empty box in production when photo file isn't provided yet
          frameWrap.style.opacity = '0';
        }
        return;
      }

      const src = GANESH_IMAGE_CANDIDATES[idx];
      const probe = new Image();
      probe.decoding = 'async';
      probe.onload = () => {
        if (stopped || !archEl || !frameWrap) return;
        const imgEl = document.createElement('img');
        imgEl.src = src;
        imgEl.alt = '';
        imgEl.draggable = false;
        imgEl.style.cssText =
          'width:100%;height:100%;object-fit:cover;object-position:center 18%;pointer-events:none;user-select:none;opacity:0;transition:opacity 0.6s ease;';
        archEl.appendChild(imgEl);
        applyFrameTheme();
        requestAnimationFrame(() => {
          if (!stopped) imgEl.style.opacity = '1';
        });
      };
      probe.onerror = () => {
        tryLoadCandidate(idx + 1);
      };
      probe.src = src;
    };

    tryLoadCandidate(0);
  };

  const getFrameGeometry = (w: number) => {
    if (frameWrap && frameWrap.offsetWidth > 0) {
      const cx = frameWrap.offsetLeft + frameWrap.offsetWidth * 0.5;
      const cy = frameWrap.offsetTop + frameWrap.offsetHeight * 0.5;
      return { cx, cy, badgeW: frameWrap.offsetWidth };
    }
    const badgeW = Math.min(220, Math.max(120, w * 0.14));
    const cx = w - Math.max(14, w * 0.026) - badgeW * 0.5;
    const cy = 86 + badgeW * 0.58;
    return { cx, cy, badgeW };
  };

  const drawMandalaRing = (ctx: CanvasRenderingContext2D, cx: number, cy: number, radius: number) => {
    ctx.save();
    ctx.translate(cx, cy);
    ctx.rotate(clock * 0.14);
    ctx.globalAlpha = (theme === 'day' ? 0.28 : 0.20) * Math.max(0.45, intensity);
    ctx.strokeStyle = theme === 'day' ? '#B45309' : '#FCD34D';
    ctx.lineWidth = theme === 'day' ? 1.5 : 1.25;

    ctx.beginPath();
    ctx.arc(0, 0, radius, 0, Math.PI * 2);
    ctx.stroke();

    ctx.beginPath();
    ctx.arc(0, 0, radius * 0.74, 0, Math.PI * 2);
    ctx.stroke();

    const petalsCount = 12;
    for (let i = 0; i < petalsCount; i++) {
      ctx.save();
      ctx.rotate((i / petalsCount) * Math.PI * 2);
      ctx.beginPath();
      ctx.moveTo(0, -radius * 0.74);
      ctx.quadraticCurveTo(radius * 0.14, -radius * 0.89, 0, -radius);
      ctx.quadraticCurveTo(-radius * 0.14, -radius * 0.89, 0, -radius * 0.74);
      ctx.stroke();
      ctx.restore();
    }
    ctx.restore();
  };

  const drawSmallDiya = (ctx: CanvasRenderingContext2D, dx: number, dy: number, phaseOffset: number) => {
    const flicker = 0.86 + 0.14 * Math.sin(clock * 9.5 + phaseOffset);
    const glow = getRadialGlowSprite('rgba(255, 175, 45,', 32);

    ctx.save();
    if (theme === 'night') {
      ctx.globalCompositeOperation = 'lighter';
      ctx.globalAlpha = 0.68 * intensity * flicker;
      ctx.drawImage(glow, dx - 24, dy - 28, 48, 48);
    } else {
      ctx.shadowColor = 'rgba(15, 23, 42, 0.35)';
      ctx.shadowBlur = 6;
      ctx.shadowOffsetY = 2;
    }

    ctx.globalCompositeOperation = 'source-over';
    ctx.globalAlpha = Math.max(0.65, intensity * 0.96);
    ctx.fillStyle = theme === 'day' ? '#7C2D12' : '#9A3412';
    ctx.beginPath();
    ctx.moveTo(dx - 11, dy);
    ctx.quadraticCurveTo(dx, dy + 10, dx + 11, dy);
    ctx.closePath();
    ctx.fill();

    ctx.fillStyle = theme === 'day' ? '#EA580C' : '#FDE047';
    ctx.beginPath();
    ctx.ellipse(dx, dy - 6.5 * flicker, 3.2, 7 * flicker, 0, 0, Math.PI * 2);
    ctx.fill();

    ctx.fillStyle = '#FEF9C3';
    ctx.beginPath();
    ctx.ellipse(dx, dy - 5 * flicker, 1.5, 3.8 * flicker, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();
  };

  return {
    id: 'ganesh',
    start(container: HTMLElement, opts: FestivalEffectOptions) {
      stopped = false;
      hostEl = container;
      intensity = Math.max(0.25, opts.intensity);
      theme = opts.theme ?? 'night';
      isVisarjanOrFirst = !!opts.isFirstOrLastDay;
      gulalPulseTimer = isVisarjanOrFirst ? 4 : 0;

      layer = createManagedCanvasLayer(container, 'ganesh', theme, 1);
      mountGaneshFrame();
      seedPetals();

      const goldAura = getRadialGlowSprite('rgba(251, 191, 36,', 96);
      const pinkGulal = getRadialGlowSprite('rgba(244, 114, 182,', 96);

      layer.startLoop((dt) => {
        if (!layer) return;
        clock += dt;
        if (gulalPulseTimer > 0) gulalPulseTimer = Math.max(0, gulalPulseTimer - dt);

        const { ctx, width, height, particleCap } = layer;
        ctx.clearRect(0, 0, width, height);

        const { cx, cy, badgeW } = getFrameGeometry(width);

        // Soft golden aura + rotating mandala ring
        ctx.save();
        if (theme === 'night') {
          ctx.globalCompositeOperation = 'lighter';
          ctx.globalAlpha = 0.45 * intensity;
          ctx.drawImage(goldAura, cx - badgeW * 0.98, cy - badgeW * 0.98, badgeW * 1.96, badgeW * 1.96);

          if (isVisarjanOrFirst || gulalPulseTimer > 0) {
            const pulse = 0.5 + 0.5 * Math.sin(clock * 2.2);
            ctx.globalAlpha = (0.15 + pulse * 0.16) * intensity;
            ctx.drawImage(pinkGulal, cx - badgeW * 1.08, cy - badgeW * 1.08, badgeW * 2.16, badgeW * 2.16);
          }
        } else {
          ctx.globalCompositeOperation = 'source-over';
          ctx.globalAlpha = 0.3 * intensity;
          ctx.drawImage(goldAura, cx - badgeW * 0.82, cy - badgeW * 0.82, badgeW * 1.64, badgeW * 1.64);
          if (isVisarjanOrFirst || gulalPulseTimer > 0) {
            const pulse = 0.5 + 0.5 * Math.sin(clock * 2.2);
            ctx.globalAlpha = (0.16 + pulse * 0.14) * intensity;
            ctx.drawImage(pinkGulal, cx - badgeW * 0.92, cy - badgeW * 0.92, badgeW * 1.84, badgeW * 1.84);
          }
        }
        ctx.restore();

        drawMandalaRing(ctx, cx, cy, badgeW * 0.72);
        drawSmallDiya(ctx, cx - badgeW * 0.52, cy + badgeW * 0.48, 0);
        drawSmallDiya(ctx, cx + badgeW * 0.52, cy + badgeW * 0.48, 2.3);

        // Slow-falling marigold & rose petals
        const limit = Math.min(petals.length, particleCap);
        for (let i = 0; i < limit; i++) {
          const p = petals[i];
          p.x += (p.vx + Math.sin(clock * 1.1 + p.phase) * 14) * dt;
          p.y += p.vy * dt;
          p.rot += p.vRot * dt;
          if (p.y > height + 16) {
            p.y = -12;
            p.x = Math.random() * width;
          }
          if (p.x < -16) p.x = width + 12;
          if (p.x > width + 16) p.x = -12;

          ctx.save();
          ctx.translate(p.x, p.y);
          ctx.rotate(p.rot);
          if (theme === 'day') {
            ctx.shadowColor = 'rgba(0,0,0,0.22)';
            ctx.shadowBlur = 4;
            ctx.globalAlpha = 0.86 * Math.max(0.5, intensity);
            ctx.fillStyle = p.colorDay;
          } else {
            ctx.globalAlpha = 0.74 * Math.max(0.45, intensity);
            ctx.fillStyle = p.colorNight;
          }
          ctx.beginPath();
          ctx.ellipse(0, 0, p.size, p.size * 0.58, 0, 0, Math.PI * 2);
          ctx.fill();
          ctx.restore();
        }
      });
    },
    setIntensity(v: number) {
      intensity = Math.max(0.25, v);
      applyFrameTheme();
      seedPetals();
    },
    setTheme(nextTheme: 'night' | 'day') {
      theme = nextTheme;
      layer?.setTheme(nextTheme);
      applyFrameTheme();
    },
    finale() {
      gulalPulseTimer = 4.5;
    },
    stop() {
      stopped = true;
      frameWrap?.remove();
      frameWrap = null;
      archEl = null;
      layer?.destroy();
      layer = null;
      hostEl = null;
      petals = [];
    },
  };
}
