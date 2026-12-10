import React, { useState } from 'react';
import { 
  Compass, 
  Cpu, 
  Code2, 
  Zap, 
  Rocket, 
  Check, 
  Smartphone, 
  Monitor, 
  Database, 
  Cloud, 
  Printer, 
  Sparkles, 
  Terminal,
  Orbit
} from 'lucide-react';

interface ProcessStep {
  id: string;
  stepNumber: string;
  title: string;
  subtitle: string;
  description: string;
  tags: string[];
  icon: React.ElementType;
  deliverable: string;
}

const steps: ProcessStep[] = [
  {
    id: 'discover',
    stepNumber: '01',
    title: 'Discover',
    subtitle: 'Ideas & Inspiration',
    description: 'We deconstruct complex business operations, market pain points, and architectural challenges to reveal unmapped creative opportunities.',
    tags: ['Problem Discovery', 'User Psychology', 'System Modeling'],
    icon: Compass,
    deliverable: 'Strategic Vision & Blueprint'
  },
  {
    id: 'explore',
    stepNumber: '02',
    title: 'Explore',
    subtitle: 'AI & Concepts',
    description: 'Rapid exploration blending generative intelligence, algorithmic pipelines, and visual storyboards to sculpt unconventional paradigms.',
    tags: ['Generative Synthesis', 'Rapid Prototyping', 'Spatial Concepts'],
    icon: Cpu,
    deliverable: 'Interactive Architecture Specs'
  },
  {
    id: 'build',
    stepNumber: '03',
    title: 'Build',
    subtitle: '3D & Creative Code',
    description: 'Engineered with precision across C#, Kotlin, and modern Web stacks. Offline-first zero-latency storage meets hardware-accelerated shaders.',
    tags: ['C# .NET 8.0', 'Kotlin Jetpack', 'React 19 & Shaders'],
    icon: Code2,
    deliverable: 'Core Engine & Native Binaries'
  },
  {
    id: 'animate',
    stepNumber: '04',
    title: 'Animate',
    subtitle: 'Motion & Interaction',
    description: 'Injecting kinetic life into every interaction. Micro-gestures, fluid physics, and tactile feedback make the software feel organic.',
    tags: ['60FPS Physics', 'Micro-Interactions', 'Spatial UI'],
    icon: Zap,
    deliverable: 'Polished Interactive Runtime'
  },
  {
    id: 'create',
    stepNumber: '05',
    title: 'Create',
    subtitle: 'Final Experience',
    description: 'Deployment into reality. Tested, certified, and packaged for thousands of businesses across Windows desktop, Android mobile, and cloud sync.',
    tags: ['Production Deployment', 'Google Play Certified', 'Zero-Downtime Sync'],
    icon: Rocket,
    deliverable: 'Commercial Production Release'
  }
];

