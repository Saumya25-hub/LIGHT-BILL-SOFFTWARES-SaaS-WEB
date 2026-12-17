import React, { useState } from 'react';
import {
  Pill,
  ShieldCheck,
  CheckCircle2,
  ArrowRight,
  Lock,
  Layers,
  Snowflake,
  FileSpreadsheet,
  Users,
  Network,
  Clock,
  ClipboardCheck,
  AlertTriangle,
  Sparkles,
  FileText,
  Zap,
} from 'lucide-react';
import { Card } from '../components/ui/Card';
import { Badge } from '../components/ui/Badge';
import { Button } from '../components/ui/Button';
import { Spatial3DCard } from '../components/ui/Spatial3DCard';
import { RevealSection } from '../components/ui/RevealSection';
import { siteConfig } from '../config/siteConfig';

export interface PharmaPageProps {
  onNavigate: (path: string) => void;
  onLaunchDemo?: () => void;
}

export const PharmaPage: React.FC<PharmaPageProps> = ({
  onNavigate,
  onLaunchDemo,
}) => {
  const [activeTab, setActiveTab] = useState<'batch' | 'atms' | 'godown' | 'reports'>('batch');

  const pillarTabs = [
    {
      id: 'batch' as const,
      label: 'Batch, FEFO & Pricing',
      icon: Pill,
      title: 'True Distributor Item Master & Batch Engine',
      subtitle: 'PTS, PTR, MRP & Cost live on each Batch — never overwritten globally',
      bullets: [
        'Item Master: Print Name, Salt / Molecule, Company / Division, Mfd. By, Group, Packing (e.g. 1X10), Tabs/Strip, Strips/Box, HSN, Tax Slab, Min / Max / Reorder Levels.',
        'Regulatory Classification: Schedule H, H-1, C, C1, G, Anti-TB, Narcotics & Cold Storage (2–8°C) flags on every item.',
        'Batch Details: Batch No., Mfg Date (MM-YY), Exp Date (MM-YY), PTS, PTR, MRP, Cost Price, Barcode, Rack No., Opening Packs / Loose / Value.',
        'Atomic FEFO Billing: Earliest expiry batches sort first; expired batches are blocked automatically (configurable Admin PIN override) with SQLite row-level stock guard preventing negative/oversold stock.',
      ],
    },
    {
      id: 'atms' as const,
      label: 'ATMS Security & Smart EMS',
      icon: Lock,
      title: 'ATMS Gear + Smart EMS Auto-Attendance',
      subtitle: 'Two-step Firm + Staff Session Login with immutable accountability',
      bullets: [
        'Step 1 Firm Password → Step 2 Staff Login (Owner, Admin, Accountant, Biller, Purchase, Viewer) with per-role permissions and max bill discount % cap.',
        'Immutable SystemAuditLogs protected by SQLite triggers: every Create, Edit, Cancel, Password Reset records User ID, Before/After JSON, Machine Name, IP & Server UTC Timestamp.',
        'Smart ATMS ↔ EMS Bridge: Every ATMS staff account syncs automatically to EMS Employee Directory (ATMS-{Id}) and logs present attendance once per day on sign-in with timestamp & PC name.',
        'Quick Switch User (Ctrl+Shift+U), failed-attempt lockout (60s after 5 wrong tries), and configurable Idle Auto-Lock.',
      ],
    },
    {
      id: 'godown' as const,
      label: 'Godowns, Returns & 3-PC LAN',
      icon: Snowflake,
      title: 'Cold Storage, Dead-Stock Isolation & Option A LAN',
      subtitle: 'Separate Saleable vs Expired inventory cleanly across 1 Host DB',
      bullets: [
        'Pre-seeded Godowns: Main Godown, Cold Storage (2–8°C), and Dump / Expiry Godown (marked non-saleable by default) + transactional inter-godown transfers.',
        'Bucketed Returns: Sales Return routes Saleable qty back into active stock vs Expired / Damaged straight to Dump Godown. Purchase Return sends dump/active stock back to supplier.',
        '3-PC LAN Mode (Option A): 1 Main Host PC holds the authoritative SQLite database (serial commit lock + 6 /bos/pharma/* HTTP endpoints); Client PCs connect via Host IP:18590 and block offline billing to prevent split-brain oversell.',
        'UNC / Mapped network SQLite paths are blocked by safety guard to avoid database corruption.',
      ],
    },
    {
      id: 'reports' as const,
      label: '7 Registers, Compliance & Excel',
      icon: ClipboardCheck,
      title: 'Pharma Registers, Compliance Prints & 22-Col Import',
      subtitle: 'Built-in compliance reports with GST Engine untouched',
      bullets: [
        '7 Dedicated Pharma Tabs: Batch Wise Stock & Rate List, Expiry Register, Short Book (Reorder Level), Schedule H/H1/X Register, Dump / Expiry Dead Stock, Batch Sales & Staff Trace (with CSV Export), and Staff Attendance & Sales (EMS).',
        'Company Drug Licenses: DL No. 1 (20B), DL No. 2 (21B), DL Expiry Date & FSSAI Number auto-render on A4 PDF headers and 58mm/80mm Thermal receipts.',
        'Hospital / Patient Name on Sale Invoices + Batch No., Expiry, MRP & Free Qty printed on every line item.',
        'Official 22-Column Pharma Excel Template imports Salt, Company, Packing & Opening Batch directly into ProductBatches; Zero edits inside Services/GST/ engine.',
      ],
    },
  ];

  const activePillar = pillarTabs.find((t) => t.id === activeTab) || pillarTabs[0];

  return (
    <div className="w-full tk-text pb-24 font-sans">
      {/* 1. HERO SECTION */}
      <RevealSection>
        <section className="relative pt-10 pb-14 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto text-center">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full tk-badge-sky text-xs font-mono font-semibold tracking-wide uppercase mb-6">
            <Sparkles className="w-4 h-4 tk-sky animate-pulse" />
            <span>SBV1 v8.8.8 Pharma Edition • STOMS Multi-Console</span>
          </div>

          <h1 className="text-3xl sm:text-5xl lg:text-6xl font-grotesk font-black tk-text tracking-tight leading-[1.08] uppercase mb-6">
            Medical Store &amp; Pharma <br className="hidden sm:inline" />
            <span className="tk-gold-grad">
              Distributor ERP Engine
            </span>
          </h1>

          <p className="max-w-3xl mx-auto text-base sm:text-lg tk-text-2 leading-relaxed mb-10">
            Built cleanly on Signatures Light Bill ERP&apos;s offline-first .NET 8 + SQLite core — dedicated profiles for{' '}
            <strong className="tk-text">Medical Retail (Trader)</strong> and{' '}
            <strong className="tk-text">Pharma Wholesale (Distributor)</strong> with per-batch PTS/PTR/MRP pricing, atomic FEFO billing, DL 20B/21B compliance, and ATMS staff attribution.
          </p>

          <div className="flex flex-wrap items-center justify-center gap-4">
            <Button
              size="lg"
              variant="gold"
              onClick={() => onNavigate('/download')}
              icon={<ArrowRight className="w-4 h-4" />}
              iconPosition="right"
            >
              Download Windows Edition (35-Day Trial)
            </Button>

            {onLaunchDemo && (
              <Button size="lg" variant="secondary" onClick={onLaunchDemo}>
                <Zap className="w-4 h-4 tk-amber" />
                <span>Launch Interactive Demo</span>
              </Button>
            )}
          </div>

          <div className="flex flex-wrap items-center justify-center gap-4 sm:gap-6 mt-10 text-xs sm:text-sm font-medium tk-text-2">
            <div className="flex items-center gap-1.5">
              <CheckCircle2 className="w-4 h-4 tk-green" />
              <span>DL 20B / 21B / FSSAI Print Ready</span>
            </div>
            <div className="flex items-center gap-1.5">
              <CheckCircle2 className="w-4 h-4 tk-green" />
              <span>Per-Batch PTS / PTR / MRP / Cost</span>
            </div>
            <div className="flex items-center gap-1.5">
              <CheckCircle2 className="w-4 h-4 tk-green" />
              <span>ATMS Staff Login + Auto-Attendance</span>
            </div>
            <div className="flex items-center gap-1.5">
              <CheckCircle2 className="w-4 h-4 tk-green" />
              <span>100% Offline SQLite Vault</span>
            </div>
          </div>
        </section>
      </RevealSection>

      {/* 2. INTERACTIVE PHARMA ARCHITECTURE TABS */}
      <RevealSection>
        <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <div className="flex flex-wrap justify-center gap-2 sm:gap-3 mb-8">
            {pillarTabs.map((tab) => {
              const Icon = tab.icon;
              const isSelected = activeTab === tab.id;
              return (
                <button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id)}
                  className={`inline-flex items-center gap-2 px-4 py-2.5 rounded-xl text-xs sm:text-sm font-bold transition-all cursor-pointer border ${
                    isSelected
                      ? 'tk-btn-primary border-transparent shadow-lg scale-[1.02]'
                      : 'tk-surface border-[var(--border-subtle)] tk-text-2 hover:border-[var(--border-strong)]'
                  }`}
                >
                  <Icon className="w-4 h-4" />
                  <span>{tab.label}</span>
                </button>
              );
            })}
          </div>

          <Card className="p-6 sm:p-10 tk-surface border border-[var(--border-strong)]">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
              <div className="lg:col-span-7 space-y-4">
                <Badge variant="brand" size="sm">REAL IMPLEMENTED MODULE</Badge>
                <h2 className="text-2xl sm:text-3xl font-black tk-text">{activePillar.title}</h2>
                <p className="text-sm font-semibold tk-amber">{activePillar.subtitle}</p>
                <ul className="space-y-3 pt-2">
                  {activePillar.bullets.map((b, i) => (
                    <li key={i} className="flex items-start gap-2.5 text-sm tk-text-2 leading-relaxed">
                      <CheckCircle2 className="w-4 h-4 tk-green shrink-0 mt-1" />
                      <span>{b}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="lg:col-span-5">
                <Spatial3DCard accent="sky" tiltIntensity={6} className="p-5 tk-pill border border-[var(--border-subtle)]">
                  <div className="space-y-4">
                    <div className="flex items-center justify-between border-b border-[var(--border-subtle)] pb-3">
                      <span className="font-mono text-xs font-bold tk-sky uppercase">Stock &amp; Compliance Spec</span>
                      <span className="px-2 py-0.5 rounded-full tk-badge-green text-[11px] font-bold">v8.8.8</span>
                    </div>
                    <div className="grid grid-cols-2 gap-3 text-xs">
                      <div className="p-3 rounded-xl tk-surface border border-[var(--border-subtle)]">
                        <div className="tk-muted font-medium">Allocation Order</div>
                        <div className="text-sm font-black tk-text mt-0.5">Strict FEFO</div>
                      </div>
                      <div className="p-3 rounded-xl tk-surface border border-[var(--border-subtle)]">
                        <div className="tk-muted font-medium">Concurrency Guard</div>
                        <div className="text-sm font-black tk-text mt-0.5">Atomic SQLite</div>
                      </div>
                      <div className="p-3 rounded-xl tk-surface border border-[var(--border-subtle)]">
                        <div className="tk-muted font-medium">LAN Mode</div>
                        <div className="text-sm font-black tk-text mt-0.5">Option A (Host)</div>
                      </div>
                      <div className="p-3 rounded-xl tk-surface border border-[var(--border-subtle)]">
                        <div className="tk-muted font-medium">GST Core Impact</div>
                        <div className="text-sm font-black tk-green mt-0.5">0 Diff / Verified</div>
                      </div>
                    </div>
                    <div className="p-3 rounded-xl tk-surface border border-[var(--border-subtle)] text-xs tk-text-2 leading-relaxed">
                      <strong className="tk-text">Multi-Industry Isolation:</strong> Enabling{' '}
                      <span className="tk-sky font-semibold">Medical / Pharma</span> does not alter Retail, Textile, Manufacturing, or Restaurant workflows — each workspace keeps its own profile capabilities.
                    </div>
                  </div>
                </Spatial3DCard>
              </div>
            </div>
          </Card>
        </section>
      </RevealSection>

      {/* 3. COMPLETE VERIFIED CAPABILITY MATRIX */}
      <RevealSection>
        <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
          <div className="text-center max-w-3xl mx-auto mb-10">
            <Badge variant="gold" size="sm" className="mb-3">ZERO HYPE • HONEST FEATURE SPEC</Badge>
            <h2 className="text-2xl sm:text-4xl font-black tk-text uppercase">
              Every Real Capability Inside SBV1 Pharma
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            {[
              {
                icon: Layers,
                title: 'Dual Profile Modes',
                text: 'Choose Pharmacy Retail (Trader) or Wholesale Distributor in Company Setup. ATMS multi-staff audit auto-enables for Distributors while legacy firms stay single-user.',
              },
              {
                icon: Pill,
                title: 'Batch-Level Rates & Racks',
                text: 'Each purchase creates or reuses a batch with PTS, PTR, MRP, Cost, Mfg/Exp (MM-YY), Barcode, and Rack No. Margin % calculates automatically per batch.',
              },
              {
                icon: ShieldCheck,
                title: 'Oversell & Expiry Block',
                text: 'SQLite transaction enforces CurrentQty >= sold qty and blocks expired batches at billing unless Admin override is explicitly enabled.',
              },
              {
                icon: Users,
                title: 'Staff Roles & Day Collection',
                text: 'Track who created every bill, purchase, return, and receipt. Generate User-Wise Day Collection and Batch Sales & Staff Trace CSV exports.',
              },
              {
                icon: Clock,
                title: 'Smart EMS Auto-Attendance',
                text: 'ATMS logins automatically sync into EMS Employees and mark daily attendance (Present) idempotently without duplicate rows on quick switches.',
              },
              {
                icon: Network,
                title: 'Option A 3-PC Host-Client LAN',
                text: '1 Host PC owns the SQLite DB on :18590; secondary counter terminals authenticate staff, read live FEFO stock, and commit serially over local LAN.',
              },
              {
                icon: Snowflake,
                title: 'Main, Cold (2–8°C) & Dump',
                text: 'Dedicated Cold Storage and non-saleable Dump / Expiry Godown keep expired and damaged return stock isolated from saleable shelves.',
              },
              {
                icon: FileSpreadsheet,
                title: '22-Col Excel & Batch Tracker',
                text: 'Direct 💊 Batch Tracker shortcut on Products Master, dedicated Pharma report card, and 22-column Excel import with opening batches.',
              },
              {
                icon: FileText,
                title: 'DL 20B/21B & Dual Print',
                text: 'Auto-prints Drug License 20B, 21B, DL Expiry, FSSAI, Hospital/Patient Name, Batch, Expiry, MRP & Free Qty on A4 PDF and 58mm/80mm Thermal.',
              },
            ].map((item, idx) => {
              const Icon = item.icon;
              return (
                <Card key={idx} className="p-5 tk-surface border border-[var(--border-subtle)] hover:border-[var(--border-strong)] transition-all">
                  <div className="w-10 h-10 rounded-xl tk-badge-sky flex items-center justify-center mb-3">
                    <Icon className="w-5 h-5 tk-sky" />
                  </div>
                  <h3 className="text-base font-bold tk-text mb-1.5">{item.title}</h3>
                  <p className="text-xs sm:text-sm tk-text-2 leading-relaxed">{item.text}</p>
                </Card>
              );
            })}
          </div>
        </section>
      </RevealSection>

      {/* 4. HONEST STATUS & TRANSPARENCY BOX */}
      <RevealSection>
        <section className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 pt-4">
          <Card className="p-6 sm:p-8 tk-pill border border-amber-500/30">
            <div className="flex flex-col sm:flex-row items-start gap-4">
              <div className="w-11 h-11 rounded-xl tk-badge-amber flex items-center justify-center shrink-0">
                <AlertTriangle className="w-5 h-5 tk-amber" />
              </div>
              <div className="space-y-2 flex-1">
                <h3 className="text-lg font-black tk-text">
                  Transparent Architecture Notes (What Is Live vs Planned Next)
                </h3>
                <p className="text-xs sm:text-sm tk-text-2 leading-relaxed">
                  <strong className="tk-green">Live Now (v8.8.8 Branch):</strong> Single-PC Pharma Trader &amp; Distributor billing, Batch FEFO, Returns routing, ATMS multi-staff login &amp; immutable audit log, EMS auto-attendance, 7 Pharma reports, Option A LAN Host/Client routing, and GST regression verification (268 GST tests + 16 Pharma tests passing).
                </p>
                <p className="text-xs sm:text-sm tk-text-2 leading-relaxed">
                  <strong className="tk-amber">Planned Later (Not Claimed Live Yet):</strong> Full Hospital IPD/OPD Ecosystem (ward indenting, doctor prescription EMR, patient running folios &amp; TPA insurance billing) is scheduled as a separate phase after final shop floor UAT.
                </p>
                <div className="pt-3 flex flex-wrap items-center gap-3">
                  <Button variant="gold" size="sm" onClick={() => onNavigate('/pricing')}>
                    View Transparent Pricing ({siteConfig.pricing.currencySymbol}{siteConfig.pricing.annual.offerPrice}/yr)
                  </Button>
                  <Button variant="secondary" size="sm" onClick={() => onNavigate('/download')}>
                    Start 35-Day Free Trial
                  </Button>
                </div>
              </div>
            </div>
          </Card>
        </section>
      </RevealSection>
    </div>
  );
};
