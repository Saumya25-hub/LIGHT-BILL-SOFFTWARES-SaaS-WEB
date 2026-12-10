import type { FestivalEffect, FestivalEffectOptions } from '../types';
import { createManagedCanvasLayer, getRadialGlowSprite, type ManagedLayerContext } from './baseCanvas';

interface Kite {
  x: number;
  y: number;
  baseX: number;
  baseY: number;
  anchorX: number;
  size: number;
  color: string;
  tricolor: boolean;
  angle: number;
  phase: number;
  speed: number;
  cut: boolean;
  cutVy: number;
  cutVx: number;
  cutSpin: number;
  rising: boolean;
  targetY: number;
  tailAngles: number[];
}

interface TukkalLantern {
  x: number;
  y: number;
  vy: number;
  vx: number;
  scale: number;
  phase: number;
}

const KITE_COLORS = [
  '#EF4444', // Crimson red
  '#FACC15', // Marigold yellow
  '#38BDF8', // Sky blue
  '#22C55E', // Emerald
  '#FB923C', // Saffron orange
  '#F8FAFC', // Crisp paper white
];

export function createUttarayanEffect(): FestivalEffect {
  let layer: ManagedLayerContext | null = null;
  let hostEl: HTMLElement | null = null;
  let intensity = 1;
  let theme: 'night' | 'day' = 'night';
  let clock = 0;
  let nextCutIn = 12;
  let kites: Kite[] = [];
  let tukkals: TukkalLantern[] = [];
  let cutSparks: Array<{ x: number; y: number; vx: number; vy: number; life: number; maxLife: number }> = [];
  let toastEl: HTMLDivElement | null = null;
  let toastTimer: number | null = null;
  let onHostClick: ((e: PointerEvent) => void) | null = null;

  const targetKiteCount = () =>
    Math.max(3, Math.round((layer?.isMobile ? 8 : 14) * intensity));

  const spawnKite = (fromBottom = false, customX?: number): Kite => {
    const w = layer?.width || 1200;
    const h = layer?.height || 800;
    // Favor open sky zones above & around center
    const lane = Math.random();
    const x =
      customX ??
      (lane < 0.3 ? w * (0.06 + Math.random() * 0.24) : lane < 0.65 ? w * (0.34 + Math.random() * 0.26) : w * (0.72 + Math.random() * 0.22));
    const targetY = h * (0.10 + Math.random() * 0.38);
    const tricolor = Math.random() < 0.16;

    return {
      x,
      y: fromBottom ? h + 40 : targetY,
      baseX: x,
      baseY: targetY,
      anchorX: Math.max(20, Math.min(w - 20, x + (Math.random() - 0.5) * 260)),
      size: (layer?.isMobile ? 20 : 28) + Math.random() * 14,
      color: KITE_COLORS[Math.floor(Math.random() * KITE_COLORS.length)],
      tricolor,
      angle: (Math.random() - 0.5) * 0.35,
      phase: Math.random() * Math.PI * 2,
      speed: 0.7 + Math.random() * 0.7,
      cut: false,
      cutVy: 0,
      cutVx: 0,
      cutSpin: 0,
      rising: fromBottom,
      targetY,
      tailAngles: [0, 0, 0, 0],
    };
  };

  const spawnTukkal = (fromBottom = false): TukkalLantern => {
    const w = layer?.width || 1200;
    const h = layer?.height || 800;
    return {
      x: w * (0.08 + Math.random() * 0.84),
      y: fromBottom ? h + 20 : h * (0.15 + Math.random() * 0.65),
      vy: -(16 + Math.random() * 14),
      vx: (Math.random() - 0.5) * 8,
      scale: 0.65 + Math.random() * 0.55,
      phase: Math.random() * Math.PI * 2,
    };
  };

  const syncCounts = () => {
    if (!layer) return;
    const desired = targetKiteCount();
    while (kites.length < desired) kites.push(spawnKite(false));
    if (kites.length > desired) kites.length = desired;

    const lanternCount = Math.max(2, Math.round((layer.isMobile ? 3 : 7) * intensity));
    while (tukkals.length < lanternCount) tukkals.push(spawnTukkal(false));
    if (tukkals.length > lanternCount) tukkals.length = lanternCount;
  };

  const showKaiPoCheToast = () => {
    if (!hostEl || toastEl) return;
    toastEl = document.createElement('div');
    toastEl.textContent = 'Kai Po Che!';
    toastEl.style.cssText =
      'position:absolute;top:88px;left:50%;transform:translateX(-50%);z-index:30;padding:8px 18px;border-radius:999px;background:rgba(11,13,19,0.88);border:1px solid rgba(251,191,36,0.65);color:#FDE68A;font-family:"Space Grotesk",sans-serif;font-weight:800;font-size:13px;letter-spacing:0.12em;text-transform:uppercase;box-shadow:0 8px 25px rgba(0,0,0,0.55);pointer-events:none;transition:opacity 0.5s ease;';
    hostEl.appendChild(toastEl);
    toastTimer = window.setTimeout(() => {
      if (!toastEl) return;
      toastEl.style.opacity = '0';
      window.setTimeout(() => {
        toastEl?.remove();
        toastEl = null;
      }, 500);
    }, 3800);
  };

  const drawKite = (ctx: CanvasRenderingContext2D, k: Kite) => {
    const s = k.size;
    ctx.save();
    ctx.translate(k.x, k.y);
    ctx.rotate(k.angle);

    // Subtle rim glow so paper kites stay crisp over night photo
    ctx.shadowColor = k.tricolor ? '#FF9933' : k.color;
    ctx.shadowBlur = theme === 'day' ? 4 : 12;

    // Diamond kite body
    ctx.beginPath();
    ctx.moveTo(0, -s);
    ctx.lineTo(s * 0.88, -s * 0.08);
    ctx.lineTo(0, s * 0.96);
    ctx.lineTo(-s * 0.88, -s * 0.08);
    ctx.closePath();

    if (k.tricolor) {
      ctx.save();
      ctx.clip();
      ctx.fillStyle = 'rgba(255, 153, 51, 0.88)';
      ctx.fillRect(-s, -s, s * 2, s * 0.65);
      ctx.fillStyle = 'rgba(255, 255, 255, 0.90)';
      ctx.fillRect(-s, -s * 0.35, s * 2, s * 0.65);
      ctx.fillStyle = 'rgba(19, 136, 8, 0.88)';
      ctx.fillRect(-s, s * 0.3, s * 2, s * 0.8);
      ctx.restore();
    } else {
      ctx.fillStyle = k.color;
      ctx.globalAlpha = 0.84;
      ctx.fill();
    }

    ctx.shadowBlur = 0;
    ctx.globalAlpha = 0.95;
    ctx.strokeStyle = 'rgba(255,255,255,0.65)';
    ctx.lineWidth = 1.1;
    ctx.stroke();

    // Thin bamboo wooden spine + curved bow
    ctx.strokeStyle = '#78350F';
    ctx.lineWidth = 1.4;
    ctx.beginPath();
    ctx.moveTo(0, -s);
    ctx.lineTo(0, s * 0.96);
    ctx.stroke();

    ctx.beginPath();
    ctx.moveTo(-s * 0.86, -s * 0.08);
    ctx.quadraticCurveTo(0, -s * 0.42, s * 0.86, -s * 0.08);
    ctx.stroke();

    // Fluttering cloth-bit tail
    ctx.beginPath();
    ctx.moveTo(0, s * 0.96);
    let tx = 0;
    let ty = s * 0.96;
    for (let i = 0; i < k.tailAngles.length; i++) {
      tx += Math.sin(k.tailAngles[i]) * 8;
      ty += 9;
      ctx.lineTo(tx, ty);
    }
    ctx.strokeStyle = k.tricolor ? '#FF9933' : k.color;
    ctx.lineWidth = 2.2;
    ctx.stroke();

    ctx.restore();
  };

  return {
    id: 'uttarayan',
    start(container: HTMLElement, opts: FestivalEffectOptions) {
      hostEl = container;
      intensity = Math.max(0.25, opts.intensity);
      theme = opts.theme ?? 'night';
      layer = createManagedCanvasLayer(container, 'uttarayan', theme, 1);
      kites = [];
      tukkals = [];
      cutSparks = [];
      syncCounts();

      if (opts.isPeak) {
        showKaiPoCheToast();
      }

      onHostClick = (e: PointerEvent) => {
        const target = e.target as HTMLElement | null;
        if (!target || target.closest('a,button,input,textarea,select,label,[data-no-fw]')) return;
        const r = container.getBoundingClientRect();
        const clickX = e.clientX - r.left;
        if (kites.length < (layer?.isMobile ? 12 : 20)) {
          kites.push(spawnKite(true, clickX));
        }
      };
      container.addEventListener('pointerdown', onHostClick);

      const tukkalGlow = getRadialGlowSprite('rgba(255, 168, 45,', 28);

      layer.startLoop((dt) => {
        if (!layer) return;
        clock += dt;
        const { ctx, width, height } = layer;
        ctx.clearRect(0, 0, width, height);

        // Rising glowing tukkals (paper sky lanterns)
        ctx.save();
        ctx.globalCompositeOperation = theme === 'day' ? 'source-over' : 'lighter';
        for (const t of tukkals) {
          t.y += t.vy * dt;
          t.x += (t.vx + Math.sin(clock * 0.7 + t.phase) * 7) * dt;
          if (t.y < -30) {
            Object.assign(t, spawnTukkal(true));
          }
          const glowR = 20 * t.scale;
          ctx.globalAlpha = theme === 'day' ? 0.35 : 0.72;
          ctx.drawImage(tukkalGlow, t.x - glowR, t.y - glowR, glowR * 2, glowR * 2);

          ctx.fillStyle = 'rgba(253, 186, 116, 0.85)';
          ctx.beginPath();
          ctx.roundRect(t.x - 5 * t.scale, t.y - 7 * t.scale, 10 * t.scale, 13 * t.scale, 2);
          ctx.fill();
        }
        ctx.restore();

        // Trigger periodic kite cut drama every 10-20s
        nextCutIn -= dt;
        if (nextCutIn <= 0 && kites.length >= 2) {
          nextCutIn = 10 + Math.random() * 10;
          const uncut = kites.filter((k) => !k.cut && !k.rising);
          if (uncut.length > 0) {
            const victim = uncut[Math.floor(Math.random() * uncut.length)];
            victim.cut = true;
            victim.cutVx = (Math.random() - 0.5) * 45 + 22;
            victim.cutVy = 28 + Math.random() * 25;
            victim.cutSpin = (Math.random() < 0.5 ? -1 : 1) * (1.8 + Math.random() * 1.4);
            for (let i = 0; i < 14; i++) {
              const ang = Math.random() * Math.PI * 2;
              const spd = 40 + Math.random() * 80;
              cutSparks.push({
                x: victim.x,
                y: victim.y,
                vx: Math.cos(ang) * spd,
                vy: Math.sin(ang) * spd,
                life: 0,
                maxLife: 0.45,
              });
            }
          }
        }

        // Update & draw kites + curved sagging manjha strings
        for (let i = kites.length - 1; i >= 0; i--) {
          const k = kites[i];
          if (k.cut) {
            k.x += k.cutVx * dt;
            k.y += k.cutVy * dt;
            k.cutVy += 32 * dt;
            k.angle += k.cutSpin * dt;
            for (let t = 0; t < k.tailAngles.length; t++) {
              k.tailAngles[t] = Math.sin(clock * 8 + k.phase + t) * 0.7;
            }
            if (k.y > height + 80) {
              kites[i] = spawnKite(true);
            }
          } else {
            if (k.rising) {
              k.y += (k.targetY - k.y) * Math.min(1, dt * 1.8);
              if (Math.abs(k.y - k.targetY) < 4) k.rising = false;
            }
            const swayX = Math.sin(clock * k.speed + k.phase) * 24 + Math.cos(clock * 0.43 + k.phase) * 14;
            const swayY = Math.cos(clock * k.speed * 1.2 + k.phase) * 11;
            k.x = k.baseX + swayX;
            if (!k.rising) k.y = k.baseY + swayY;
            k.angle = Math.sin(clock * k.speed * 1.1 + k.phase) * 0.24;

            for (let t = 0; t < k.tailAngles.length; t++) {
              k.tailAngles[t] = Math.sin(clock * 5.2 + k.phase - t * 0.65) * 0.45;
            }

            // Curved sagging manjha line to anchor below screen
            ctx.save();
            ctx.strokeStyle = theme === 'day' ? 'rgba(255,255,255,0.45)' : 'rgba(226,232,240,0.30)';
            ctx.lineWidth = 0.85;
            ctx.beginPath();
            ctx.moveTo(k.x, k.y);
            const ctrlX = (k.x + k.anchorX) * 0.5 + 32;
            const ctrlY = (k.y + height) * 0.55 + 45;
            ctx.quadraticCurveTo(ctrlX, ctrlY, k.anchorX, height + 10);
            ctx.stroke();
            ctx.restore();
          }

          drawKite(ctx, k);
        }

        // Cut glint sparks
        for (let i = cutSparks.length - 1; i >= 0; i--) {
          const sp = cutSparks[i];
          sp.life += dt;
          sp.x += sp.vx * dt;
          sp.y += sp.vy * dt;
          if (sp.life >= sp.maxLife) {
            cutSparks.splice(i, 1);
            continue;
          }
          ctx.fillStyle = `rgba(254, 240, 138, ${1 - sp.life / sp.maxLife})`;
          ctx.beginPath();
          ctx.arc(sp.x, sp.y, 1.8, 0, Math.PI * 2);
          ctx.fill();
        }
      });
    },
    setIntensity(v: number) {
      intensity = Math.max(0.25, v);
      syncCounts();
    },
    setTheme(nextTheme: 'night' | 'day') {
      theme = nextTheme;
      layer?.setTheme(nextTheme);
    },
    finale() {
      showKaiPoCheToast();
      if (!layer) return;
      for (let i = 0; i < 4; i++) {
        kites.push(spawnKite(true));
        tukkals.push(spawnTukkal(true));
      }
    },
    stop() {
      if (hostEl && onHostClick) {
        hostEl.removeEventListener('pointerdown', onHostClick);
      }
      if (toastTimer !== null) clearTimeout(toastTimer);
      toastEl?.remove();
      toastEl = null;
      layer?.destroy();
      layer = null;
      hostEl = null;
      kites = [];
      tukkals = [];
      cutSparks = [];
    },
  };
}
