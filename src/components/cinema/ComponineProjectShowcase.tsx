import React, { useState } from 'react';
import { ArrowRight, Zap } from 'lucide-react';
import { RollingText } from '../ui/RollingText';
import { Spatial3DCard } from '../ui/Spatial3DCard';

interface ProjectItem {
  id: string;
  category: string;
  title: string;
  tagline: string;
  description: string;
  badge: string;
  image: string;
  metrics: { label: string; value: string }[];
  actionLabel: string;
}

interface ComponineProjectShowcaseProps {
  onLaunchDemo?: () => void;
  onNavigate?: (path: string) => void;
}

export const ComponineProjectShowcase: React.FC<ComponineProjectShowcaseProps> = ({
  onLaunchDemo,
  onNavigate,
}) => {
  const [activeTab, setActiveTab] = useState<'all' | 'pharma' | '8pm' | 'sendtoca' | 'migration' | 'eway' | 'excelbulk' | 'billing' | 'aibill' | 'restaurant' | 'multicompany' | 'ems' | 'catalog' | 'panchang'>('all');

  const projects: ProjectItem[] = [
    {
      id: 'sendtoca',
      category: 'GST RETURNS & CA AUTOMATION',
      title: '📧 1-Click "Send to CA" (GSTR-1, GSTR-2B & GSTR-3B)',
      tagline: 'Auto-export GST Portal JSON + formatted Excel and email your CA via Gmail/Outlook in 1 click',
      description: 'Built for busy Indian business owners — zero technical SMTP setup needed. Connect Gmail or Outlook via 1-click browser sign-in (or simple App Password presets), click Send to CA on GSTR-1, GSTR-2/2B, or GSTR-3B, and deliver compliant JSON + formatted Excel workbooks straight to your Chartered Accountant with instant summary preview.',
      badge: 'NEW v2.2.9 FEATURE',
      image: '/assets/desktop-reports-hub.png',
      metrics: [
        { label: 'Bundle Export', value: 'JSON + Excel (.xlsx)' },
        { label: 'Direct Dispatch', value: 'Gmail & Outlook API' },
        { label: 'Zero-Config Mode', value: 'Mail App Fallback' },
      ],
      actionLabel: 'Explore CA Automation',
    },
    {
      id: 'migration',
      category: 'ZERO-LOSS DATA SWITCHOVER',
      title: '🔄 Legacy ERP → SBV1 A-to-Z XML Migration & Tally Pack',
      tagline: 'Bring every Party, Product, Sale, Purchase, Credit/Debit Note & Ledger into SBV1 cleanly',
      description: 'Switching from an older billing software? Drop your legacy folder (Access .mdb, DBF, SQLite, Excel, or SBV1 Full XML) and let the deterministic discovery engine migrate your entire accounting history cleanly — plus 1-Click Tally Prime XML CA Export Pack for effortless tax audits.',
      badge: 'NEW v2.2.9 ENGINE',
      image: '/assets/desktop-reports-hub.png',
      metrics: [
        { label: 'Scope Migrated', value: 'A-to-Z Full Ledger' },
        { label: 'Tally Bridge', value: 'XML Master + Vouchers' },
        { label: 'Data Integrity', value: '100% Air-Gapped' },
      ],
      actionLabel: 'Explore Migration Engine',
    },
    {
      id: '8pm',
      category: 'SPORTS & BILLIARD CLUB AUTOMATION',
      title: '🎱 8 PM Pool & Snooker Club Management Suite',
      tagline: 'Per-minute table timers, 1v1 to 3v3 loser-pays tournament engine & WhatsApp dues receipts',
      description: 'Engineered specifically for cue sports clubs to eliminate table timing disputes and streamline membership dues. Features live per-minute and hourly table clocks, 1v1 to 3v3 loser-pays tournament bracket settlements, digital credit ledger with direct WhatsApp billing, and DEV-TOOL offline recovery keys.',
      badge: 'v2.3 PRO RELEASE',
      image: '/assets/luxury_vip_pool_club_bg.jpg',
      metrics: [
        { label: 'Billing Engine', value: 'Per-Min / Hourly' },
        { label: 'Tournaments', value: '1v1 - 3v3 Loser-Pays' },
        { label: 'Club Database', value: 'Offline SQLite Vault' },
      ],
      actionLabel: 'Open 8 PM Club Web ➜',
    },
    {
      id: 'eway',
      category: 'GOVERNMENT COMPLIANCE & LOGISTICS',
      title: '🚚 BOS E-Way Bill & Dispatch Engine',
      tagline: 'Statutory Rule 138 validation, NIC JSON generation, WebView2 automation & batch dispatch',
      description: 'Fully automated E-Way Bill workflow for interstate & intrastate dispatches. Features statutory transport validation (distance, vehicle format, transporter ID), official NIC schema payload export, assisted portal automation via embedded WebView2, SHA-256 cryptographic PDF vault with tamper detection, 7-point financial reconciliation, and batch multi-invoice processing from Sales register.',
      badge: 'GOVERNMENT E-WAY ENGINE',
      image: '/assets/desktop-sales-invoice.png',
      metrics: [
        { label: 'Portal Engine', value: 'WebView2 Direct' },
        { label: 'Integrity Vault', value: 'SHA-256 Validated' },
        { label: 'Batch Dispatch', value: 'Multi-Invoice' },
      ],
      actionLabel: 'Explore E-Way Engine',
    },
    {
      id: 'excelbulk',
      category: 'DATA MIGRATION & BULK OPERATIONS',
      title: '📊 Universal Excel Bulk Import & Verification Engine',
      tagline: 'Standardized Excel templates, 2-step preview verification, and intelligent deduplication',
      description: 'Migrate thousands of customers, suppliers, and inventory products in seconds. Features standardized branded templates with human instruction rows, automatic template signature verification (SIGNATURES-BILL-TEMPLATE-V1), smart deduplication checking existing GST numbers and product names, and modern 2-step preview modals.',
      badge: 'BULK IMPORT ENGINE',
      image: '/assets/desktop-sales-invoice.png',
      metrics: [
        { label: 'Import Speed', value: '1,000+ rows/sec' },
        { label: 'Validation Mode', value: '2-Step Preview' },
        { label: 'Deduplication', value: 'GSTIN & Name Lock' },
      ],
      actionLabel: 'Explore Excel Import',
    },
    {
      id: 'aibill',
      category: 'AI SCANNING & PURCHASE AUTOMATION',
      title: '⚡ AI Purchase Bill Import & Deterministic OCR Engine',
      tagline: 'Upload vendor bills (PDF or photo) — AI reads, C# engine decides & validates math',
      description: 'Zero manual data entry for vendor purchases. Features high-speed structured vision OCR, Mod-36 GSTIN checksum verification, anti-collision Purchase vs Sale intent check, 5 pluggable Indian GST math recipes, automatic party & product fuzzy matching, and a side-by-side human review approval screen before posting to stock and ledger.',
      badge: 'AI + C# MATH ENGINE',
      image: '/assets/desktop-sales-invoice.png',
      metrics: [
        { label: 'OCR Extraction', value: '< 2.5s Flash' },
        { label: 'Math Validation', value: '5 GST Recipes' },
        { label: 'Human Review', value: '100% Side-by-Side' },
      ],
      actionLabel: 'Launch In Simulator',
    },
    {
      id: 'pharma',
      category: 'MEDICAL PHARMACY & DISTRIBUTOR',
      title: 'SBV1 Pharma ERP — Batch FEFO, DL 20B/21B & ATMS',
      tagline: 'Per-batch PTS/PTR/MRP pricing, expiry blocking, Cold Storage (2–8°C) & staff audit',
      description: 'Dedicated modes for Medical Retail (Trader) and Wholesale Pharma Distributor. Manages Salt, Company, Packing, Schedule H/H-1/Narcotics, atomic FEFO billing, Dump Expiry returns, 22-column Pharma Excel import, ATMS multi-staff login with EMS auto-attendance, and Option A Host-Client LAN.',
      badge: 'v8.8.8 PHARMA',
      image: '/assets/desktop-sales-invoice.png',
      metrics: [
        { label: 'Batch Engine', value: 'Strict FEFO' },
        { label: 'Staff & Audit', value: 'ATMS + EMS Sync' },
        { label: 'GST Core', value: '0% Impact Verified' },
      ],
      actionLabel: 'Open Pharma Overview',
    },
    {
      id: 'billing',
      category: 'ENTERPRISE ERP CORE',
      title: 'Smart GST Invoicing & 80mm Thermal Engine',
      tagline: 'Instant 0ms calculation with inclusive/exclusive tax blit & e-way bill readiness',
      description: 'Engineered specifically for Indian textile markets and wholesale traders. Supports lightning-fast keyboard shortcuts (Ctrl+K, F2 Party, F3 Product), dual barcode scanning, and instant dual-print thermal receipts.',
      badge: '0ms LATENCY',
      image: '/assets/desktop-sales-invoice.png',
      metrics: [
        { label: 'Calculation Latency', value: '< 1ms' },
        { label: 'Thermal Print Blit', value: '80mm / 3 inch' },
        { label: 'Compliance', value: 'GSTN 2026 Ready' },
      ],
      actionLabel: 'Launch In Simulator',
    },
    {
      id: 'restaurant',
      category: 'HOSPITALITY & FOOD SERVICE',
      title: 'Restaurant Counter POS & Zero-Trust LAN KDS',
      tagline: 'Interactive live table occupancy map, multi-round KOTs, and zero-latency kitchen sync',
      description: 'Engineered for dine-in restaurants, cafes, and food courts. Features interactive table status tiles (🟢 Available, 🔴 Occupied, 🟡 Cleaning), 3-way split payments (Cash + UPI + Card), and zero-trust LAN sync with Kitchen Display Terminals over local Kestrel without requiring internet.',
      badge: 'LAN MESH KDS',
      image: '/assets/desktop-sales-invoice.png',
      metrics: [
        { label: 'LAN Latency', value: '< 2ms Local' },
        { label: 'Table Fleet', value: 'Interactive Map' },
        { label: 'Kitchen Sync', value: 'Zero-Trust KDS' },
      ],
      actionLabel: 'Launch In Simulator',
    },
    {
      id: 'multicompany',
      category: 'ENTERPRISE MULTI-TENANCY',
      title: 'Multi-Company Architecture & Universal Master Sync',
      tagline: 'Database-per-company sandboxing with real-time cross-company catalog synchronization',
      description: 'Run multiple firms, sister companies, and branch accounts from a single desktop instance. Modern onboarding wizard automatically detects state GST codes. With Universal Master Sync enabled, adding a product or party in one company automatically syncs across all sister firms, while physical stock, invoices, and accounting ledgers remain 100% strictly air-gapped.',
      badge: 'UNIVERSAL MASTER SYNC',
      image: '/assets/desktop-dashboard-dark.png',
      metrics: [
        { label: 'Master Sync', value: 'Real-Time Auto' },
        { label: 'Stock & Ledgers', value: '100% Isolated' },
        { label: 'Company Switcher', value: 'Instant 0ms' },
      ],
      actionLabel: 'Explore Master Sync',
    },
    {
      id: 'ems',
      category: 'FACTORY & WORKFORCE',
      title: 'Employee Management & Karigar Payroll Cycle',
      tagline: 'Complete piece-rate job slip tracking and automated salary settlements',
      description: 'Built for Surat & Ahmedabad textile processing units. Seamlessly logs daily production, job cards, advance loans, and monthly deductions with instant PDF pay-slips.',
      badge: 'PAYROLL READY',
      image: '/assets/desktop-reports-hub.png',
      metrics: [
        { label: 'Workforce Scale', value: 'Up to 5,000' },
        { label: 'Settlement Engine', value: 'Instant One-Click' },
        { label: 'Offline Sync', value: '100% Air-Gapped' },
      ],
      actionLabel: 'Test EMS In Demo',
    },
    {
      id: 'panchang',
      category: 'TRADING ALMANAC',
      title: 'Hindu Panchang & Festival Calendar (2026–2040)',
      tagline: '15-Year astronomical Tithi, Muhurat, and bank holiday engine',
      description: 'Integrates local Indian business cycles directly into your billing workflow. Know upcoming market closure holidays, Diwali Muhurat billings, and auspicious Vikram Samvat schedules.',
      badge: '2026-2040 EMBEDDED',
      image: '/assets/desktop-dashboard-dark.png',
      metrics: [
        { label: 'Coverage Span', value: '15 Full Years' },
        { label: 'Festivals Tracked', value: '250+ Holidays' },
        { label: 'Integration', value: 'Invoice Due Dates' },
      ],
      actionLabel: 'Inspect Calendar Engine',
    },
    {
      id: 'catalog',
      category: 'CREATIVE STUDIO',
      title: 'Catalog Studio — Wholesale Digital Lookbooks',
      tagline: 'Bespoke wholesale PDF brochures with automated product grids & QR codes',
      description: 'Design luxury seasonal product catalogs directly from your stock inventory. Auto-generate WhatsApp-ready PDF lookbooks with high-res product photos and wholesale pricing tables.',
      badge: 'STUDIO V1',
      image: '/assets/desktop-catalog-builder.png',
      metrics: [
        { label: 'PDF Export', value: '300 DPI Print' },
        { label: 'Share Format', value: '1-Tap WhatsApp' },
        { label: 'Branding', value: 'Custom Watermark' },
      ],
      actionLabel: 'Open Catalog Preview',
    },
  ];

  const filteredProjects = activeTab === 'all' 
    ? projects 
    : projects.filter(p => p.id === activeTab);

  return (
    <section id="works" className="relative w-full py-20 sm:py-28 bg-transparent tk-text select-none">
      
      {/* Background Ambience */}
      <div 
        className="theme-ambient-amber-glow absolute inset-0 pointer-events-none opacity-45"
        style={{
          background: 'var(--glow-amber)',
        }}
      />

      <div className="relative z-10 max-w-7xl mx-auto px-6 sm:px-10 lg:px-14">
        
        {/* Section Header */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10 sm:mb-14 border-b border-[var(--border-subtle)] pb-6 sm:pb-8">
          <div>
            <div className="flex items-center gap-2 text-xs font-mono tracking-[0.25em] tk-amber uppercase font-semibold mb-3">
              <span className="w-2 h-2 rounded-full bg-amber-500 animate-pulse" aria-hidden="true" />
              <span>FEATURED WORKS // PRODUCTION SUITE</span>
            </div>
            <h2 className="font-grotesk font-black text-2xl sm:text-4xl md:text-5xl lg:text-6xl uppercase tracking-tight tk-text leading-[1.08]">
              Engineered For Power. <br />
              <span className="tk-gold-grad glow-gold">
                Built For Real Business.
              </span>
            </h2>
          </div>

          {/* Module Filter Pills (Horizontally Scrollable on Mobile/Tablet with Smooth Scroll) */}
          <div className="w-full lg:w-auto overflow-x-auto scrollbar-none pb-1 pt-1 -mx-1 px-1">
            <div className="inline-flex items-center gap-1.5 p-1.5 rounded-2xl sm:rounded-full tk-surface backdrop-blur-xl border border-amber-500/35 whitespace-nowrap shadow-lg">
              {[
                { id: 'all', label: 'All Modules' },
                { id: 'pharma', label: '💊 Pharma ERP' },
                { id: 'sendtoca', label: '📧 Send to CA' },
                { id: 'migration', label: '🔄 XML Migration' },
                { id: 'eway', label: '🚚 E-Way Bill' },
                { id: 'excelbulk', label: '📊 Excel Import' },
                { id: 'aibill', label: '⚡ AI Bill Import' },
                { id: 'billing', label: 'GST Billing' },
                { id: 'restaurant', label: 'Restaurant POS' },
                { id: 'multicompany', label: 'Multi-Company' },
                { id: 'ems', label: 'Factory EMS' },
                { id: 'catalog', label: 'Catalog Studio' },
                { id: 'panchang', label: 'Panchang 2040' },
              ].map((tab) => (
                <button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id as any)}
                  className={`group px-3 py-1.5 rounded-xl sm:rounded-full text-xs font-grotesk tracking-wide transition-all cursor-pointer ${
                    activeTab === tab.id
                      ? 'tk-btn-gold shadow-[0_0_15px_rgba(245,158,11,0.45)]'
                      : 'tk-muted hover:tk-text hover:bg-[var(--bg-pill)] font-medium'
                  }`}
                >
                  <RollingText text={tab.label} charClassName={activeTab === tab.id ? 'font-black' : 'font-medium'} />
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Project Grid with Interactive 3D Spatial Cards */}
        <div className="space-y-10 sm:space-y-14">
          {filteredProjects.map((project) => (
            <Spatial3DCard
              key={project.id}
              accent="amber"
              tiltIntensity={3.5}
              className="rounded-3xl p-5 sm:p-8 lg:p-10 overflow-hidden group tk-surface"
            >
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-7 lg:gap-10 items-center">
                
                {/* Visual Preview Container (Option B dark media showcase with scrim & badge) */}
                <div data-surface="dark" className="theme-preserve-dark lg:col-span-7 relative rounded-2xl overflow-hidden bg-black border border-[var(--border-subtle)] group-hover:border-amber-400/50 transition-colors shadow-2xl">
                  <div className="absolute top-3 left-3 px-2.5 py-1 rounded-lg bg-[#07080B]/95 backdrop-blur-md border border-amber-400/50 text-[11px] font-mono tk-amber font-bold tracking-wider uppercase z-10 shadow-md">
                    {project.badge}
                  </div>

                  <img
                    src={project.image}
                    alt={project.title}
                    className="w-full h-auto object-cover transform group-hover:scale-[1.03] transition-transform duration-700 ease-out"
                  />
                  
                  <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-transparent to-transparent opacity-60 group-hover:opacity-30 transition-opacity" />
                </div>

                {/* Details Panel */}
                <div className="lg:col-span-5 space-y-5">
                  
                  {/* Category Chip */}
                  <div className="inline-flex items-center gap-2 text-xs font-mono tk-amber tracking-[0.2em] uppercase font-semibold">
                    <span className="w-1.5 h-1.5 rounded-full bg-amber-500" aria-hidden="true" />
                    <span>{project.category}</span>
                  </div>

                  {/* Title & Tagline */}
                  <div>
                    <h3 className="font-grotesk font-black text-2xl sm:text-3xl tk-text group-hover:tk-amber transition-colors leading-tight">
                      {project.title}
                    </h3>
                    <p className="tk-amber font-medium text-xs sm:text-sm mt-1.5">
                      {project.tagline}
                    </p>
                  </div>

                  {/* Description */}
                  <p className="tk-text-2 text-[13px] sm:text-sm font-normal leading-relaxed">
                    {project.description}
                  </p>

                  {/* Metric Chips */}
                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-2 sm:gap-3 py-3 border-y border-[var(--border-subtle)]">
                    {project.metrics.map((metric, mIdx) => (
                      <div key={mIdx} className="space-y-0.5 p-2 rounded-xl tk-pill border border-[var(--border-subtle)] sm:border-transparent sm:bg-transparent">
                        <div className="text-[11px] font-mono tk-muted tracking-wider uppercase">
                          {metric.label}
                        </div>
                        <div className="font-grotesk font-bold text-xs sm:text-sm tk-text">
                          {metric.value}
                        </div>
                      </div>
                    ))}
                  </div>

                  {/* Action Button */}
                  <button
                    onClick={() => {
                      if (project.id === '8pm' && onNavigate) {
                        onNavigate('/8pm');
                      } else if (project.id === 'multicompany' && onNavigate) {
                        onNavigate('/product');
                        setTimeout(() => {
                          const el = document.getElementById('multicompany');
                          if (el) el.scrollIntoView({ behavior: 'smooth' });
                        }, 120);
                      } else if (onLaunchDemo) {
                        onLaunchDemo();
                      } else if (onNavigate) {
                        onNavigate('/demo');
                      }
                    }}
                    className="group/btn relative inline-flex items-center gap-3 px-6 py-3.5 rounded-full tk-badge-amber hover:tk-btn-gold font-grotesk font-bold text-xs tracking-wider uppercase transition-all duration-300 shadow-[0_0_20px_rgba(245,158,11,0.18)] hover:shadow-[0_0_30px_rgba(245,158,11,0.5)] cursor-pointer"
                  >
                    <Zap className="w-3.5 h-3.5 group-hover/btn:scale-110 transition-transform" />
                    <RollingText text={project.actionLabel} charClassName="font-bold" />
                    <ArrowRight className="w-3.5 h-3.5 group-hover/btn:translate-x-1 transition-transform" />
                  </button>

                </div>

              </div>
            </Spatial3DCard>
          ))}
        </div>

      </div>
    </section>
  );
};
