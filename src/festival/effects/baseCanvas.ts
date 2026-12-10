export interface ManagedLayerContext {
  wrap: HTMLDivElement;
  canvas: HTMLCanvasElement;
  ctx: CanvasRenderingContext2D;
  width: number;
  height: number;
  dpr: number;
  isMobile: boolean;
  particleCap: number;
  qualityScale: number;
  theme: 'night' | 'day';
  setTheme: (theme: 'night' | 'day') => void;
  startLoop: (onFrame: (dt: number, now: number) => void) => void;
  stopLoop: () => void;
  fadeOutAndDestroy: (fadeMs?: number) => Promise<void>;
  destroy: () => void;
}

export function createManagedCanvasLayer(
  container: HTMLElement,
  festivalId: string,
  initialTheme: 'night' | 'day' = 'night',
  zIndex = 1
): ManagedLayerContext {
  if (getComputedStyle(container).position === 'static') {
    container.style.position = 'relative';
  }

  const wrap = document.createElement('div');
  wrap.className = `sb-festival-layer sb-festival-${festivalId}`;
  wrap.dataset.festivalId = festivalId;
  wrap.setAttribute('aria-hidden', 'true');
  wrap.style.cssText = `position:absolute;inset:0;width:100%;height:100%;overflow:hidden;pointer-events:none;z-index:${zIndex};opacity:1;transition:opacity 0.6s ease;`;

  const canvas = document.createElement('canvas');
  canvas.style.cssText = 'position:absolute;inset:0;width:100%;height:100%;pointer-events:none;display:block;';
  wrap.appendChild(canvas);
  container.insertBefore(wrap, container.firstChild);

  const ctx = canvas.getContext('2d')!;
  const isMobile =
    Math.min(window.innerWidth, window.innerHeight) < 700 ||
    /Mobi|Android/i.test(navigator.userAgent);

  let width = 320;
  let height = 240;
  let dpr = 1;
  let rafId = 0;
  let running = false;
  let isVisible = true;
  let lastTime = 0;
  let emaDt = 0.0167;
  let frameCount = 0;
  let qualityScale = 1;
  let theme: 'night' | 'day' = initialTheme;
  let destroyTimer: number | null = null;
  let destroyed = false;

  const updateThemeOpacity = () => {
    // Keep full wrapper opacity; each effect adapts blending & saturation per Day/Night mode.
    wrap.style.opacity = '1';
  };
  updateThemeOpacity();

  const resize = () => {
    if (destroyed) return;
    const rect = container.getBoundingClientRect();
    width = Math.max(320, rect.width || window.innerWidth);
    height = Math.max(240, rect.height || window.innerHeight);
    dpr = Math.min(2, window.devicePixelRatio || 1);
    canvas.width = Math.max(1, Math.floor(width * dpr));
    canvas.height = Math.max(1, Math.floor(height * dpr));
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  };
  resize();

  const ro = 'ResizeObserver' in window ? new ResizeObserver(resize) : null;
  if (ro) ro.observe(container);
  else window.addEventListener('resize', resize);

  const onVisibility = () => {
    if (document.hidden) {
      lastTime = 0;
    } else {
      lastTime = performance.now();
    }
  };
  document.addEventListener('visibilitychange', onVisibility);

  const io =
    'IntersectionObserver' in window
      ? new IntersectionObserver(
          (entries) => {
            isVisible = entries[0]?.isIntersecting ?? true;
            if (isVisible) lastTime = performance.now();
          },
          { threshold: 0.01 }
        )
      : null;
  io?.observe(container);

  let frameCallback: ((dt: number, now: number) => void) | null = null;

  const tick = (now: number) => {
    if (!running || destroyed) return;
    rafId = requestAnimationFrame(tick);

    if (document.hidden || !isVisible) {
      lastTime = now;
      return;
    }

    if (!lastTime) lastTime = now;
    const dt = Math.min(0.05, Math.max(0.001, (now - lastTime) / 1000));
    lastTime = now;

    // Adaptive quality guard if FPS drops below 45
    emaDt += (dt - emaDt) * 0.06;
    if (++frameCount % 60 === 0) {
      if (emaDt > 1 / 45 && qualityScale > 0.45) {
        qualityScale = Math.max(0.45, qualityScale - 0.12);
      } else if (emaDt < 1 / 54 && qualityScale < 1) {
        qualityScale = Math.min(1, qualityScale + 0.05);
      }
    }

    frameCallback?.(dt, now);
  };

  const destroy = () => {
    if (destroyed) return;
    destroyed = true;
    running = false;
    cancelAnimationFrame(rafId);
    if (destroyTimer !== null) clearTimeout(destroyTimer);
    document.removeEventListener('visibilitychange', onVisibility);
    if (ro) ro.disconnect();
    else window.removeEventListener('resize', resize);
    io?.disconnect();
    ctx.clearRect(0, 0, width, height);
    wrap.remove();
  };

  const layer: ManagedLayerContext = {
    wrap,
    canvas,
    ctx,
    get width() {
      return width;
    },
    get height() {
      return height;
    },
    get dpr() {
      return dpr;
    },
    isMobile,
    get particleCap() {
      return Math.round((isMobile ? 500 : 1200) * qualityScale);
    },
    get qualityScale() {
      return qualityScale;
    },
    get theme() {
      return theme;
    },
    setTheme(nextTheme: 'night' | 'day') {
      theme = nextTheme;
      updateThemeOpacity();
    },
    startLoop(onFrame) {
      if (destroyed) return;
      frameCallback = onFrame;
      if (running) return;
      running = true;
      lastTime = performance.now();
      rafId = requestAnimationFrame(tick);
    },
    stopLoop() {
      running = false;
      cancelAnimationFrame(rafId);
    },
    fadeOutAndDestroy(fadeMs = 600) {
      return new Promise((resolve) => {
        if (destroyed) {
          resolve();
          return;
        }
        wrap.style.opacity = '0';
        destroyTimer = window.setTimeout(() => {
          destroy();
          resolve();
        }, fadeMs);
      });
    },
    destroy,
  };

  return layer;
}

