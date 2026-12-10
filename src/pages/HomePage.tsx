import React from 'react';
import { PremiumSpaceBackdrop } from '../components/cinema/PremiumSpaceBackdrop';
import { ComponineNavbar } from '../components/layout/ComponineNavbar';
import { ComponineHero } from '../components/cinema/ComponineHero';
import { SoftwareSuiteListBox } from '../components/cinema/SoftwareSuiteListBox';
import { CosmicDemoPortal } from '../components/cinema/CosmicDemoPortal';
import { ComponineProjectShowcase } from '../components/cinema/ComponineProjectShowcase';
import { CreativeProcessSection } from '../components/cinema/CreativeProcessSection';
import { ExperimentsPlayground } from '../components/cinema/ExperimentsPlayground';
import { CinematicFooter } from '../components/cinema/CinematicFooter';
import { CuteRobotCopilot } from '../components/assistant/CuteRobotCopilot';
import { RevealSection } from '../components/ui/RevealSection';

export interface PageProps {
  onNavigate: (path: string) => void;
  onLaunchDemo?: () => void;
  heroTheme?: 'day' | 'night';
  onToggleHeroTheme?: () => void;
  onSetHeroTheme?: (theme: 'day' | 'night') => void;
}

export const HomePage: React.FC<PageProps> = ({
  onNavigate,
  onLaunchDemo,
  heroTheme = 'night',
  onToggleHeroTheme,
  onSetHeroTheme,
}) => {
  return (
    <div className="theme-surface-root relative w-full min-h-screen tk-text selection:bg-amber-500 selection:text-black font-sans overflow-x-hidden transition-colors duration-300">
      
      {/* 00. Unified 3D Spatial Parallax Backdrop */}
      <PremiumSpaceBackdrop heroTheme={heroTheme} />

      {/* 01. Responsive Floating Capsule Navbar */}
      <ComponineNavbar 
        onNavigate={onNavigate} 
        onLaunchDemo={onLaunchDemo || (() => onNavigate('/demo'))}
        currentPath="/"
        heroTheme={heroTheme}
        onToggleHeroTheme={onToggleHeroTheme}
      />

      {/* 02. Balanced 3D Spatial Hero Section */}
      <div id="hero" className="relative z-10">
        <ComponineHero 
          onNavigate={onNavigate} 
          onLaunchDemo={onLaunchDemo}
          heroTheme={heroTheme}
          onSetHeroTheme={onSetHeroTheme}
          onExploreClick={() => {
            const el = document.getElementById('software-suite') || document.getElementById('works');
            if (el) el.scrollIntoView({ behavior: 'smooth' });
          }} 
        />
      </div>

      {/* 02.5 STOMS Commercial Software Suite Selector */}
      <RevealSection>
        <div id="software-suite" className="relative z-10 border-t border-white/10">
          <SoftwareSuiteListBox 
            onNavigate={onNavigate}
            onLaunchDemo={onLaunchDemo}
          />
        </div>
      </RevealSection>

      {/* 03. Live Interactive Desktop Software Simulator Portal */}
      <RevealSection>
        <div id="demo-portal" className="relative z-10 border-t border-white/10">
          <CosmicDemoPortal 
            onLaunchDemo={onLaunchDemo || (() => onNavigate('/demo'))}
            onNavigate={onNavigate}
          />
        </div>
      </RevealSection>

      {/* 04. 3D Module Showcase */}
      <RevealSection>
        <div id="works" className="relative z-10 border-t border-white/10">
          <ComponineProjectShowcase 
            onLaunchDemo={onLaunchDemo || (() => onNavigate('/demo'))}
            onNavigate={onNavigate}
          />
        </div>
      </RevealSection>

      {/* 05. Interactive 5-Step 3D Engineering Journey */}
      <RevealSection>
        <div id="process" className="relative z-10 border-t border-white/10">
          <CreativeProcessSection />
        </div>
      </RevealSection>

      {/* 06. Interactive Performance Benchmarks */}
      <RevealSection>
        <div id="playground" className="relative z-10 border-t border-white/10">
          <ExperimentsPlayground />
        </div>
      </RevealSection>

      {/* 07. Unified Showroom Footer */}
      <div id="contact" className="relative z-10 border-t border-white/10">
        <CinematicFooter onNavigate={onNavigate} heroTheme={heroTheme} />
      </div>

      {/* 08. AI Advisor Copilot */}
      <CuteRobotCopilot 
        onNavigate={onNavigate} 
        onLaunchDemo={onLaunchDemo} 
      />
    </div>
  );
};