export const CreativeProcessSection: React.FC = () => {
  const [activeStep, setActiveStep] = useState<number>(0);

  return (
    <section id="process" className="relative w-full py-20 sm:py-28 px-4 sm:px-10 lg:px-14 bg-transparent tk-text overflow-hidden max-w-full">
      {/* Ambient background glows matching unified warm luxury palette */}
      <div className="theme-ambient-amber-glow absolute top-1/4 left-1/2 -translate-x-1/2 w-[700px] max-w-full h-[700px] bg-amber-500/10 blur-[160px] pointer-events-none rounded-full overflow-hidden" />
      <div className="theme-ambient-soft-glow absolute bottom-1/4 right-0 w-[550px] max-w-full h-[550px] bg-sky-500/10 blur-[140px] pointer-events-none rounded-full overflow-hidden" />

      <div className="max-w-7xl mx-auto relative z-10">
        
        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto space-y-4 mb-20">
          <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full tk-badge-amber text-xs font-mono tracking-widest uppercase">
            <span className="w-1.5 h-1.5 rounded-full bg-amber-500 animate-pulse" aria-hidden="true" />
            <span>METHODOLOGY &amp; PRODUCTION LIFECYCLE</span>
          </div>
          <h2 className="font-grotesk font-black text-3xl sm:text-5xl lg:text-6xl tracking-tight tk-text uppercase">
            Engineering <span className="tk-gold-grad">Process</span>
          </h2>
          <p className="tk-text-2 text-sm sm:text-base font-normal leading-relaxed">
            The 5-step journey transforming complex business operations into high-speed offline commercial software.
          </p>
        </div>

        {/* 5-Step Vertical Journey with Central Glowing Spine */}
        <div className="relative">
          
          {/* Vertical Glowing Line */}
          <div className="hidden md:block absolute left-1/2 top-0 bottom-0 -translate-x-1/2 w-[2px] bg-gradient-to-b from-amber-500/80 via-sky-500/50 to-amber-500/10" />

          <div className="space-y-14 md:space-y-24">
            {steps.map((step, idx) => {
              const isEven = idx % 2 === 0;
              const Icon = step.icon;
              const isSelected = activeStep === idx;

              return (
                <div 
                  key={step.id}
                  className={`relative flex flex-col md:flex-row items-center ${
                    isEven ? 'md:flex-row-reverse' : ''
                  } gap-8 md:gap-14`}
                  onMouseEnter={() => setActiveStep(idx)}
                >
                  {/* 1. Step Card Content */}
                  <div className={`w-full md:w-1/2 ${isEven ? 'md:text-left' : 'md:text-right'}`}>
                    <div 
                      className={`group relative p-6 sm:p-8 rounded-2xl border transition-all duration-300 cursor-pointer tk-surface ${
                        isSelected 
                          ? 'border-amber-500/60 shadow-[0_0_40px_rgba(245,158,11,0.18)] scale-[1.01]' 
                          : 'border-[var(--border-subtle)] hover:border-amber-500/40'
                      }`}
                    >
                      {/* Step Header */}
                      <div className={`flex items-center gap-3 mb-4 ${isEven ? 'justify-start' : 'md:justify-end'}`}>
                        <span className="font-mono text-xs font-bold tracking-widest tk-badge-amber px-2.5 py-1 rounded">
                          {step.stepNumber}
                        </span>
                        <h3 className="font-grotesk font-black text-xl sm:text-2xl tk-text group-hover:tk-amber transition-colors">
                          {step.title} <span className="tk-muted font-normal text-base">— {step.subtitle}</span>
                        </h3>
                      </div>

                      {/* Description */}
                      <p className="tk-text-2 text-sm leading-relaxed mb-6 font-normal">
                        {step.description}
                      </p>

                      {/* Tags & Deliverable */}
                      <div className={`flex flex-wrap gap-2 mb-4 ${isEven ? 'justify-start' : 'md:justify-end'}`}>
                        {step.tags.map((tag) => (
                          <span 
                            key={tag}
                            className="text-[11px] font-mono px-2.5 py-0.5 rounded-full border border-[var(--border-subtle)] tk-pill tk-text-2 font-medium"
                          >
                            {tag}
                          </span>
                        ))}
                      </div>

                      <div className={`flex items-center gap-2 text-xs font-mono tk-amber pt-3 border-t border-[var(--border-subtle)] ${isEven ? 'justify-start' : 'md:justify-end'}`}>
                        <Check className="w-3.5 h-3.5 tk-amber" />
                        <span>Deliverable: <strong className="tk-text">{step.deliverable}</strong></span>
                      </div>
                    </div>
                  </div>

                  {/* 2. Center Node Icon on Spine */}
                  <div className="relative z-20 flex items-center justify-center">
                    <div 
                      className={`w-14 h-14 rounded-full border-2 flex items-center justify-center transition-all duration-300 ${
                        isSelected
                          ? 'tk-btn-gold border-amber-300 shadow-[0_0_35px_rgba(245,158,11,0.7)] scale-110'
                          : 'tk-surface border-amber-500/45 tk-amber hover:border-amber-400'
                      }`}
                    >
                      <Icon className="w-6 h-6" />
                    </div>
                  </div>

                  {/* 3. Opposite Column: 3D ARTIFACT */}
                  <div className="w-full md:w-1/2">
                    {idx === 0 && <HologramIdeationVoid />}
                    {idx === 1 && <HologramAndroidPhone />}
                    {idx === 2 && <HologramWindowsDesktopDB />}
                    {idx === 3 && <HologramKineticGyroscope />}
                    {idx === 4 && <HologramCreationWorld />}
                  </div>

                </div>
              );
            })}
          </div>

        </div>

      </div>
    </section>
  );
};

