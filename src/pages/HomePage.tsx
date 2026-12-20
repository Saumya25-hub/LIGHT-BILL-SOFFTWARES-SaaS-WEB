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
import { Cpu, Wrench, Link2, ArrowRight, CheckCircle2 } from 'lucide-react';
import { PATCH_RELEASES } from '../data/patchNotes';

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

      {/* 06.5 Bold ENGINE / GEAR / CHAINS Patch Notes Showcase */}
      <RevealSection>
        <section id="updates" className="relative z-10 border-t border-white/10 py-16 sm:py-20 px-4 sm:px-6 lg:px-8">
          <div className="max-w-7xl mx-auto rounded-3xl tk-surface border border-[var(--border-strong)] p-7 sm:p-10 shadow-lg">
            <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-6">
              <div className="space-y-2.5 max-w-2xl">
                <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full tk-badge-amber text-xs font-extrabold uppercase tracking-wider">
                  <CheckCircle2 className="w-3.5 h-3.5" />
                  <span>v7.4.0 Live Patch List • Engine • Gear • Chains</span>
                </div>
                <h2 className="font-display text-2xl sm:text-4xl font-extrabold tk-text tracking-tight">
                  CORE ENGINES, NEW GEARS &amp; REAL FIXES
                </h2>
                <p className="text-sm tk-text-2 leading-relaxed">
                  Every major engine upgrade, new module, and shopkeeper-reported bug fix shipped in SBV1 — completely transparent and updated continuously.
                </p>
              </div>
              <button
                onClick={() => {
                  onNavigate('/updates');
                  window.scrollTo({ top: 0, behavior: 'smooth' });
                }}
                className="tk-btn-primary px-6 py-3 rounded-full text-sm font-extrabold inline-flex items-center gap-2 cursor-pointer shrink-0 shadow-md"
              >
                <span>Open Full Patch List</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mt-8">
              {[
                {
                  kind: 'ENGINE',
                  count: PATCH_RELEASES.flatMap((r) => r.items).filter((i) => i.kind === 'ENGINE').length,
                  desc: 'Retail SNS Multi-PC, Restaurant Hardening, Pharma ERP & Universal ATMS',
                  badge: 'tk-badge-amber',
                  icon: Cpu,
                },
                {
                  kind: 'GEAR',
                  count: PATCH_RELEASES.flatMap((r) => r.items).filter((i) => i.kind === 'GEAR').length,
                  desc: 'Thermal Designer Studio, Live Fleet Console, Photo Sync & Setup Pairing',
                  badge: 'tk-badge-sky',
                  icon: Wrench,
                },
                {
                  kind: 'CHAINS',
                  count: PATCH_RELEASES.flatMap((r) => r.items).filter((i) => i.kind === 'CHAINS').length,
                  desc: '₹945 receipt fix, CurrentStock badge, phone lookup & single ATMS lock',
                  badge: 'tk-badge-green',
                  icon: Link2,
                },
              ].map((card) => {
                const Icon = card.icon;
                return (
                  <button
                    key={card.kind}
                    onClick={() => {
                      onNavigate('/updates');
                      window.scrollTo({ top: 0, behavior: 'smooth' });
                    }}
                    className="text-left tk-pill border border-[var(--border-subtle)] hover:border-[var(--accent-amber)] rounded-2xl p-5 transition-all cursor-pointer"
                  >
                    <div className="flex items-center justify-between">
                      <span className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-extrabold ${card.badge}`}>
                        <Icon className="w-3.5 h-3.5" />
                        {card.kind}
                      </span>
                      <span className="font-display text-2xl font-extrabold tk-text">{card.count}</span>
                    </div>
                    <p className="mt-3 text-xs tk-muted leading-relaxed">{card.desc}</p>
                  </button>
                );
              })}
            </div>
          </div>
        </section>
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
