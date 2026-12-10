import type { FestivalEffect, FestivalEffectOptions } from '../types';
import { createManagedCanvasLayer, getRadialGlowSprite, type ManagedLayerContext } from './baseCanvas';

interface HangingMatki {
  index: number;
  anchorXFrac: number;
  ropeLen: number;
  targetRopeLen: number;
  angle: number;
  angVel: number;
  cracking: number;
  broken: boolean;
  respawnTimer: number;
  x: number;
  y: number;
}

interface BreakBit {
  x: number;
  y: number;
  vx: number;
  vy: number;
  rot: number;
  vRot: number;
  size: number;
  dripStretch: number;
  kind: 'shard' | 'makhan' | 'petal' | 'water';
  color: string;
  life: number;
  maxLife: number;
}

interface FluteRipple {
  x: number;
  y: number;
  r: number;
  maxR: number;
  life: number;
  maxLife: number;
}

interface FluteNoteParticle {
  x: number;
  y: number;
  vy: number;
  vx: number;
  phase: number;
  glyph: '♪' | '♫';
  alpha: number;
}

export function createJanmashtamiEffect(): FestivalEffect {
  let layer: ManagedLayerContext | null = null;
  let hostEl: HTMLElement | null = null;
  let intensity = 1;
  let isPeak = false;
  let theme: 'night' | 'day' = 'night';
  let clock = 0;
  let nextBreakIn = 11.5;
  let nextRippleIn = 1.6;
  let sequentialIdx = 0;

  let matkis: HangingMatki[] = [];
  let bits: BreakBit[] = [];
  let fluteRipples: FluteRipple[] = [];
  let fluteNotes: FluteNoteParticle[] = [];

  let draggingIdx: number | null = null;
  let dragStartPos: { x: number; y: number } | null = null;
  let didDragMove = false;
  let lastPointer: { x: number; y: number; time: number } | null = null;
  let toastEl: HTMLDivElement | null = null;
  let toastFadeTimer: number | null = null;
  let toastRemoveTimer: number | null = null;

  let onPointerDown: ((e: PointerEvent) => void) | null = null;
  let onPointerMove: ((e: PointerEvent) => void) | null = null;
  let onPointerUp: ((e: PointerEvent) => void) | null = null;

  const showGovindaToast = () => {
    if (!hostEl) return;
    if (toastFadeTimer !== null) clearTimeout(toastFadeTimer);
    if (toastRemoveTimer !== null) clearTimeout(toastRemoveTimer);
    toastEl?.remove();

    const el = document.createElement('div');
    el.textContent = 'Govinda!';
    el.style.cssText =
      'position:absolute;top:88px;left:50%;transform:translateX(-50%);z-index:30;padding:8px 20px;border-radius:999px;background:rgba(11,13,19,0.9);border:1px solid rgba(251,191,36,0.75);color:#FDE68A;font-family:"Space Grotesk",sans-serif;font-weight:800;font-size:13px;letter-spacing:0.14em;text-transform:uppercase;box-shadow:0 10px 28px rgba(0,0,0,0.45);pointer-events:none;transition:opacity 0.5s ease;opacity:1;';
    hostEl.appendChild(el);
    toastEl = el;

    toastFadeTimer = window.setTimeout(() => {
      if (toastEl === el) el.style.opacity = '0';
      toastRemoveTimer = window.setTimeout(() => {
        if (toastEl === el) {
          el.remove();
          toastEl = null;
        }
      }, 500);
    }, 2600);
  };

  const initMatkis = () => {
    const h = layer?.height || 800;
    const w = layer?.width || 1200;
    // Always 3 matkis suspended at different heights in the upper sky
    const anchors = [0.18, 0.52, 0.85];
    const heightFactors = [0.135, 0.215, 0.165];
    matkis = anchors.map((fx, idx) => {
      const len = Math.min(210, Math.max(96, h * heightFactors[idx]));
      return {
        index: idx,
        anchorXFrac: fx,
        ropeLen: len,
        targetRopeLen: len,
        angle: (idx % 2 === 0 ? 1 : -1) * 0.08,
        angVel: (idx % 2 === 0 ? 0.14 : -0.16),
        cracking: 0,
        broken: false,
        respawnTimer: 0,
        x: w * fx,
        y: len,
      };
    });

    const noteCount = Math.round((layer?.isMobile ? 12 : 24) * Math.max(0.45, intensity));
    fluteNotes = Array.from({ length: noteCount }, (_, i) => ({
      x: Math.random() * w,
      y: Math.random() * h,
      vy: -(14 + Math.random() * 18),
      vx: (Math.random() - 0.5) * 14,
      phase: Math.random() * Math.PI * 2,
      glyph: i % 2 === 0 ? '♪' : '♫',
      alpha: 0.45 + Math.random() * 0.4,
    }));
  };

  const shatterMatkiNow = (m: HangingMatki) => {
    if (m.broken) return;
    m.cracking = 0;
    m.broken = true;
    m.respawnTimer = 2.8;
    showGovindaToast();

    const cx = m.x;
    const cy = m.y + 20;
    const total = Math.round((layer?.isMobile ? 42 : 76) * Math.max(0.55, intensity));

    for (let i = 0; i < total; i++) {
      const ang = Math.random() * Math.PI * 2;
      const spd = 70 + Math.random() * 230;
      const bucket = i % 10;
      // Mix shards, white dripping makhan blobs, marigold petals, and abundant water shower
      const kind: BreakBit['kind'] =
        bucket <= 2 ? 'shard' : bucket <= 4 ? 'makhan' : bucket <= 6 ? 'petal' : 'water';

      bits.push({
        x: cx + (Math.random() - 0.5) * 16,
        y: cy + (Math.random() - 0.5) * 12,
        vx: Math.cos(ang) * spd * (kind === 'water' ? 1.25 : 0.9),
        vy: Math.sin(ang) * spd - (kind === 'water' ? 95 : 55),
        rot: Math.random() * Math.PI * 2,
        vRot: (Math.random() - 0.5) * 8,
        size:
          kind === 'shard'
            ? 5 + Math.random() * 5
            : kind === 'makhan'
            ? 5 + Math.random() * 4.5
            : kind === 'petal'
            ? 3.8 + Math.random() * 3.5
            : 2.2 + Math.random() * 2.5,
        dripStretch: kind === 'makhan' ? 1 : 0,
        kind,
        color:
          kind === 'shard'
            ? '#B45309'
            : kind === 'makhan'
            ? '#FFFDF5'
            : kind === 'petal'
            ? Math.random() < 0.5 ? '#F97316' : '#FACC15'
            : theme === 'day' ? '#0284C7' : '#7DD3FC',
        life: 0,
        maxLife: kind === 'water' ? 1.3 + Math.random() * 0.7 : 1.7 + Math.random() * 0.9,
      });
    }
  };

  const triggerMatkiBreak = (m: HangingMatki) => {
    if (m.broken || m.cracking > 0) return;
    // Brief visible crack lines before shattering
    m.cracking = 0.18;
  };

  const drawPeacockFeatherShimmer = (ctx: CanvasRenderingContext2D, w: number) => {
    const px = w * 0.92;
    const py = 96;
    const shimmer = 0.76 + 0.24 * Math.sin(clock * 2.6);
    ctx.save();
    ctx.translate(px, py);
    ctx.rotate(-0.35 + Math.sin(clock * 0.95) * 0.05);

    if (theme === 'night') {
      ctx.globalCompositeOperation = 'lighter';
      ctx.globalAlpha = 0.62 * intensity * shimmer;
      const glow = getRadialGlowSprite('rgba(56, 189, 248,', 34);
      ctx.drawImage(glow, -28, -36, 56, 56);
    } else {
      ctx.globalCompositeOperation = 'source-over';
      ctx.globalAlpha = 0.92 * Math.max(0.55, intensity);
      ctx.shadowColor = 'rgba(15, 23, 42, 0.32)';
      ctx.shadowBlur = 7;
    }

    ctx.strokeStyle = theme === 'day' ? '#047857' : '#6EE7B7';
    ctx.lineWidth = 1.8;
    ctx.beginPath();
    ctx.moveTo(0, 34);
    ctx.quadraticCurveTo(-8, 6, 4, -22);
    ctx.stroke();

    ctx.fillStyle = theme === 'day' ? '#0F766E' : '#0D9488';
    ctx.beginPath();
    ctx.ellipse(2, -12, 11.5, 16.5, 0.2, 0, Math.PI * 2);
    ctx.fill();

    ctx.fillStyle = theme === 'day' ? '#1E40AF' : '#2563EB';
    ctx.beginPath();
    ctx.ellipse(2, -12, 6.2, 9.2, 0.2, 0, Math.PI * 2);
    ctx.fill();

    ctx.fillStyle = '#1E1B4B';
    ctx.beginPath();
    ctx.ellipse(2, -11, 3.3, 4.7, 0.2, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();
  };

  const drawHangingPot = (ctx: CanvasRenderingContext2D, m: HangingMatki, w: number) => {
    const ax = w * m.anchorXFrac;
    const potX = ax + Math.sin(m.angle) * m.ropeLen;
    const potY = Math.cos(m.angle) * m.ropeLen;
    m.x = potX;
    m.y = potY;

    if (m.broken) return;

    ctx.save();
    // Braided rope from anchor to matki neck
    ctx.strokeStyle = theme === 'day' ? 'rgba(120, 53, 15, 0.85)' : 'rgba(217, 168, 108, 0.78)';
    ctx.lineWidth = 2.4;
    if (theme === 'day') {
      ctx.shadowColor = 'rgba(0,0,0,0.24)';
      ctx.shadowBlur = 4;
    }
    ctx.beginPath();
    ctx.moveTo(ax, 0);
    ctx.lineTo(potX, potY);
    ctx.stroke();

    ctx.translate(potX, potY);
    ctx.rotate(-m.angle * 0.45);

    if (theme === 'night') {
      const aura = getRadialGlowSprite('rgba(129, 140, 248,', 48);
      ctx.globalCompositeOperation = 'lighter';
      ctx.globalAlpha = 0.44 * intensity;
      ctx.drawImage(aura, -44, -24, 88, 88);
    } else {
      ctx.shadowColor = 'rgba(15, 23, 42, 0.36)';
      ctx.shadowBlur = 10;
      ctx.shadowOffsetY = 4;
    }

    ctx.globalCompositeOperation = 'source-over';
    ctx.globalAlpha = theme === 'day' ? Math.max(0.78, intensity) : Math.max(0.6, intensity * 0.95);

    // Terracotta handi pot with gradient shading
    const r = 21;
    const cy = 22;
    const potGrad = ctx.createRadialGradient(-6, cy - 6, 3, 0, cy, r + 4);
    potGrad.addColorStop(0, '#EA580C');
    potGrad.addColorStop(0.55, '#9A3412');
    potGrad.addColorStop(1, '#431407');

    ctx.fillStyle = potGrad;
    ctx.beginPath();
    ctx.ellipse(0, cy, r, r * 0.86, 0, 0, Math.PI * 2);
    ctx.fill();

    ctx.shadowBlur = 0;
    ctx.shadowOffsetY = 0;

    // Decorative painted cream band pattern
    ctx.strokeStyle = '#FEF3C7';
    ctx.lineWidth = 1.7;
    ctx.beginPath();
    ctx.moveTo(-r + 2, cy - 2);
    for (let zx = -r + 5; zx <= r - 2; zx += 6) {
      ctx.lineTo(zx, cy + (Math.abs(zx) % 12 === 0 ? -3.2 : 3.2));
    }
    ctx.stroke();

    // Overflowing white makhan rim
    ctx.fillStyle = '#FFFDF5';
    ctx.beginPath();
    ctx.ellipse(0, cy - r * 0.78, 12.5, 4.6, 0, 0, Math.PI * 2);
    ctx.fill();

    // Marigold garland circling neck
    for (let g = -11; g <= 11; g += 5.5) {
      ctx.fillStyle = Math.abs(g) % 11 === 0 ? '#F97316' : '#FACC15';
      ctx.beginPath();
      ctx.arc(g, cy - r * 0.62, 3.3, 0, Math.PI * 2);
      ctx.fill();
    }

    // Brief spiderweb crack flash right before shattering
    if (m.cracking > 0) {
      ctx.strokeStyle = '#FEF9C3';
      ctx.lineWidth = 1.8;
      ctx.beginPath();
      ctx.moveTo(-8, cy - 10);
      ctx.lineTo(0, cy);
      ctx.lineTo(9, cy + 8);
      ctx.moveTo(0, cy);
      ctx.lineTo(-10, cy + 9);
      ctx.stroke();
    }

    ctx.restore();
  };

  return {
    id: 'janmashtami',
    start(container: HTMLElement, opts: FestivalEffectOptions) {
      hostEl = container;
      intensity = Math.max(0.25, opts.intensity);
      isPeak = !!opts.isPeak;
      theme = opts.theme ?? 'night';
      layer = createManagedCanvasLayer(container, 'janmashtami', theme, 1);

      clock = 0;
      nextBreakIn = 10 + Math.random() * 4;
      nextRippleIn = 1.4;
      sequentialIdx = 0;
      bits = [];
      fluteRipples = [];
      initMatkis();

      onPointerDown = (e: PointerEvent) => {
        const target = e.target as HTMLElement | null;
        if (!target || target.closest('a,button,input,textarea,select,label,[data-no-fw]') || !layer) return;
        const rect = container.getBoundingClientRect();
        const cx = e.clientX - rect.left;
        const cy = e.clientY - rect.top;

        for (let i = 0; i < matkis.length; i++) {
          const m = matkis[i];
          if (m.broken) continue;
          if (Math.hypot(cx - m.x, cy - (m.y + 20)) < 58) {
            draggingIdx = i;
            dragStartPos = { x: cx, y: cy };
            didDragMove = false;
            return;
          }
        }
      };

      onPointerMove = (e: PointerEvent) => {
        if (!layer) return;
        const rect = container.getBoundingClientRect();
        const cx = e.clientX - rect.left;
        const cy = e.clientY - rect.top;
        const now = performance.now();

        if (draggingIdx !== null && matkis[draggingIdx] && !matkis[draggingIdx].broken) {
          const m = matkis[draggingIdx];
          if (dragStartPos && Math.hypot(cx - dragStartPos.x, cy - dragStartPos.y) > 10) {
            didDragMove = true;
          }
          const ax = layer.width * m.anchorXFrac;
          const targetAng = Math.max(-0.85, Math.min(0.85, Math.atan2(cx - ax, Math.max(40, cy))));
          m.angVel = (targetAng - m.angle) * 14;
          m.angle = targetAng;
          lastPointer = { x: cx, y: cy, time: now };
          return;
        }

        // Hover nudge reacts smoothly based on pointer movement speed
        if (lastPointer && now - lastPointer.time < 90) {
          const dtMove = Math.max(0.008, (now - lastPointer.time) / 1000);
          const vx = (cx - lastPointer.x) / dtMove;
          for (const m of matkis) {
            if (m.broken) continue;
            if (Math.hypot(cx - m.x, cy - (m.y + 20)) < 76) {
              m.angVel += Math.max(-2.5, Math.min(2.5, vx * 0.004));
            }
          }
        }
        lastPointer = { x: cx, y: cy, time: now };
      };

      onPointerUp = () => {
        if (draggingIdx !== null) {
          const m = matkis[draggingIdx];
          if (m && !m.broken && !didDragMove) {
            triggerMatkiBreak(m);
          }
          draggingIdx = null;
          dragStartPos = null;
          didDragMove = false;
        }
      };

      container.addEventListener('pointerdown', onPointerDown);
      container.addEventListener('pointermove', onPointerMove, { passive: true });
      window.addEventListener('pointerup', onPointerUp);

      layer.startLoop((dt) => {
        if (!layer) return;
        clock += dt;
        const { ctx, width, height } = layer;
        ctx.clearRect(0, 0, width, height);

        // Time-varying ambient breeze pushes matkis
        const wind = Math.sin(clock * 0.65) * 0.22 + Math.cos(clock * 1.45) * 0.12;

        drawPeacockFeatherShimmer(ctx, width);

        // Gentle flute sound-wave ripples originating near feather / top sky
        nextRippleIn -= dt;
        if (nextRippleIn <= 0 && fluteRipples.length < 10) {
          nextRippleIn = 1.9 + Math.random() * 1.2;
          fluteRipples.push({
            x: width * 0.91,
            y: 96,
            r: 8,
            maxR: layer.isMobile ? 95 : 140,
            life: 0,
            maxLife: 2.4,
          });
        }

        ctx.save();
        ctx.globalCompositeOperation = theme === 'day' ? 'source-over' : 'lighter';
        for (let i = fluteRipples.length - 1; i >= 0; i--) {
          const rp = fluteRipples[i];
          rp.life += dt;
          if (rp.life >= rp.maxLife) {
            fluteRipples.splice(i, 1);
            continue;
          }
          const p = rp.life / rp.maxLife;
          rp.r = 8 + p * rp.maxR;
          ctx.globalAlpha = (1 - p) * (theme === 'day' ? 0.42 : 0.5) * intensity;
          ctx.strokeStyle = theme === 'day' ? '#4338CA' : '#A78BFA';
          ctx.lineWidth = theme === 'day' ? 1.8 : 1.4;
          ctx.beginPath();
          ctx.arc(rp.x, rp.y, rp.r, 0, Math.PI * 2);
          ctx.stroke();
        }
        ctx.restore();

        // Auto-break every 10-14s (3 matkis break sequentially in turn on peak days)
        nextBreakIn -= dt;
        if (nextBreakIn <= 0) {
          nextBreakIn = 10 + Math.random() * 4;
          if (isPeak) {
            for (let step = 0; step < matkis.length; step++) {
              const candidate = matkis[(sequentialIdx + step) % matkis.length];
              if (!candidate.broken && candidate.cracking <= 0) {
                sequentialIdx = (candidate.index + 1) % matkis.length;
                triggerMatkiBreak(candidate);
                break;
              }
            }
          } else {
            const intact = matkis.filter((m) => !m.broken && m.cracking <= 0);
            if (intact.length > 0) {
              triggerMatkiBreak(intact[Math.floor(Math.random() * intact.length)]);
            }
          }
        }

        // Update pendulum & render matkis
        for (let i = 0; i < matkis.length; i++) {
          const m = matkis[i];
          if (m.cracking > 0) {
            m.cracking -= dt;
            if (m.cracking <= 0) {
              shatterMatkiNow(m);
            }
          }

          if (m.broken) {
            m.respawnTimer -= dt;
            if (m.respawnTimer <= 0) {
              m.broken = false;
              m.ropeLen = 10;
              m.angle = (Math.random() - 0.5) * 0.14;
              m.angVel = 0;
            }
            continue;
          }

          if (m.ropeLen < m.targetRopeLen) {
            m.ropeLen = Math.min(m.targetRopeLen, m.ropeLen + 85 * dt);
          }

          if (draggingIdx !== i) {
            const angAcc = -(3.4 / Math.max(80, m.ropeLen)) * Math.sin(m.angle) * 28;
            m.angVel = (m.angVel + (angAcc + wind * (1 + i * 0.12)) * dt) * Math.pow(0.994, dt * 60);
            m.angle = Math.max(-0.95, Math.min(0.95, m.angle + m.angVel * dt));
          }

          drawHangingPot(ctx, m, width);
        }

        // Broken terracotta shards, dripping makhan blobs, marigold petals & water shower
        for (let i = bits.length - 1; i >= 0; i--) {
          const b = bits[i];
          b.life += dt;
          if (b.life >= b.maxLife) {
            bits.splice(i, 1);
            continue;
          }
          const grav = b.kind === 'water' ? 420 : b.kind === 'makhan' ? 235 : 295;
          b.vy += grav * dt;
          b.x += b.vx * dt;
          b.y += b.vy * dt;
          b.rot += b.vRot * dt;
          if (b.kind === 'makhan') {
            b.dripStretch = Math.min(2.6, b.dripStretch + dt * 1.4);
          }

          ctx.save();
          ctx.globalAlpha = Math.max(0, 1 - b.life / b.maxLife);
          ctx.translate(b.x, b.y);
          if (theme === 'day' && b.kind !== 'water') {
            ctx.shadowColor = 'rgba(0,0,0,0.22)';
            ctx.shadowBlur = 4;
          }
          ctx.fillStyle = b.color;

          if (b.kind === 'shard') {
            ctx.rotate(b.rot);
            ctx.beginPath();
            ctx.moveTo(-b.size, -b.size * 0.5);
            ctx.lineTo(b.size, 0);
            ctx.lineTo(-b.size * 0.3, b.size);
            ctx.closePath();
            ctx.fill();
          } else if (b.kind === 'makhan') {
            // White makhan blob with vertical drip tail
            ctx.beginPath();
            ctx.ellipse(0, 0, b.size * 0.65, b.size * 0.6 * b.dripStretch, 0, 0, Math.PI * 2);
            ctx.fill();
          } else if (b.kind === 'petal') {
            ctx.rotate(b.rot);
            ctx.beginPath();
            ctx.ellipse(0, 0, b.size, b.size * 0.55, 0, 0, Math.PI * 2);
            ctx.fill();
          } else {
            // Water shower droplet streak
            ctx.beginPath();
            ctx.ellipse(0, 0, b.size * 0.55, b.size * 1.3, Math.atan2(b.vy, b.vx) - Math.PI / 2, 0, Math.PI * 2);
            ctx.fill();
          }
          ctx.restore();
        }

        // Drifting flute music notes (day & night distinct contrast)
        ctx.save();
        ctx.globalCompositeOperation = theme === 'day' ? 'source-over' : 'lighter';
        ctx.font = 'bold 14px "Space Grotesk", sans-serif';
        ctx.textAlign = 'center';
        for (const f of fluteNotes) {
          f.x += (f.vx + Math.sin(clock * 1.4 + f.phase) * 10) * dt;
          f.y += f.vy * dt;
          if (f.y < -14) {
            f.y = height - 42;
            f.x = Math.random() * width;
          }
          ctx.globalAlpha = f.alpha * intensity * (0.55 + 0.45 * Math.sin(clock * 2.8 + f.phase));
          if (theme === 'day') {
            ctx.shadowColor = 'rgba(255,255,255,0.45)';
            ctx.shadowBlur = 4;
            ctx.fillStyle = '#4338CA';
          } else {
            ctx.fillStyle = '#C4B5FD';
          }
          ctx.fillText(f.glyph, f.x, f.y);
        }
        ctx.restore();
      });
    },
    setIntensity(v: number) {
      intensity = Math.max(0.25, v);
      initMatkis();
    },
    setTheme(nextTheme: 'night' | 'day') {
      theme = nextTheme;
      layer?.setTheme(nextTheme);
    },
    finale() {
      const intact = matkis.filter((m) => !m.broken && m.cracking <= 0);
      if (intact.length > 0) {
        triggerMatkiBreak(intact[Math.floor(Math.random() * intact.length)]);
      } else if (matkis[0]) {
        matkis[0].broken = false;
        shatterMatkiNow(matkis[0]);
      }
    },
    stop() {
      if (hostEl && onPointerDown) hostEl.removeEventListener('pointerdown', onPointerDown);
      if (hostEl && onPointerMove) hostEl.removeEventListener('pointermove', onPointerMove);
      if (onPointerUp) window.removeEventListener('pointerup', onPointerUp);
      if (toastFadeTimer !== null) clearTimeout(toastFadeTimer);
      if (toastRemoveTimer !== null) clearTimeout(toastRemoveTimer);
      toastEl?.remove();
      toastEl = null;
      layer?.destroy();
      layer = null;
      hostEl = null;
      matkis = [];
      bits = [];
      fluteRipples = [];
      fluteNotes = [];
      draggingIdx = null;
    },
  };
}