/* =========================================================================
   01. STEP 01 HOLOGRAPHIC ARTIFACT: "IMAGINE: EMPTY VOID ➔ CREATION WORLD"
   "THINK IT. BUILD IT. — FROM EMPTY CANVAS TO DIGITAL UNIVERSE"
   ========================================================================= */
const HologramIdeationVoid: React.FC = () => {
  return (
    <div className="relative group perspective-1000">
      <div className="card-3d-left relative p-6 sm:p-7 rounded-2xl tk-surface backdrop-blur-xl border border-amber-500/35 hologram-amber">
        
        {/* Terminal Header */}
        <div className="flex items-center justify-between pb-4 border-b border-amber-500/20 mb-5">
          <div className="flex items-center gap-2">
            <span className="w-2.5 h-2.5 rounded-full bg-amber-500 animate-pulse" aria-hidden="true" />
            <span className="font-mono text-xs tracking-wider tk-amber uppercase font-semibold">
              IDEATION VOID // S TOM’S NEURAL CORE
            </span>
          </div>
          <span className="text-[11px] font-mono px-2 py-0.5 rounded tk-badge-amber">
            PROMPT ENGINE
          </span>
        </div>

        {/* Central 3D Concentric Orbiting Rings */}
        <div className="relative h-44 flex items-center justify-center my-2 overflow-hidden rounded-xl tk-pill border border-amber-500/25">
          <div className="absolute w-36 h-36 rounded-full border border-dashed border-amber-500/45 animate-spin-slow" />
          <div className="absolute w-28 h-28 rounded-full border border-sky-500/35 animate-spin-reverse" />
          <div className="relative z-10 flex flex-col items-center justify-center text-center p-4">
            <div className="w-12 h-12 rounded-full tk-btn-gold flex items-center justify-center shadow-[0_0_30px_rgba(245,158,11,0.5)] mb-2">
              <Sparkles className="w-6 h-6" />
            </div>
            <span className="font-grotesk font-extrabold text-xs tracking-widest tk-text uppercase">
              THINK IT. BUILD IT.
            </span>
            <span className="text-[11px] font-mono tk-amber">
              Empty Void ➔ Infinite Reality
            </span>
          </div>

          <span className="absolute top-4 left-6 tk-amber text-xs animate-ping" aria-hidden="true">✦</span>
          <span className="absolute bottom-5 right-8 tk-sky text-xs animate-ping" style={{ animationDelay: '1s' }} aria-hidden="true">✦</span>
        </div>

        {/* Real-time Code Stream Simulation (Option B intentional terminal box) */}
        <div data-surface="dark" className="theme-preserve-dark space-y-1.5 font-mono text-[11px] bg-[#06070A] p-3 rounded-lg border border-white/15 tk-text-2">
          <div className="flex items-center gap-2 tk-amber">
            <Terminal className="w-3.5 h-3.5" />
            <span>&gt; PROMPT: "Architect commercial billing &amp; mobile ecosystem"</span>
          </div>
          <div className="tk-muted pl-5">
            &gt; STATUS: Synthesizing C# .NET 8.0 core &amp; Android 16 APK...
          </div>
          <div className="tk-green pl-5 font-semibold">
            &gt; READY: 100% Concept to Binary Compilation
          </div>
        </div>

        <div className="flex flex-wrap gap-2 mt-4 pt-3 border-t border-amber-500/20 text-[11px] font-mono">
          <span className="px-2.5 py-0.5 rounded-full tk-badge-amber">
            ⚡ Zero Creative Friction
          </span>
          <span className="px-2.5 py-0.5 rounded-full tk-badge-sky">
            🌌 Multi-Dimensional Model
          </span>
        </div>

      </div>
    </div>
  );
};

