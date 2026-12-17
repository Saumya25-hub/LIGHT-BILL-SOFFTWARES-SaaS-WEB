import React, { useState } from 'react';
import { ArrowRight, Sparkles, CheckCircle2 } from 'lucide-react';
import { Spatial3DCard } from '../ui/Spatial3DCard';

interface SoftwareSuiteListBoxProps {
  onNavigate: (path: string) => void;
  onLaunchDemo?: () => void;
}

export const SoftwareSuiteListBox: React.FC<SoftwareSuiteListBoxProps> = ({
  onNavigate,
  onLaunchDemo,
}) => {
  const [selectedSoftware, setSelectedSoftware] = useState<'erp' | 'pharma' | '8pm' | 'restaurant' | 'gym' | 'multicounter'>('erp');

  const products = [
    {
      id: 'erp' as const,
      name: 'Signatures Light Bill ERP',
      shortName: 'Full Business ERP',
      tagline: 'Comprehensive Offline-First Billing, 1-Click CA GST Send & Multi-Company ERP',
      icon: '🧾',
      status: 'v2.2.9 Latest Release',
      statusColor: 'tk-badge-sky',
      description:
        'Engineered for textile manufacturers, wholesale traders, and retail chains. Features 1-Click Send to CA (GSTR-1/2B/3B JSON + Excel via Gmail/Outlook OAuth), Legacy ERP XML Migration, Loom floor monitoring, Taka roll cutter & sales picker, selective multi-company sync, statutory E-Way bills, and air-gapped SQLite vault.',
      highlights: [
        '1-Click Send to CA (GSTR-1 / 2B / 3B)',
        'Legacy ERP -> SBV1 XML Migration',
        'Weaving Mill & Floor-to-Sales Taka Picker',
        'Selective Multi-Company Sync & E-Way',
      ],
      primaryActionLabel: 'Explore ERP Capabilities ➜',
      primaryAction: () => onNavigate('/product'),
      secondaryActionLabel: 'Launch Simulator',
      secondaryAction: () => (onLaunchDemo ? onLaunchDemo() : onNavigate('/demo')),
      previewImage: '/assets/desktop-sales-invoice.png',
      previewTitle: 'Signatures Light Bill ERP',
      previewSub: 'Explore Enterprise Billing & E-Way Dispatch ➜',
    },
    {
      id: 'pharma' as const,
      name: 'SBV1 Medical Pharmacy & Pharma Distributor ERP',
      shortName: 'Pharma & Medical',
      tagline: 'Batch FEFO, Per-Batch PTS/PTR/MRP, DL 20B/21B, ATMS Staff Login & Option A LAN',
      icon: '💊',
      status: 'v8.8.8 Pharma',
      statusColor: 'tk-badge-sky',
      description:
        'Purpose-built for medical shops and wholesale pharma distributors inside SBV1. Manages Salt, Company, Packing (Tabs/Strip), Schedule H/H-1/Narcotics flags, per-batch PTS/PTR/MRP/Cost, strict FEFO expiry blocking, Main + Cold Storage (2–8°C) + Dump Expiry godowns, ATMS staff audit with EMS auto-attendance, and 7 built-in Pharma compliance reports.',
      highlights: [
        'Strict FEFO & Expired Batch Block',
        'DL 20B / 21B / FSSAI + Batch Print',
        'ATMS Staff Login + EMS Auto-Attendance',
        'Cold Storage (2–8°C) & Dump Returns',
      ],
      primaryActionLabel: 'Explore Pharma ERP Page ➜',
      primaryAction: () => onNavigate('/pharma'),
      secondaryActionLabel: 'Start 35-Day Trial',
      secondaryAction: () => onNavigate('/download'),
      previewImage: '/assets/desktop-sales-invoice.png',
      previewTitle: 'SBV1 Pharma Edition',
      previewSub: 'Explore Batch FEFO, ATMS & Reports ➜',
    },
    {
      id: '8pm' as const,
      name: '8 PM Pool & Snooker Club Management',
      shortName: '8PM Pool Club',
      tagline: 'Precision Table Timers, LP Tournament & Club Member Ledger',
      icon: '🎱',
      status: 'v2.3 Pro New Release',
      statusColor: 'tk-badge-green',
      description:
        'Tailor-made for billiards, pool, and snooker clubs. Eliminates table disputes with live per-minute or hourly clocks, 1v1 to 3v3 loser-pays tournament matching, member dues ledger, and instant WhatsApp receipts.',
      highlights: [
        'Dual Billing Engine (Hourly & Per-Minute)',
        '1v1 to 3v3 Loser-Pays Settlement',
        'Digital Member Ledger & WhatsApp Dues',
        'Offline DEV-TOOL Support Recovery',
      ],
      primaryActionLabel: 'Open 8 PM Club Web ➜',
      primaryAction: () => onNavigate('/8pm'),
      secondaryActionLabel: 'Special Price: ₹399/mo',
      secondaryAction: () => onNavigate('/8pm'),
      previewImage: '/assets/8pm_hero_bg.png',
      previewTitle: '8 PM Club Edition',
      previewSub: 'Dedicated 3D VIP Club Portal ➜',
    },
    {
      id: 'restaurant' as const,
      name: 'Restaurant & Hotel OS (3-Screen Sync)',
      shortName: 'Restaurant & Hotel',
      tagline: 'Zero-Trust Local LAN Sync: POS Counter + Mobile Waiter + Kitchen KDS',
      icon: '🍽️',
      status: '3-Screen Mesh',
      statusColor: 'tk-badge-sky',
      description:
        'Built for cafes, dine-in restaurants, and hotels. Features real-time interactive table occupancy floor map, zero-trust LAN KDS kitchen sync without internet, multi-round KOTs, and 3-way split billing (Cash, UPI, Card).',
      highlights: [
        'Live Table Occupancy Grid (Green/Red/Yellow)',
        'Zero-Trust Local KDS Kitchen Display',
        'Mobile Waiter Order Taking on LAN',
        'Split Payments & Multi-Round KOTs',
      ],
      primaryActionLabel: 'Open Restaurant OS ➜',
      primaryAction: () => onNavigate('/restaurant'),
      secondaryActionLabel: 'Interactive KDS Demo',
      secondaryAction: () => onNavigate('/restaurant'),
      previewImage: '/assets/surat_night_trails.png',
      previewTitle: 'Restaurant & Hotel OS',
      previewSub: 'Explore POS + Mobile + KDS Sync ➜',
    },
    {
      id: 'gym' as const,
      name: 'ONYX GYM — Elite Fitness Club OS',
      shortName: 'ONYX Gym App',
      tagline: 'Algorithmic Macro Diet Builder, Recurring Subscriptions & WhatsApp Invoicing',
      icon: '🏋️‍♂️',
      status: 'v1.0 Pro Release',
      statusColor: 'tk-badge-amber',
      description:
        'Engineered for fitness center owners and personal trainers. Features offline-first Room SQLite architecture, algorithmic vegetarian & non-veg macro diet creator (BMR/TDEE calculation), 1, 3, 6, 12-month memberships, body measurement tracking, and 1-tap WhatsApp PDF invoice dispatch.',
      highlights: [
        'Algorithmic BMR & Macro Diet Engine',
        '1, 3, 6 & 12 Month Membership Tiers',
        'Chest, Arms & Waist Body Progression',
        '1-Tap WhatsApp Invoicing & 4-Digit PIN Vault',
      ],
      primaryActionLabel: 'Open ONYX GYM Portal ➜',
      primaryAction: () => onNavigate('/onyx-gym'),
      secondaryActionLabel: 'Watch 60FPS Video (₹499/mo)',
      secondaryAction: () => onNavigate('/onyx-gym'),
      previewImage: '/assets/onyx_gym/hero_bg.jpg',
      previewTitle: 'ONYX GYM OS',
      previewSub: 'Click here to enter ONYX GYM portal ➜',
    },
    {
      id: 'multicounter' as const,
      name: '2-Counter Store LAN Sync Engine',
      shortName: '2-Counter Sync',
      tagline: '1 Shop 2 Counter PCs — Real-Time Local Master-Satellite Sync',
      icon: '🖥️',
      status: 'LAN Zero-Lag',
      statusColor: 'tk-badge-purple',
      description:
        'Run two billing PCs simultaneously inside your shop. PC A runs INV-A series and PC B runs INV-B series without locking or collision. Live master catalog updates sync in under 1ms across local WiFi/LAN.',
      highlights: [
        'Collision-Free Series (INV-A & INV-B)',
        'Master Catalog Live Push in < 1ms',
        'Consolidated Store Daily Revenue',
        '100% Offline — No Internet Required',
      ],
      primaryActionLabel: 'Explore 2-Counter Tour ➜',
      primaryAction: () => onNavigate('/multi-counter'),
      secondaryActionLabel: 'Launch Simulator',
      secondaryAction: () => (onLaunchDemo ? onLaunchDemo() : onNavigate('/demo')),
      previewImage: '/assets/desktop-dashboard-dark.png',
      previewTitle: '2-Counter Store Sync',
      previewSub: 'Explore Dual-Counter LAN Sync ➜',
    },
  ];

  const current = products.find((p) => p.id === selectedSoftware) || products[0];

  return (
    <section className="relative z-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 sm:py-24">
      
      {/* Container Frame with Golden Ornaments */}
      <div className="relative rounded-3xl tk-surface border border-amber-500/30 p-5 sm:p-10 shadow-[0_20px_60px_rgba(0,0,0,0.22)] overflow-hidden">
        
        {/* Ambient Top Glow */}
        <div className="theme-ambient-amber-glow absolute top-0 left-1/2 -translate-x-1/2 w-3/4 h-28 bg-gradient-to-b from-amber-500/10 via-emerald-500/5 to-transparent blur-3xl pointer-events-none" />

        {/* Section Header */}
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8 pb-6 border-b border-[var(--border-subtle)]">
          <div>
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full tk-badge-amber text-xs font-bold uppercase tracking-wider mb-2">
              <Sparkles className="w-3.5 h-3.5" />
              <span>STOMS Commercial Software Suite</span>
            </div>
            <h2 className="text-2xl sm:text-4xl font-black tk-text tracking-tight uppercase">
              Select Your Industry Software
            </h2>
          </div>
          <p className="text-[13px] sm:text-sm tk-muted max-w-md">
            Click on any software below to switch workspaces and view specialized product capabilities.
          </p>
        </div>

        {/* The 6 Software Tabs / List Box Header (STOMS Multi-Console) */}
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-2 sm:gap-3 mb-8">
          {products.map((item) => {
            const isSelected = selectedSoftware === item.id;

            return (
              <button
                key={item.id}
                onClick={() => setSelectedSoftware(item.id)}
                className={`relative flex items-center gap-2.5 p-3 sm:p-4 rounded-2xl border text-left transition-all duration-300 cursor-pointer select-none ${
                  isSelected
                    ? item.id === '8pm'
                      ? 'tk-surface border-emerald-500/80 shadow-[0_0_25px_rgba(16,185,129,0.24)] scale-[1.02]'
                      : item.id === 'restaurant' || item.id === 'pharma'
                      ? 'tk-surface border-sky-500/80 shadow-[0_0_25px_rgba(14,165,233,0.24)] scale-[1.02]'
                      : item.id === 'multicounter'
                      ? 'tk-surface border-indigo-500/80 shadow-[0_0_25px_rgba(99,102,241,0.24)] scale-[1.02]'
                      : 'tk-surface border-amber-500/80 shadow-[0_0_25px_rgba(245,158,11,0.24)] scale-[1.02]'
                    : 'tk-pill border-[var(--border-subtle)] hover:border-[var(--border-strong)]'
                }`}
              >
                <div className="text-2xl sm:text-3xl shrink-0 p-1.5 rounded-xl tk-surface border border-[var(--border-subtle)]">
                  {item.icon}
                </div>

                <div className="min-w-0 flex-1">
                  <div className="flex items-center gap-1.5">
                    <span className="font-bold text-xs sm:text-sm tk-text truncate">
                      {item.shortName}
                    </span>
                  </div>
                  <span
                    className={`inline-block text-[11px] font-bold px-2 py-0.5 rounded mt-1 ${item.statusColor}`}
                  >
                    {item.status}
                  </span>
                </div>

                {isSelected && (
                  <div
                    aria-hidden="true"
                    className={`w-2 h-2 rounded-full absolute top-3 right-3 animate-ping ${
                      item.id === '8pm' 
                        ? 'bg-emerald-500' 
                        : item.id === 'restaurant' || item.id === 'pharma'
                        ? 'bg-sky-500'
                        : item.id === 'multicounter'
                        ? 'bg-indigo-500'
                        : 'bg-amber-500'
                    }`}
                  />
                )}
              </button>
            );
          })}
        </div>

        {/* Selected Product Interactive Showcase Card */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-center p-5 sm:p-8 rounded-2xl tk-pill border border-[var(--border-subtle)]">
          
          {/* Left Details */}
          <div className="lg:col-span-7 space-y-4">
            <div className="flex flex-wrap items-center gap-2">
              <span className="text-2xl" aria-hidden="true">{current.icon}</span>
              <h3 className="text-xl sm:text-2xl font-black tk-text">
                {current.name}
              </h3>
              <span className={`text-[11px] font-bold px-2.5 py-0.5 rounded-full ${current.statusColor}`}>
                {current.status}
              </span>
            </div>

            <p className="text-sm font-medium tk-amber italic">
              "{current.tagline}"
            </p>

            <p className="text-[13px] sm:text-sm tk-text-2 leading-relaxed">
              {current.description}
            </p>

            {/* Highlights Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 pt-2">
              {current.highlights.map((h, i) => (
                <div key={i} className="flex items-center gap-2 text-[13px] tk-text-2">
                  <CheckCircle2
                    className={`w-4 h-4 shrink-0 ${
                      current.id === '8pm' 
                        ? 'tk-green' 
                        : current.id === 'restaurant' || current.id === 'pharma'
                        ? 'tk-sky'
                        : current.id === 'multicounter'
                        ? 'tk-indigo'
                        : 'tk-amber'
                    }`}
                  />
                  <span>{h}</span>
                </div>
              ))}
            </div>

            {/* Action Buttons */}
            <div className="flex flex-wrap items-center gap-3 pt-4">
              <button
                onClick={current.primaryAction}
                className={`flex items-center gap-2 px-6 py-3 rounded-xl font-black text-xs uppercase tracking-wider shadow-lg hover:scale-105 active:scale-95 transition-all cursor-pointer ${
                  current.id === '8pm'
                    ? 'tk-btn-emerald shadow-[0_0_25px_rgba(16,185,129,0.4)]'
                    : current.id === 'restaurant' || current.id === 'multicounter' || current.id === 'pharma'
                    ? 'tk-btn-primary shadow-[0_0_25px_rgba(14,165,233,0.4)]'
                    : 'tk-btn-gold shadow-[0_0_25px_rgba(245,158,11,0.4)]'
                }`}
              >
                <span>{current.primaryActionLabel}</span>
                <ArrowRight className="w-4 h-4" />
              </button>

              {current.secondaryAction && (
                <button
                  onClick={current.secondaryAction}
                  className="px-5 py-3 rounded-xl tk-btn-secondary font-semibold text-xs transition-colors cursor-pointer"
                >
                  {current.secondaryActionLabel}
                </button>
              )}
            </div>
          </div>

          {/* Right Visual Box (Interactive 3D Card — dark scrim photo caption) */}
          <div className="lg:col-span-5 flex justify-center w-full">
            <Spatial3DCard
              accent={
                current.id === '8pm'
                  ? 'emerald'
                  : current.id === 'restaurant' || current.id === 'pharma'
                  ? 'sky'
                  : current.id === 'multicounter'
                  ? 'indigo'
                  : 'amber'
              }
              tiltIntensity={7}
              onClick={current.primaryAction}
              className="w-full overflow-hidden cursor-pointer group p-2 tk-surface"
            >
              <div data-surface="dark" className="relative rounded-xl overflow-hidden theme-preserve-dark">
                <img
                  src={current.previewImage}
                  alt={current.previewTitle}
                  className="w-full h-56 sm:h-64 object-cover object-top group-hover:scale-105 transition-transform duration-500 filter brightness-[0.88]"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/95 via-black/75 to-transparent flex flex-col justify-end p-5">
                  <div className="flex items-center gap-2">
                    <span className="text-xl" aria-hidden="true">{current.icon}</span>
                    <span className="font-grotesk font-black text-lg tk-text">{current.previewTitle}</span>
                  </div>
                  <p className="text-xs font-mono tk-amber mt-1">
                    {current.previewSub}
                  </p>
                </div>
              </div>
            </Spatial3DCard>
          </div>

        </div>

      </div>
    </section>
  );
};
