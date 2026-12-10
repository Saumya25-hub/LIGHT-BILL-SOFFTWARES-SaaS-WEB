import React from 'react';

export interface BadgeProps extends React.HTMLAttributes<HTMLSpanElement> {
  variant?: 'brand' | 'gold' | 'success' | 'neutral' | 'outline';
  size?: 'sm' | 'md';
  icon?: React.ReactNode;
  children: React.ReactNode;
}

export const Badge: React.FC<BadgeProps> = ({
  variant = 'brand',
  size = 'md',
  icon,
  className = '',
  children,
  ...props
}) => {
  const sizeStyles = {
    sm: 'text-[11px] font-semibold px-2.5 py-0.5 tracking-wider gap-1',
    md: 'text-xs px-3.5 py-1 font-semibold tracking-wider gap-1.5',
  };

  const variantStyles = {
    brand: 'tk-badge-sky shadow-[0_0_15px_rgba(56,189,248,0.12)]',
    gold: 'tk-badge-amber shadow-[0_0_15px_rgba(245,158,11,0.15)] font-bold',
    success: 'tk-badge-green shadow-[0_0_15px_rgba(16,185,129,0.12)]',
    neutral: 'tk-badge-neutral',
    outline: 'bg-transparent tk-text-2 border border-[var(--border-subtle)]',
  };

  return (
    <span
      className={`inline-flex items-center rounded-full uppercase font-mono select-none backdrop-blur-md ${sizeStyles[size]} ${variantStyles[variant]} ${className}`}
      {...props}
    >
      {icon && <span className="inline-flex shrink-0">{icon}</span>}
      <span>{children}</span>
    </span>
  );
};