/* =========================================================================
   02. STEP 02 HOLOGRAPHIC ARTIFACT: 3D FLOATING ANDROID SMARTPHONE
   "SIGNATURES BILL MOBILE" with Android 16 • API 36 • Google Drive Auto-Sync
   ========================================================================= */
const HologramAndroidPhone: React.FC = () => {
  return (
    <div className="relative group perspective-1000">
      <div className="card-3d-right relative p-6 sm:p-7 rounded-2xl tk-surface backdrop-blur-xl border border-emerald-500/35 hologram-emerald">
        
        {/* Device Header Status */}
        <div className="flex items-center justify-between pb-4 border-b border-emerald-500/20 mb-4">
          <div className="flex items-center gap-2">
            <Smartphone className="w-4 h-4 tk-green" />
            <span className="font-mono text-xs tracking-wider tk-green uppercase font-semibold">
              3D ANDROID COMPANION // API 36
            </span>
          </div>
          <span className="text-[11px] font-mono px-2 py-0.5 rounded tk-badge-green font-bold">
            PLAY STORE CERTIFIED
          </span>
        </div>

        {/* Floating 3D Phone Chassis Representation (Option B dark device screen frame) */}
        <div data-surface="dark" className="theme-preserve-dark relative mx-auto max-w-[280px] rounded-3xl bg-[#0D111A] border-2 border-slate-700/80 p-3 shadow-[0_20px_50px_rgba(16,185,129,0.2)]">
          <div className="w-3.5 h-3.5 rounded-full bg-black mx-auto mb-2 border border-slate-700 flex items-center justify-center">
            <div className="w-1 h-1 rounded-full bg-sky-900" />
          </div>

          <div className="rounded-2xl bg-[#07080B] border border-white/10 p-3 space-y-3 font-sans">
            <div className="flex items-center justify-between text-[11px] pb-2 border-b border-white/10">
              <span className="font-bold tk-text tracking-wide">SIGNATURES BILL</span>
              <span className="text-[11px] font-mono tk-green flex items-center gap-1">
                <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-ping" aria-hidden="true" />
                <span>SYNCED</span>
              </span>
            </div>

            <div className="p-2.5 rounded-xl bg-[#1A1308] border border-amber-500/35 space-y-1">
              <div className="flex justify-between text-[11px] font-mono tk-amber">
                <span>INV #2026-8924</span>
                <span className="tk-text font-bold">₹48,650.00</span>
              </div>
              <p className="text-[11px] tk-text-2 truncate">Gujarat Textile Mills Ltd.</p>
              <div className="flex items-center gap-1 text-[11px] font-mono tk-green pt-1">
                <Printer className="w-3 h-3 tk-green" />
                <span>BT Thermal Print: 58mm / 80mm</span>
              </div>
            </div>

            <div className="flex items-center gap-2 p-2 rounded-lg bg-[#091826] border border-sky-500/35 text-[11px] font-mono tk-sky">
              <Cloud className="w-4 h-4 tk-sky shrink-0" />
              <div className="flex-1 truncate">
                <div className="tk-text font-semibold">Google Drive Sync</div>
                <div className="text-[10px] tk-muted">Zero-Knowledge Private Snapshot</div>
              </div>
            </div>
          </div>
        </div>

        {/* Orbiting Tech Chips */}
        <div className="flex flex-wrap gap-2 mt-4 pt-3 border-t border-emerald-500/20 text-[11px] font-mono">
          <span className="px-2.5 py-0.5 rounded-full tk-badge-green flex items-center gap-1">
            <span className="w-1.5 h-1.5 rounded-full bg-emerald-500" aria-hidden="true" />
            <span>Android 16 • Target SDK 36</span>
          </span>
          <span className="px-2.5 py-0.5 rounded-full tk-badge-amber">
            Kotlin 2.0 • Jetpack Compose
          </span>
          <span className="px-2.5 py-0.5 rounded-full tk-badge-sky">
            60 FPS Touch Physics
          </span>
        </div>

      </div>
    </div>
  );
};

