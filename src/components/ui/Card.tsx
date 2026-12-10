import React from 'react';
import { Spatial3DCard } from './Spatial3DCard';

export interface CardProps extends React.HTMLAttributes<HTMLDivElement> {
  variant?: 'default' | 'hoverable' | 'glow' | 'subtle';
  padding?: 'none' | 'sm' | 'md' | 'lg' | 'xl';
  accent?: 'amber' | 'sky' | 'emerald' | 'indigo' | 'neutral';
  children: React.ReactNode;
}

export const Card: React.FC<CardProps> = ({
  variant = 'default',
  padding = 'md',
  accent = 'amber',
  className = '',
  children,
  ...props
}) => {
  const paddingStyles = {
    none: 'p-0',
    sm: 'p-4',
    md: 'p-6',
    lg: 'p-7 sm:p-8',
    xl: 'p-8 sm:p-10',
  };

  if (variant === 'hoverable' || variant === 'glow') {
    return (
      <Spatial3DCard
        accent={variant === 'glow' ? 'sky' : accent}
        tiltIntensity={variant === 'hoverable' ? 4 : 3}
        className={`${paddingStyles[padding]} ${
          variant === 'glow'
            ? 'tk-surface border-sky-400/35 shadow-[0_0_40px_rgba(14,165,233,0.12)]'
            : ''
        } ${className}`}
        {...props}
      >
        {children}
      </Spatial3DCard>
    );
  }

  const variantStyles = {
    default: 'tk-surface backdrop-blur-xl border shadow-[0_12px_40px_rgba(0,0,0,0.22)] rounded-2xl',
    subtle: 'tk-pill backdrop-blur-md border rounded-2xl',
  };

  return (
    <div
      className={`${variantStyles[variant]} ${paddingStyles[padding]} ${className}`}
      {...props}
    >
      {children}
    </div>
  );
};
