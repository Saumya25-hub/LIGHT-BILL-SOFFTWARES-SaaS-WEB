import React from 'react';
import { ComponineNavbar } from './ComponineNavbar';
import { Navbar } from './Navbar';
import { Footer } from './Footer';
import { CinematicFooter } from '../cinema/CinematicFooter';
import { PremiumSpaceBackdrop } from '../cinema/PremiumSpaceBackdrop';

export interface LayoutProps {
  currentPath: string;
  onNavigate: (path: string) => void;
  onLaunchDemo?: () => void;
  heroTheme?: 'day' | 'night';
  onToggleHeroTheme?: () => void;
  children: React.ReactNode;
}

export const Layout: React.FC<LayoutProps> = ({
  currentPath,
  onNavigate,
  onLaunchDemo,
  heroTheme = 'night',
  onToggleHeroTheme,
  children,
}) => {
  const normalizedPath = currentPath.replace(/\/+$/, '') || '/';
  const isCinemaHome = normalizedPath === '/';
  const is8PmPage = normalizedPath === '/8pm';
  const isGymPage = normalizedPath === '/onyx-gym' || normalizedPath === '/gym' || normalizedPath === '/onyx';
  const isDemoOrPricing = normalizedPath === '/demo' || normalizedPath === '/pricing';

  if (isCinemaHome || is8PmPage || isGymPage) {
    return (
      <div className="theme-surface-root min-h-screen w-full relative overflow-x-hidden transition-colors duration-300 selection:bg-amber-500 selection:text-black">
        <main className="w-full relative z-10 overflow-x-hidden">{children}</main>
      </div>
    );
  }

  // Adaptive Day / Night Spatial Layout for Live Demo (/demo) and Pricing (/pricing)
  if (isDemoOrPricing) {
    return (
      <div className="theme-surface-root min-h-screen flex flex-col relative overflow-x-hidden font-sans transition-colors duration-300 selection:bg-amber-500 selection:text-black">
        <PremiumSpaceBackdrop heroTheme={heroTheme} />

        <Navbar
          currentPath={currentPath}
          onNavigate={onNavigate}
          heroTheme={heroTheme}
          onToggleHeroTheme={onToggleHeroTheme}
        />

        <main className="flex-1 relative z-10 pt-20 sm:pt-24 overflow-x-hidden">
          {children}
        </main>

        <div className="relative z-10">
          <Footer onNavigate={onNavigate} heroTheme={heroTheme} />
        </div>
      </div>
    );
  }

  return (
    <div className="theme-surface-root min-h-screen flex flex-col relative overflow-x-hidden font-sans transition-colors duration-300 selection:bg-amber-500 selection:text-black">
      {/* Unified Dynamic 3D Spatial Backdrop across all pages */}
      <PremiumSpaceBackdrop heroTheme={heroTheme} />

      {/* Unified Dynamic Floating Capsule Navbar */}
      <ComponineNavbar
        currentPath={currentPath}
        onNavigate={onNavigate}
        onLaunchDemo={onLaunchDemo}
        heroTheme={heroTheme}
        onToggleHeroTheme={onToggleHeroTheme}
      />

      {/* Main Content Area with crisp top offset for fixed floating navbar */}
      <main className="flex-1 relative z-10 pt-20 sm:pt-24 overflow-x-hidden">
        {children}
      </main>

      {/* Unified Cinematic Showroom Footer */}
      <div className="relative z-10">
        <CinematicFooter onNavigate={onNavigate} heroTheme={heroTheme} />
      </div>
    </div>
  );
};