/* =========================================================================
   03. STEP 03 HOLOGRAPHIC ARTIFACT: 3D WINDOWS DESKTOP ERP & SQLITE DB CYLINDERS
   "WINDOWS APPS KA DB KA HEAVY MST FLAT SPACE" with < 0.8ms SQLite Latency
   ========================================================================= */
const HologramWindowsDesktopDB: React.FC = () => {
  return (
    <div className="relative group perspective-1000">
      <div className="card-3d-left relative p-6 sm:p-7 rounded-2xl tk-surface backdrop-blur-xl border border-sky-500/35 hologram-cyan">
        
        {/* Windows Window Header */}
        <div className="flex items-center justify-between pb-3 border-b border-sky-500/20 mb-4">
          <div className="flex items-center gap-2">
            <Monitor className="w-4 h-4 tk-sky" />
            <span className="font-mono text-xs tracking-wider tk-sky uppercase font-semibold">
              WINDOWS ERP // C# .NET 8.0
            </span>
          </div>
          <div className="flex items-center gap-1.5" aria-hidden="true">
            <span className="w-2.5 h-2.5 rounded-sm bg-slate-500" />
            <span className="w-2.5 h-2.5 rounded-sm bg-slate-500" />
            <span className="w-2.5 h-2.5 rounded-sm bg-red-500/80" />
          </div>
        </div>

        {/* Windows ERP UI Split with Stacked Glowing SQLite Database Cylinders (Option B dark terminal pane) */}
        <div data-surface="dark" className="theme-preserve-dark grid grid-cols-1 sm:grid-cols-2 gap-3 p-3 rounded-xl bg-[#070B12] border border-sky-500/25">
          
          {/* Left: Live GST Billing Records */}
          <div className="space-y-2 font-mono text-[11px]">
            <div className="tk-sky font-bold flex items-center justify-between pb-1 border-b border-white/10">
              <span>GST BILLING ENGINE</span>
              <span className="text-[10px] tk-green">&lt; 150ms PRINT</span>
            </div>
            <div className="space-y-1 tk-text-2">
              <div className="flex justify-between bg-white/5 p-1 rounded">
                <span>01. Cotton Yarn 40s</span>
                <span className="tk-text">₹18,500</span>
              </div>
              <div className="flex justify-between bg-white/5 p-1 rounded">
                <span>02. Spun Poly Blend</span>
                <span className="tk-text">₹12,300</span>
              </div>
              <div className="flex justify-between tk-sky font-bold pt-1 border-t border-white/10">
                <span>GST (18%) + NET:</span>
                <span className="tk-text font-mono">₹36,344.00</span>
              </div>
            </div>
          </div>

          {/* Right: Heavy 3D Glowing SQLite DB Cylinders */}
          <div className="flex flex-col items-center justify-center p-3 rounded-lg bg-[#081523] border border-sky-500/35 space-y-1.5">
            <div className="flex items-center gap-1.5 text-xs font-mono tk-sky font-bold">
              <Database className="w-4 h-4 tk-sky shrink-0" />
              <span>SQLITE 3.45 WAL</span>
            </div>

            {/* 3D Stacked Disk 1 */}
            <div className="w-full py-1 px-2 rounded-md bg-[#0B2239] border border-sky-400/45 flex items-center justify-between text-[11px] font-mono tk-text shadow-[0_0_15px_rgba(56,189,248,0.18)]">
              <span>● ACID STORAGE</span>
              <span className="tk-green font-bold">&lt; 0.8ms</span>
            </div>

            {/* 3D Stacked Disk 2 */}
            <div className="w-full py-1 px-2 rounded-md bg-[#0B2239] border border-sky-400/45 flex items-center justify-between text-[11px] font-mono tk-text shadow-[0_0_15px_rgba(56,189,248,0.18)]">
              <span>● IMMUTABLE LEDGER</span>
              <span className="tk-sky font-semibold">WAL-Mode</span>
            </div>

            <div className="w-full py-1 px-2 rounded-md bg-[#0B2239] border border-sky-400/45 flex items-center justify-between text-[11px] font-mono tk-text shadow-[0_0_15px_rgba(56,189,248,0.18)]">
              <span>● PBKDF2 100k</span>
              <span className="tk-amber font-semibold">SHA-256</span>
            </div>
          </div>

        </div>

        {/* Orbiting Tech Badges */}
        <div className="flex flex-wrap gap-2 mt-4 pt-3 border-t border-sky-500/20 text-[11px] font-mono">
          <span className="px-2.5 py-0.5 rounded-full tk-badge-sky">
            🖥️ Windows 11/10 Native x64
          </span>
          <span className="px-2.5 py-0.5 rounded-full tk-badge-green">
            ⚡ 100% Offline-First DB
          </span>
          <span className="px-2.5 py-0.5 rounded-full tk-badge-amber">
            🔒 Hardware PBKDF2 Vault
          </span>
        </div>

      </div>
    </div>
  );
};

