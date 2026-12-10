import React from 'react';
import {
  Zap,
  ArrowRight,
  FileText,
  Users,
  Search,
  Package,
  ShieldCheck,
  Layers,
  Printer,
} from 'lucide-react';
import { RollingText } from '../ui/RollingText';
import { Spatial3DCard } from '../ui/Spatial3DCard';

interface CosmicDemoPortalProps {
  onLaunchDemo: () => void;
  onNavigate: (path: string) => void;
}

export const CosmicDemoPortal: React.FC<CosmicDemoPortalProps> = ({
  onLaunchDemo,
  onNavigate,
}) => {
  const features = [
    {
      icon: FileText,
      title: 'GST Billing & Tax Engine',
      desc: 'Auto CGST/SGST/IGST breakdown, inclusive/exclusive GST toggle, line discounts, and instant thermal receipt preview.',
      accent: 'amber' as const,
      iconClass: 'tk-badge-amber',
    },
    {
      icon: Users,
      title: 'Factory EMS & Payroll',
      desc: 'Monthly & daily wage cycles, automatic cash advance deductions, and editable absent penalty adjustments.',
      accent: 'sky' as const,
      iconClass: 'tk-badge-sky',
    },
    {
      icon: Search,
      title: 'Ctrl+K & Hindu Panchang',
      desc: 'Lightning command palette with verified 2026–2040 Indian festivals & Surat Textile Market trading holidays.',
      accent: 'emerald' as const,
      iconClass: 'tk-badge-green',
    },
    {
      icon: Package,
      title: 'Stock & Party Ledgers',
      desc: 'Low-stock alerts, multi-unit KG/PCS pricing, opening balances, credit terms, and GSTIN verification lookup.',
      accent: 'indigo' as const,
      iconClass: 'tk-badge-purple',
    },
  ];

  return (
    <section
      id="demo-portal"
      className="relative w-full py-16 sm:py-24 px-4 sm:px-8 lg:px-12 overflow-hidden bg-transparent select-none max-w-full"
    >
      <div className="relative z-10 max-w-7xl mx-auto rounded-3xl tk-surface backdrop-blur-2xl border border-amber-500/30 p-6 sm:p-10 lg:p-14 shadow-[0_25px_80px_rgba(0,0,0,0.28)] overflow-hidden">
        {/* Subtle Ambient Glow */}
        <div className="theme-ambient-amber-glow pointer-events-none absolute -top-24 left-1/2 -translate-x-1/2 w-3/4 h-48 bg-amber-500/10 blur-3xl rounded-full" />

        {/* Top Status Header */}
        <div className="flex flex-wrap items-center justify-between gap-4 mb-8 pb-6 border-b border-[var(--border-subtle)]">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full tk-badge-amber font-mono text-xs tracking-wider uppercase">
            <span className="w-2 h-2 rounded-full bg-amber-500 animate-ping" aria-hidden="true" />
            <span>ENTERPRISE SANDBOX // 0MS OFFLINE-FIRST KERNEL</span>
          </div>

          <div className="flex items-center gap-2 text-xs font-mono tk-muted">
            <span className="flex items-center gap-1.5 tk-green font-bold">
              <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" aria-hidden="true" />
              <span>LIVE SIMULATOR ACTIVE</span>
            </span>
            <span aria-hidden="true">•</span>
            <span className="tk-amber-soft font-semibold">VERIFIED DESKTOP V1</span>
          </div>
        </div>

        {/* Center Headline */}
        <div className="text-center max-w-3xl mx-auto space-y-4 mb-12">
          <h2 className="font-grotesk font-black text-3xl sm:text-5xl lg:text-6xl tk-text tracking-tight uppercase leading-[1.06]">
            Step Inside The{' '}
            <span className="tk-gold-grad">
              0ms Live Engine
            </span>
          </h2>
          <p className="tk-text-2 text-sm sm:text-base leading-relaxed font-normal max-w-2xl mx-auto">
            Experience the official desktop billing software right inside your browser. No installation or registration needed. Test real offline GST billing, barcode scanning, party rates, factory EMS payroll, and instant thermal printing.
          </p>
        </div>

        {/* 4 Interactive 3D Feature Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-5 mb-10">
          {features.map((f, idx) => {
            const Icon = f.icon;
            return (
              <Spatial3DCard
                key={idx}
                accent={f.accent}
                tiltIntensity={6}
                className="p-5 sm:p-6 tk-pill"
              >
                <div
                  className={`w-11 h-11 rounded-xl flex items-center justify-center mb-4 ${f.iconClass}`}
                >
                  <Icon className="w-5 h-5" />
                </div>
                <h3 className="font-grotesk font-bold text-sm sm:text-base tk-text mb-2 uppercase tracking-wide">
                  {f.title}
                </h3>
                <p className="tk-muted text-[13px] leading-relaxed">{f.desc}</p>
              </Spatial3DCard>
            );
          })}
        </div>

        {/* Action Bar */}
        <div className="flex flex-col sm:flex-row items-center justify-center gap-4 pt-2">
          <button
            onClick={onLaunchDemo}
            className="group relative w-full sm:w-auto inline-flex items-center justify-center gap-3 px-8 sm:px-10 py-4 rounded-full tk-btn-gold font-grotesk font-black text-xs sm:text-sm tracking-wider uppercase shadow-[0_0_40px_rgba(245,158,11,0.45)] hover:shadow-[0_0_60px_rgba(245,158,11,0.85)] hover:scale-[1.03] active:scale-[0.98] transition-all duration-300 border border-amber-300 cursor-pointer overflow-hidden"
          >
            <div className="absolute inset-0 opacity-20 pointer-events-none bg-[radial-gradient(#000_1.5px,transparent_1.5px)] [background-size:6px_6px] animate-halftone" />
            <Zap className="w-4 h-4 fill-current animate-pulse shrink-0" />
            <span className="hidden sm:inline">
              <RollingText text="LAUNCH LIVE ERP SIMULATOR (SANDBOX)" charClassName="font-black" />
            </span>
            <span className="sm:hidden font-black">LAUNCH LIVE SIMULATOR</span>
            <ArrowRight className="w-4 h-4 group-hover:translate-x-1.5 transition-transform shrink-0" />
          </button>

          <button
            onClick={() => onNavigate('/product')}
            className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-4 rounded-full tk-btn-secondary font-grotesk font-bold text-xs sm:text-sm transition-all cursor-pointer"
          >
            <Layers className="w-4 h-4 tk-amber" />
            <RollingText text="Explore Product Architecture" charClassName="font-bold" />
          </button>
        </div>

        {/* Micro Credibility Notes */}
        <div className="flex flex-wrap items-center justify-center gap-x-6 gap-y-2 text-[11px] font-mono tk-muted pt-8 mt-8 border-t border-[var(--border-subtle)] text-center">
          <span className="flex items-center gap-1.5">
            <ShieldCheck className="w-3.5 h-3.5 tk-green" />
            <span>100% Free Sandbox • No Sign-up Required</span>
          </span>
          <span className="flex items-center gap-1.5">
            <span className="w-1.5 h-1.5 rounded-full bg-amber-500" aria-hidden="true" />
            <span>Zero-Latency SQLite 3.45 Speed</span>
          </span>
          <span className="flex items-center gap-1.5">
            <Printer className="w-3.5 h-3.5 tk-amber" />
            <span>Full A4 &amp; Thermal 80mm Print Blit</span>
          </span>
        </div>
      </div>
    </section>
  );
};
