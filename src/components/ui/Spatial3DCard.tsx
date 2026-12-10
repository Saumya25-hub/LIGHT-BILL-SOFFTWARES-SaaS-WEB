import React, { useRef, useState } from 'react';

export interface Spatial3DCardProps extends React.HTMLAttributes<HTMLDivElement> {
  accent?: 'amber' | 'sky' | 'emerald' | 'indigo' | 'neutral';
  tiltIntensity?: number;
  enableSpotlight?: boolean;
  children: React.ReactNode;
}

/**
 * Spatial3DCard
 * Interactive 3D perspective card with cursor-tracking tilt and specular spotlight.
 * Sits cleanly aligned at 0deg on rest/mobile and responds dynamically on desktop hover.
 */
export const Spatial3DCard: React.FC<Spatial3DCardProps> = ({
  accent = 'amber',
  tiltIntensity = 5,
  enableSpotlight = true,
  className = '',
  children,
  style,
  ...props
}) => {
  const cardRef = useRef<HTMLDivElement>(null);
  const [transform, setTransform] = useState('perspective(1200px) rotateX(0deg) rotateY(0deg) scale3d(1, 1, 1)');
  const [spotlight, setSpotlight] = useState({ x: 50, y: 50, opacity: 0 });

  const accentGlowMap = {
    amber: 'rgba(245, 158, 11, 0.16)',
    sky: 'rgba(56, 189, 248, 0.16)',
    emerald: 'rgba(16, 185, 129, 0.16)',
    indigo: 'rgba(99, 102, 241, 0.16)',
    neutral: 'rgba(255, 255, 255, 0.08)',
  };

  const accentBorderHover = {
    amber: 'hover:border-amber-400/45',
    sky: 'hover:border-sky-400/45',
    emerald: 'hover:border-emerald-400/45',
    indigo: 'hover:border-indigo-400/45',
    neutral: 'hover:border-[var(--border-strong)]',
  };

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!cardRef.current) return;
    // Skip 3D tilt on touch/coarse devices for smooth scrolling
    if (window.matchMedia('(hover: none) and (pointer: coarse)').matches) return;

    const rect = cardRef.current.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    const centerX = rect.width / 2;
    const centerY = rect.height / 2;

    const rotateX = ((y - centerY) / centerY) * -tiltIntensity;
    const rotateY = ((x - centerX) / centerX) * tiltIntensity;

    setTransform(
      `perspective(1200px) rotateX(${rotateX.toFixed(2)}deg) rotateY(${rotateY.toFixed(2)}deg) scale3d(1.01, 1.01, 1.01)`
    );
    setSpotlight({
      x: (x / rect.width) * 100,
      y: (y / rect.height) * 100,
      opacity: 1,
    });
  };

  const handleMouseLeave = () => {
    setTransform('perspective(1200px) rotateX(0deg) rotateY(0deg) scale3d(1, 1, 1)');
    setSpotlight((prev) => ({ ...prev, opacity: 0 }));
  };

  return (
    <div
      ref={cardRef}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      style={{
        transform,
        transformStyle: 'preserve-3d',
        transition: 'transform 0.25s cubic-bezier(0.22, 1, 0.36, 1), border-color 0.3s ease, box-shadow 0.3s ease',
        ...style,
      }}
      className={`theme-card-interactive relative rounded-2xl tk-glass border border-[var(--border-subtle)] shadow-[0_14px_45px_rgba(0,0,0,0.65)] ${accentBorderHover[accent]} ${className}`}
      {...props}
    >
      {/* Dynamic Cursor-Tracking Specular Spotlight */}
      {enableSpotlight && (
        <div
          className="pointer-events-none absolute inset-0 rounded-[inherit] transition-opacity duration-300 z-0"
          style={{
            opacity: spotlight.opacity,
            background: `radial-gradient(480px circle at ${spotlight.x}% ${spotlight.y}%, ${accentGlowMap[accent]}, transparent 65%)`,
          }}
        />
      )}

      {/* Subtle Top Edge Specular Highlight */}
      <div className="pointer-events-none absolute inset-x-4 top-0 h-px bg-gradient-to-r from-transparent via-amber-500/35 to-transparent z-0" />

      <div className="relative z-10 h-full">{children}</div>
    </div>
  );
};