/* =========================================================================
   04. STEP 04 HOLOGRAPHIC ARTIFACT: 3D KINETIC GYROSCOPE & 60 FPS ACCELERATOR
   "S TOM'S ANIMATION — KINETIC MOTION & FLUID SHADERS"
   ========================================================================= */
const HologramKineticGyroscope: React.FC = () => {
  return (
    <div className="relative group perspective-1000">
      <div className="card-3d-right relative p-6 sm:p-7 rounded-2xl tk-surface backdrop-blur-xl border border-sky-500/35 hologram-cyan">
        
        {/* Header */}
        <div className="flex items-center justify-between pb-4 border-b border-sky-500/20 mb-4">
          <div className="flex items-center gap-2">
            <Orbit className="w-4 h-4 tk-sky" />
            <span className="font-mono text-xs tracking-wider tk-sky uppercase font-semibold">
              KINETIC PHYSICS // 60 FPS RUNTIME
            </span>
          </div>
          <span className="text-[11px] font-mono px-2 py-0.5 rounded tk-badge-sky font-bold">
            ZERO DROP FRAMES
          </span>
        </div>

        {/* 3D Concentric Gyroscope Visualization */}
        <div className="relative h-44 flex items-center justify-center rounded-xl tk-pill border border-sky-500/25 overflow-hidden">
          <div className="absolute w-36 h-36 rounded-full border-2 border-amber-500/45 animate-spin-slow" />
          <div className="absolute w-28 h-28 rounded-full border-2 border-sky-500/45 animate-spin-reverse" />
          <div className="absolute w-20 h-20 rounded-full border-2 border-emerald-500/45 animate-spin-slow" />
          
          <div className="relative z-10 w-10 h-10 rounded-full tk-btn-primary flex items-center justify-center shadow-[0_0_30px_rgba(56,189,248,0.5)]">
            <Zap className="w-5 h-5" />
          </div>
        </div>

        {/* Telemetry Diagnostics HUD */}
        <div className="grid grid-cols-2 gap-2 mt-4 font-mono text-[11px]">
          <div className="p-2 rounded tk-pill border border-[var(--border-subtle)] space-y-0.5">
            <div className="tk-muted">FRAME BUDGET:</div>
            <div className="tk-green font-bold text-xs">16.6ms / 60 FPS</div>
          </div>
          <div className="p-2 rounded tk-pill border border-[var(--border-subtle)] space-y-0.5">
            <div className="tk-muted">GPU PIPELINE:</div>
            <div className="tk-sky font-bold text-xs">VULKAN / D3D12</div>
          </div>
        </div>

        {/* Floating Badges */}
        <div className="flex flex-wrap gap-2 mt-4 pt-3 border-t border-sky-500/20 text-[11px] font-mono">
          <span className="px-2.5 py-0.5 rounded-full tk-badge-sky">
            🌀 Cubic-Bezier Curves
          </span>
          <span className="px-2.5 py-0.5 rounded-full tk-badge-amber">
            ✨ Tactile Micro-Gestures
          </span>
        </div>

      </div>
    </div>
  );
};