const spriteCache = new Map<string, HTMLCanvasElement>();

export function getRadialGlowSprite(rgbaBase: string, radius = 48): HTMLCanvasElement {
  const key = `${rgbaBase}:${radius}`;
  const cached = spriteCache.get(key);
  if (cached) return cached;

  const size = radius * 2;
  const c = document.createElement('canvas');
  c.width = size;
  c.height = size;
  const gCtx = c.getContext('2d')!;
  const grad = gCtx.createRadialGradient(radius, radius, 0, radius, radius, radius);
  grad.addColorStop(0, `${rgbaBase} 0.95)`);
  grad.addColorStop(0.35, `${rgbaBase} 0.45)`);
  grad.addColorStop(0.75, `${rgbaBase} 0.10)`);
  grad.addColorStop(1, `${rgbaBase} 0)`);
  gCtx.fillStyle = grad;
  gCtx.fillRect(0, 0, size, size);
  spriteCache.set(key, c);
  return c;
}

export function isPointOverAvoid(
  container: HTMLElement,
  x: number,
  y: number,
  selectors = ['.hero-headline-avoid', '.hero-dashboard-avoid']
): boolean {
  const hostRect = container.getBoundingClientRect();
  for (const sel of selectors) {
    const els = container.querySelectorAll(sel);
    for (let i = 0; i < els.length; i++) {
      const r = els[i].getBoundingClientRect();
      const rx = r.left - hostRect.left;
      const ry = r.top - hostRect.top;
      if (x >= rx && x <= rx + r.width && y >= ry && y <= ry + r.height) {
        return true;
      }
    }
  }
  return false;
}
