import React, { useEffect, useRef } from 'react';

interface PremiumSpaceBackdropProps {
  heroTheme?: 'day' | 'night';
}

const NOISE_SVG_DATA_URI =
  "url(\"data:image/svg+xml,%3Csvg viewBox='0 0 160 160' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.85' numOctaves='2' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)' opacity='1'/%3E%3C/svg%3E\")";

export const PremiumSpaceBackdrop: React.FC<PremiumSpaceBackdropProps> = ({
  heroTheme = 'night',
}) => {
  const layerRef = useRef<HTMLDivElement>(null);
  const isDay = heroTheme === 'day';

  useEffect(() => {
    // Gentle 3D mouse parallax on desktop only (120 FPS CSS transform)
    if (window.matchMedia('(hover: none) and (pointer: coarse)').matches) return;

    const handleMouseMove = (e: MouseEvent) => {
      if (!layerRef.current) return;
      const x = (e.clientX / window.innerWidth - 0.5) * 18;
      const y = (e.clientY / window.innerHeight - 0.5) * 18;
      layerRef.current.style.transform = `translate3d(${-x}px, ${-y}px, 0)`;
    };

    window.addEventListener('mousemove', handleMouseMove, { passive: true });
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, []);

  return (
    <div
      className="fixed inset-0 w-full h-full pointer-events-none z-0 overflow-hidden select-none transition-colors duration-300"
      style={{ backgroundColor: 'var(--bg-page)' }}
      aria-hidden="true"
    >
      {/* 1. Interactive 3D Parallax Ambient Glows (Night: gold/sky nebula | Day: soft warm amber & peach, normal blend) */}
      <div
        ref={layerRef}
        className="absolute -inset-8 transition-transform duration-300 ease-out will-change-transform"
      >
        <div
          className="absolute -top-[8%] left-1/2 -translate-x-1/2 w-[1100px] max-w-full h-[650px] rounded-full opacity-95"
          style={{
            background: 'var(--glow-amber)',
            mixBlendMode: 'normal',
          }}
        />

        <div
          className="absolute top-[30%] -right-[10%] w-[780px] h-[780px] rounded-full opacity-80"
          style={{
            background: 'var(--glow-soft)',
            mixBlendMode: 'normal',
          }}
        />

        <div
          className="absolute top-[65%] -left-[10%] w-[820px] h-[820px] rounded-full opacity-75"
          style={{
            background: 'var(--glow-amber)',
            mixBlendMode: 'normal',
          }}
        />
      </div>

      {/* 2. Subtle 3D Spatial Perspective Floor Grid (--grid-line) */}
      <div
        className="absolute inset-x-0 bottom-0 h-[55vh] pointer-events-none"
        style={{
          backgroundImage:
            'linear-gradient(to right, var(--grid-line) 1px, transparent 1px), linear-gradient(to bottom, var(--grid-line) 1px, transparent 1px)',
          backgroundSize: '64px 64px',
          transform: 'perspective(900px) rotateX(68deg) scale(1.6)',
          transformOrigin: 'bottom center',
          maskImage: 'linear-gradient(to top, rgba(0,0,0,0.9), transparent 85%)',
          WebkitMaskImage: 'linear-gradient(to top, rgba(0,0,0,0.9), transparent 85%)',
        }}
      />

      {/* 3. Dotted Pattern Background (--grid-dot & --grid-dot-accent, edge-masked identically in Night & Day) */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          backgroundImage: 'radial-gradient(var(--grid-dot) 1.1px, transparent 1.1px)',
          backgroundSize: '44px 44px',
          maskImage: 'radial-gradient(ellipse at 50% 45%, #000 55%, transparent 96%)',
          WebkitMaskImage: 'radial-gradient(ellipse at 50% 45%, #000 55%, transparent 96%)',
        }}
      />

      <div
        className="absolute inset-0 pointer-events-none opacity-65"
        style={{
          backgroundImage: 'radial-gradient(var(--grid-dot-accent) 1.5px, transparent 1.5px)',
          backgroundSize: '120px 120px',
          maskImage: 'radial-gradient(ellipse at 50% 45%, #000 45%, transparent 92%)',
          WebkitMaskImage: 'radial-gradient(ellipse at 50% 45%, #000 45%, transparent 92%)',
        }}
      />

      {/* 4. Subtle Micro Grain Texture (dark-on-light in Day, subtle light-on-dark in Night) */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          backgroundImage: NOISE_SVG_DATA_URI,
          backgroundRepeat: 'repeat',
          backgroundSize: '160px 160px',
          opacity: 'var(--noise-opacity)',
          mixBlendMode: isDay ? 'multiply' : 'screen',
        }}
      />

      {/* 5. Edge Vignette */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background: isDay
            ? 'radial-gradient(ellipse at 50% 45%, transparent 55%, rgba(235, 226, 212, 0.55) 88%, #F4EFE6 100%)'
            : 'radial-gradient(ellipse at 50% 45%, transparent 45%, rgba(7, 8, 11, 0.72) 85%, #07080B 100%)',
        }}
      />
    </div>
  );
};