const HologramCreationWorld: React.FC = () => {
  return (
    <div className="relative group perspective-1000">
      <div className="card-3d-left relative p-6 sm:p-7 rounded-2xl tk-surface backdrop-blur-xl border border-amber-500/40 hologram-amber">
        
        {/* Header */}
        <div className="flex items-center justify-between pb-4 border-b border-amber-500/20 mb-4">
          <div className="flex items-center gap-2">
            <Rocket className="w-4 h-4 tk-amber" />
            <span className="font-mono text-xs tracking-wider tk-amber uppercase font-semibold">
              CREATION WORLD // S TOM’S LAUNCHPAD
            </span>
          </div>
          <span className="text-[11px] font-mono px-2.5 py-0.5 rounded tk-badge-amber font-bold">
            PRODUCTION READY
          </span>
        </div>

        {/* Central Tri-Platform Ecosystem Monument */}
        <div className="p-4 rounded-xl tk-pill border border-amber-500/30 space-y-4 text-center">
          <div className="relative mx-auto w-16 h-16 rounded-2xl tk-btn-gold flex items-center justify-center shadow-[0_0_30px_rgba(245,158,11,0.55)]">
            <span className="font-grotesk font-black text-lg tracking-wider">
              S·T
            </span>
          </div>

          <div>
            <h4 className="font-grotesk font-black text-lg tk-text tracking-wide">
              S TOM’S CREATION WORLD
            </h4>
            <p className="font-mono text-xs tk-amber font-semibold">
              "THINK IT. BUILD IT." — REAL COMMERCIAL SOFTWARE
            </p>
          </div>

          <div className="grid grid-cols-3 gap-2 font-mono text-[11px] pt-2 border-t border-[var(--border-subtle)]">
            <div className="p-2 rounded tk-badge-green">
              <Smartphone className="w-3.5 h-3.5 mx-auto mb-1 tk-green" />
              <span>Android App</span>
            </div>
            <div className="p-2 rounded tk-badge-amber">
              <Cloud className="w-3.5 h-3.5 mx-auto mb-1 tk-amber" />
              <span>Drive Sync</span>
            </div>
            <div className="p-2 rounded tk-badge-sky">
              <Monitor className="w-3.5 h-3.5 mx-auto mb-1 tk-sky" />
              <span>Windows ERP</span>
            </div>
          </div>
        </div>

        {/* Production Release Badges */}
        <div className="flex flex-wrap gap-2 mt-4 pt-3 border-t border-amber-500/20 text-[11px] font-mono">
          <span className="px-2.5 py-0.5 rounded-full tk-badge-green">
            🏆 Google Play Console Ready
          </span>
          <span className="px-2.5 py-0.5 rounded-full tk-badge-amber">
            ⚡ 100% Offline-First Zero Downtime
          </span>
          <span className="px-2.5 py-0.5 rounded-full tk-badge-sky">
            🌐 Multi-Platform Suite
          </span>
        </div>

      </div>
    </div>
  );
};
