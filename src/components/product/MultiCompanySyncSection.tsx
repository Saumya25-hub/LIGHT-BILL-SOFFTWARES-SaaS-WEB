import React, { useState } from 'react';
import {
  Building2,
  Zap,
  ShieldCheck,
  RefreshCw,
  Check,
  ArrowRight,
  SlidersHorizontal,
  Lock,
  CheckCircle2,
  Layers,
  Sparkles,
  ChevronDown,
  ChevronUp,
  Cpu,
  Boxes,
  Users,
  FileSpreadsheet,
  Receipt
} from 'lucide-react';
import { Badge } from '../ui/Badge';
import { Button } from '../ui/Button';

interface MultiCompanySyncSectionProps {
  onLaunchDemo?: () => void;
  onNavigate?: (path: string) => void;
}

export const MultiCompanySyncSection: React.FC<MultiCompanySyncSectionProps> = ({
  onLaunchDemo,
  onNavigate,
}) => {
  const [activeWorkflowTab, setActiveWorkflowTab] = useState<'realtime' | 'catchup' | 'isolation'>('realtime');
  const [openFaqIndex, setOpenFaqIndex] = useState<number | null>(0);

  const sharedAttributes = [
    { name: 'Product Name & Description', icon: <Boxes className="w-4 h-4 tk-green" /> },
    { name: 'HSN / SAC Codes', icon: <Receipt className="w-4 h-4 tk-green" /> },
    { name: 'GST Tax Rates (0%, 5%, 12%, 18%, 28%)', icon: <Sparkles className="w-4 h-4 tk-green" /> },
    { name: 'Units of Measure (PCS, MTR, KGS, BUNDLE)', icon: <Layers className="w-4 h-4 tk-green" /> },
    { name: 'Standard Sale & Purchase Rates', icon: <Zap className="w-4 h-4 tk-green" /> },
    { name: 'Customer & Supplier Profiles', icon: <Users className="w-4 h-4 tk-green" /> },
    { name: 'Party GSTIN & Contact Details', icon: <CheckCircle2 className="w-4 h-4 tk-green" /> },
    { name: 'Registered Billing & Shipping Addresses', icon: <Building2 className="w-4 h-4 tk-green" /> },
  ];

  const isolatedAttributes = [
    { name: 'Opening Stock & Current In-Stock Qty', icon: <Lock className="w-4 h-4 tk-amber" /> },
    { name: 'Low-Stock Reorder Thresholds', icon: <Lock className="w-4 h-4 tk-amber" /> },
    { name: 'GST Sales Invoices & Credit Notes', icon: <FileSpreadsheet className="w-4 h-4 tk-amber" /> },
    { name: 'Purchase Invoices & Input Tax Credit (ITC)', icon: <Receipt className="w-4 h-4 tk-amber" /> },
    { name: 'Customer & Supplier Ledgers & Balances', icon: <Lock className="w-4 h-4 tk-amber" /> },
    { name: 'Bank Accounts, IFSC & UPI QR Codes', icon: <Lock className="w-4 h-4 tk-amber" /> },
    { name: '15-Digit GSTIN & Legal Business Name', icon: <Building2 className="w-4 h-4 tk-amber" /> },
    { name: 'Invoice Prefix Series (e.g. SR/26/ vs AW/26/)', icon: <Lock className="w-4 h-4 tk-amber" /> },
  ];

  const faqs = [
    {
      q: "If I add a product in Company A, will Company B's stock balance get affected?",
      a: "No! Absolutely never. Universal Master Sync copies the product catalog definition (name, HSN code, tax rate, unit, standard sale rate) to sister companies, but physical stock quantities remain 100% strictly separate. In the other companies, the item is created with 0 opening stock so your inventory counts and physical audits remain perfectly accurate."
    },
    {
      q: "Can I select ONLY specific companies to sync while keeping other firms completely independent?",
      a: "Yes, completely! In v2.2.7, we introduced the Selective Company Sync Pool. In Settings ➔ Universal Master Sync, every registered company has its own checkbox. You can check 3 textile sister firms to share products and parties, while keeping retail shops or personal firms unchecked. Unchecked companies stay 100% independent and are never touched or flooded!"
    },
    {
      q: "I already have an existing company with 1,500 products. Do I have to re-enter them in my new company?",
      a: "Not at all! Signatures Bill includes a dedicated 1-Click Catch-Up button: '⚡ Sync Existing Masters Across All Companies'. Simply go to Settings ➔ Company and click this button. It automatically scans all your existing products and parties and synchronizes them across all company databases in seconds without touching invoices or stock."
    },
    {
      q: "Can each company have its own separate GST number and thermal invoice format?",
      a: "Yes! Every single company profile has its own dedicated, air-gapped SQLite database. Each firm maintains its own 15-digit GSTIN, legal trade name, bank account, UPI QR code, print logo, and custom invoice numbering sequence (such as 'RETAIL/26-27/001' vs 'WHOLESALE/26-27/001')."
    },
    {
      q: "How fast is switching between companies during busy billing hours?",
      a: "Instant 0 milliseconds! From the top-header company switcher dropdown, you can switch active companies on-the-fly. The software updates its database context immediately without requiring an app restart or re-login."
    }
  ];

  return (
    <section id="multicompany" className="relative scroll-mt-24 space-y-12">

      {/* 1. Header Banner */}
      <div className="relative rounded-3xl tk-surface border border-indigo-500/35 p-8 sm:p-12 lg:p-14 overflow-hidden shadow-xl backdrop-blur-xl">
        {/* Ambient Glows */}
        <div className="theme-ambient-soft-glow absolute -top-24 -right-24 w-96 h-96 bg-indigo-500/15 rounded-full blur-3xl pointer-events-none" />
        <div className="theme-ambient-amber-glow absolute -bottom-24 -left-24 w-96 h-96 bg-amber-500/15 rounded-full blur-3xl pointer-events-none" />

        <div className="relative z-10 max-w-4xl space-y-6">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full tk-badge-purple text-[11px] font-mono tracking-wider uppercase">
            <Sparkles className="w-3.5 h-3.5 animate-pulse" />
            <span>ENTERPRISE ARCHITECTURE // UNIVERSAL MASTER SYNC</span>
          </div>

          <h2 className="text-3xl sm:text-5xl font-display font-extrabold tracking-tight tk-text leading-tight">
            Multi-Company Architecture. <br />
            <span className="tk-gold-grad">
              One Entry. Synced Everywhere. 100% Isolated Stock.
            </span>
          </h2>

          <p className="tk-text-2 text-sm sm:text-base leading-relaxed max-w-3xl">
            Stop wasting hours manually re-typing the same saree designs, fabrics, groceries, or party GSTINs into multiple sister branches.
            With <strong className="tk-text font-semibold">Universal Master Sync</strong>, create or update a catalog item once, and it automatically replicates across all your companies in real time—while keeping financial ledgers, bills, and stock balances completely air-gapped.
          </p>

          <div className="flex flex-wrap items-center gap-3 pt-2">
            <div className="flex items-center gap-2 text-xs font-mono tk-badge-green px-3.5 py-1.5 rounded-xl">
              <CheckCircle2 className="w-4 h-4" />
              <span>Zero Re-Typing Overhead</span>
            </div>
            <div className="flex items-center gap-2 text-xs font-mono tk-badge-amber px-3.5 py-1.5 rounded-xl">
              <ShieldCheck className="w-4 h-4" />
              <span>100% Air-Gapped Stock & Ledgers</span>
            </div>
            <div className="flex items-center gap-2 text-xs font-mono tk-badge-sky px-3.5 py-1.5 rounded-xl">
              <Zap className="w-4 h-4" />
              <span>0-Millisecond Active Firm Switcher</span>
            </div>
          </div>
        </div>
      </div>

      {/* 2. Interactive Comparison Matrix: "Shared Masters" vs "Isolated Ledgers" */}
      <div className="space-y-6">
        <div className="text-center max-w-2xl mx-auto space-y-2">
          <Badge variant="gold" size="sm">Airtight Safety Guarantee</Badge>
          <h3 className="text-2xl sm:text-3xl font-grotesk font-black tk-text uppercase">
            The Master Sync vs. Private Ledger Matrix
          </h3>
          <p className="text-xs sm:text-sm tk-muted">
            Engineered with strict zero-bleed data boundaries so business owners enjoy effortless convenience without risking accounting confusion.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">

          {/* Left Column: Shared Across All Companies */}
          <div className="rounded-2xl border border-emerald-500/35 tk-surface p-6 sm:p-8 space-y-6 shadow-xl relative overflow-hidden backdrop-blur-xl">
            <div className="flex items-center justify-between pb-4 border-b border-emerald-500/25">
              <div className="flex items-center gap-3">
                <div className="p-2.5 rounded-xl tk-badge-green">
                  <RefreshCw className="w-5 h-5 animate-spin-slow" />
                </div>
                <div>
                  <h4 className="text-base font-grotesk font-bold tk-text">Shared Master Catalog</h4>
                  <span className="text-xs font-mono tk-green font-semibold uppercase tracking-wider">
                    ⚡ Auto-Synced In Real-Time
                  </span>
                </div>
              </div>
              <span className="px-2.5 py-1 rounded-full tk-badge-green text-[11px] font-bold">
                Zero Re-Typing
              </span>
            </div>

            <p className="text-[13px] tk-text-2 leading-relaxed">
              When Master Sync is active, saving or editing any item or party in one company automatically synchronizes these master definitions across all sister company databases:
            </p>

            <div className="space-y-2.5">
              {sharedAttributes.map((attr, idx) => (
                <div
                  key={idx}
                  className="flex items-center gap-3 p-2.5 rounded-xl tk-pill border border-[var(--border-subtle)] hover:border-emerald-500/45 transition-colors"
                >
                  <div className="p-1 rounded-lg tk-badge-green shrink-0">
                    {attr.icon}
                  </div>
                  <span className="text-[13px] font-medium tk-text">{attr.name}</span>
                  <Check className="w-4 h-4 tk-green ml-auto shrink-0" />
                </div>
              ))}
            </div>

            <div className="p-3.5 rounded-xl tk-badge-green text-[13px] flex items-start gap-2.5">
              <Zap className="w-4 h-4 shrink-0 mt-0.5" />
              <span>
                <strong className="font-bold">1-Click Catch-Up:</strong> Hit <em>"Sync Existing Masters Across All Companies"</em> in Settings to instantly replicate all products and parties in 1 tap.
              </span>
            </div>
          </div>

          {/* Right Column: Strictly Isolated Per Company */}
          <div className="rounded-2xl border border-amber-500/35 tk-surface p-6 sm:p-8 space-y-6 shadow-xl relative overflow-hidden backdrop-blur-xl">
            <div className="flex items-center justify-between pb-4 border-b border-amber-500/25">
              <div className="flex items-center gap-3">
                <div className="p-2.5 rounded-xl tk-badge-amber">
                  <ShieldCheck className="w-5 h-5" />
                </div>
                <div>
                  <h4 className="text-base font-grotesk font-bold tk-text">Private Company Ledgers</h4>
                  <span className="text-xs font-mono tk-amber font-semibold uppercase tracking-wider">
                    🛡️ 100% Air-Gapped &amp; Isolated
                  </span>
                </div>
              </div>
              <span className="px-2.5 py-1 rounded-full tk-badge-amber text-[11px] font-bold">
                Zero Cross-Bleed
              </span>
            </div>

            <p className="text-[13px] tk-text-2 leading-relaxed">
              To guarantee bulletproof accounting integrity and prevent physical inventory errors, these mission-critical operational entities are NEVER shared or overwritten:
            </p>

            <div className="space-y-2.5">
              {isolatedAttributes.map((attr, idx) => (
                <div
                  key={idx}
                  className="flex items-center gap-3 p-2.5 rounded-xl tk-pill border border-[var(--border-subtle)] hover:border-amber-500/45 transition-colors"
                >
                  <div className="p-1 rounded-lg tk-badge-amber shrink-0">
                    {attr.icon}
                  </div>
                  <span className="text-[13px] font-medium tk-text">{attr.name}</span>
                  <Lock className="w-3.5 h-3.5 tk-amber ml-auto shrink-0" />
                </div>
              ))}
            </div>

            <div className="p-3.5 rounded-xl tk-badge-amber text-[13px] flex items-start gap-2.5">
              <ShieldCheck className="w-4 h-4 shrink-0 mt-0.5" />
              <span>
                <strong className="font-bold">Airtight Database Isolation:</strong> Each company has its own independent SQLite database file (`Company_X.db`). A sale in Firm 1 will never alter stock or ledger balances in Firm 2.
              </span>
            </div>
          </div>

        </div>
      </div>

      {/* 3. 4 Core Innovations Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">

        <div className="tk-surface backdrop-blur-xl rounded-2xl border border-[var(--border-subtle)] hover:border-indigo-400/45 p-6 space-y-3 shadow-xl transition-all">
          <div className="p-3 rounded-xl tk-badge-purple w-fit">
            <Cpu className="w-5 h-5" />
          </div>
          <h4 className="text-sm font-grotesk font-bold tk-text">Real-Time Sync Engine</h4>
          <p className="text-[13px] tk-muted leading-relaxed">
            Runs silently in background threads with zero UI latency. Detects saves in Product &amp; Party repositories and updates sister company SQLite files in milliseconds.
          </p>
        </div>

        <div className="tk-surface backdrop-blur-xl rounded-2xl border border-[var(--border-subtle)] hover:border-emerald-400/45 p-6 space-y-3 shadow-xl transition-all">
          <div className="p-3 rounded-xl tk-badge-green w-fit">
            <RefreshCw className="w-5 h-5" />
          </div>
          <h4 className="text-sm font-grotesk font-bold tk-text">1-Click Bulk Catch-Up</h4>
          <p className="text-[13px] tk-muted leading-relaxed">
            Single-click <em>"⚡ Sync Existing Masters"</em> button in Settings. Safely copies entire historical catalogs to newly created firms without touching existing stock.
          </p>
        </div>

        <div className="tk-surface backdrop-blur-xl rounded-2xl border border-[var(--border-subtle)] hover:border-sky-400/45 p-6 space-y-3 shadow-xl transition-all">
          <div className="p-3 rounded-xl tk-badge-sky w-fit">
            <Zap className="w-5 h-5" />
          </div>
          <h4 className="text-sm font-grotesk font-bold tk-text">0ms Company Switcher</h4>
          <p className="text-[13px] tk-muted leading-relaxed">
            Header dropdown allows cashiers and accountants to toggle active firms on-the-fly during busy billing counters without app restarts or logging out.
          </p>
        </div>

        <div className="tk-surface backdrop-blur-xl rounded-2xl border border-[var(--border-subtle)] hover:border-amber-400/45 p-6 space-y-3 shadow-xl transition-all">
          <div className="p-3 rounded-xl tk-badge-amber w-fit">
            <SlidersHorizontal className="w-5 h-5" />
          </div>
          <h4 className="text-sm font-grotesk font-bold tk-text">Dual Settings Toggles</h4>
          <p className="text-[13px] tk-muted leading-relaxed">
            Complete business owner control. Toggle <em>Auto-Sync Products</em> and <em>Auto-Sync Parties</em> independently in Settings based on your operational workflow.
          </p>
        </div>

      </div>

      {/* 4. Interactive Workflow Tabs & Simulated Replication Console (Option B intentional dark terminal panel) */}
      <div
        data-surface="dark"
        className="theme-preserve-dark rounded-3xl p-6 sm:p-10 border border-indigo-500/30 tk-surface space-y-8 shadow-2xl"
      >
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-[var(--border-subtle)] pb-6">
          <div>
            <div className="text-xs font-mono tk-indigo uppercase tracking-widest mb-1 font-semibold">
              ARCHITECTURAL WORKFLOW // SYSTEM TOPOLOGY
            </div>
            <h3 className="text-xl sm:text-2xl font-display font-bold tk-text">
              How Universal Master Sync Coordinates Your Branches
            </h3>
          </div>

          <div className="flex items-center gap-2 p-1 rounded-xl tk-pill border border-[var(--border-subtle)] self-start sm:self-auto">
            <button
              onClick={() => setActiveWorkflowTab('realtime')}
              className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-all ${activeWorkflowTab === 'realtime'
                ? 'tk-btn-primary shadow-sm'
                : 'tk-muted hover:tk-text'
                }`}
            >
              Real-Time Add
            </button>
            <button
              onClick={() => setActiveWorkflowTab('catchup')}
              className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-all ${activeWorkflowTab === 'catchup'
                ? 'tk-btn-primary shadow-sm'
                : 'tk-muted hover:tk-text'
                }`}
            >
              1-Click Catch-Up
            </button>
            <button
              onClick={() => setActiveWorkflowTab('isolation')}
              className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-all ${activeWorkflowTab === 'isolation'
                ? 'tk-btn-primary shadow-sm'
                : 'tk-muted hover:tk-text'
                }`}
            >
              Isolation Boundary
            </button>
          </div>
        </div>

        {/* Tab Content 1: Real-Time */}
        {activeWorkflowTab === 'realtime' && (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center animate-in fade-in duration-300">
            <div className="lg:col-span-6 space-y-4">
              <div className="inline-flex items-center gap-2 text-xs font-mono tk-badge-green px-3 py-1 rounded-lg">
                <span className="w-2 h-2 rounded-full bg-emerald-400 animate-ping" aria-hidden="true" />
                <span>AUTOMATED REPLICATION CYCLE</span>
              </div>
              <h4 className="text-lg font-bold tk-text">Real-Time Sync on Add / Update</h4>
              <p className="text-[13px] sm:text-sm tk-text-2 leading-relaxed">
                When you create a new saree, fabric grade, or customer in Company 1 (e.g. <em>"Shree Fashion Showroom"</em>):
              </p>
              <ul className="space-y-2.5 text-[13px] tk-text-2">
                <li className="flex items-start gap-2.5">
                  <span className="w-5 h-5 rounded-full tk-badge-purple flex items-center justify-center text-[11px] font-mono shrink-0 mt-0.5">1</span>
                  <span><strong className="tk-text">Instant Local Save:</strong> Record is written to Company 1 SQLite database with full ACID transaction safety.</span>
                </li>
                <li className="flex items-start gap-2.5">
                  <span className="w-5 h-5 rounded-full tk-badge-purple flex items-center justify-center text-[11px] font-mono shrink-0 mt-0.5">2</span>
                  <span><strong className="tk-text">Microsecond Sync Bus:</strong> `UniversalMasterSyncService` enumerates sister companies in the background without locking the UI.</span>
                </li>
                <li className="flex items-start gap-2.5">
                  <span className="w-5 h-5 rounded-full tk-badge-purple flex items-center justify-center text-[11px] font-mono shrink-0 mt-0.5">3</span>
                  <span><strong className="tk-text">Matching by Code/Name:</strong> If the item already exists in Branch 2, rates and HSN are updated. If new, it is inserted cleanly with 0 opening stock.</span>
                </li>
              </ul>
            </div>

            <div className="lg:col-span-6 bg-[#05070B] p-6 rounded-2xl border border-[var(--border-subtle)] space-y-4 font-mono text-xs">
              <div className="flex items-center justify-between tk-muted border-b border-[var(--border-subtle)] pb-2">
                <span>SIMULATED REPLICATION LOG</span>
                <span className="tk-green font-semibold">STATUS: SYNCED (0ms)</span>
              </div>
              <div className="space-y-2 text-xs leading-relaxed">
                <div className="tk-muted">[16:40:12] User adds Product: <span className="tk-amber">"Kanjivaram Silk Gold Zari Saree"</span> (HSN: 5407, GST: 5%)</div>
                <div className="tk-green">✔ Saved to active DB: Company_1_Showroom.db (ID: 1042)</div>
                <div className="tk-sky">⚡ MasterSyncBus active: Syncing to 2 sister companies...</div>
                <div className="tk-indigo">  ↳ Replicated to Company_2_Wholesale.db (Stock set to 0.0)</div>
                <div className="tk-indigo">  ↳ Replicated to Company_3_Godown.db (Stock set to 0.0)</div>
                <div className="tk-green font-bold">✔ Sync completed across 3 companies in 4.2ms. Zero UI locks.</div>
              </div>
            </div>
          </div>
        )}

        {/* Tab Content 2: Catch-Up */}
        {activeWorkflowTab === 'catchup' && (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center animate-in fade-in duration-300">
            <div className="lg:col-span-6 space-y-4">
              <div className="inline-flex items-center gap-2 text-xs font-mono tk-badge-sky px-3 py-1 rounded-lg">
                <RefreshCw className="w-3.5 h-3.5" />
                <span>RETROACTIVE BULK MIGRATION</span>
              </div>
              <h4 className="text-lg font-bold tk-text">1-Click "Sync Existing Masters" Button</h4>
              <p className="text-[13px] sm:text-sm tk-text-2 leading-relaxed">
                Created a new branch firm today while you already have 2,000 products and 800 parties in your primary company? No problem:
              </p>
              <ul className="space-y-2.5 text-[13px] tk-text-2">
                <li className="flex items-start gap-2.5">
                  <Check className="w-4 h-4 tk-green shrink-0 mt-0.5" />
                  <span>Open <strong className="tk-text">Settings ➔ Company Tab</strong> in Signatures Bill.</span>
                </li>
                <li className="flex items-start gap-2.5">
                  <Check className="w-4 h-4 tk-green shrink-0 mt-0.5" />
                  <span>Click <strong className="tk-text">"⚡ Sync Existing Masters Across All Companies"</strong>.</span>
                </li>
                <li className="flex items-start gap-2.5">
                  <Check className="w-4 h-4 tk-green shrink-0 mt-0.5" />
                  <span>The system reads all distinct products and parties across all databases and merges them seamlessly, skipping duplicates automatically.</span>
                </li>
              </ul>
            </div>

            <div className="lg:col-span-6 bg-[#05070B] p-6 rounded-2xl border border-[var(--border-subtle)] space-y-4">
              <div className="p-4 rounded-xl tk-pill border border-indigo-500/35 space-y-3">
                <div className="flex items-center gap-3">
                  <div className="p-2 rounded-lg tk-btn-primary">
                    <Zap className="w-4 h-4" />
                  </div>
                  <div>
                    <h5 className="text-sm font-bold tk-text">Sync Existing Masters Across All Companies</h5>
                    <p className="text-xs tk-muted">Copies existing product catalogs and party directories across all registered firms.</p>
                  </div>
                </div>
                <button
                  className="w-full py-2.5 rounded-xl tk-btn-primary text-xs font-bold transition-all shadow-md flex items-center justify-center gap-2 cursor-pointer"
                  onClick={() => alert("This button is live in the Signatures Bill desktop app under Settings > Company!")}
                >
                  <RefreshCw className="w-3.5 h-3.5" />
                  <span>⚡ Sync Existing Masters Across All Companies</span>
                </button>
              </div>
              <p className="text-xs tk-muted text-center">
                ✔ Stock quantities & invoice registers are strictly preserved.
              </p>
            </div>
          </div>
        )}

        {/* Tab Content 3: Isolation */}
        {activeWorkflowTab === 'isolation' && (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center animate-in fade-in duration-300">
            <div className="lg:col-span-6 space-y-4">
              <div className="inline-flex items-center gap-2 text-xs font-mono tk-badge-amber px-3 py-1 rounded-lg">
                <Lock className="w-3.5 h-3.5" />
                <span>DATABASE-PER-COMPANY AIR-GAP</span>
              </div>
              <h4 className="text-lg font-bold tk-text">Zero Bleed Guarantee: Why Your Ledgers Are 100% Safe</h4>
              <p className="text-[13px] sm:text-sm tk-text-2 leading-relaxed">
                Unlike poorly architected web ERPs that mix all tenants into a single multi-tenant database table with a company ID column, Signatures Bill allocates a <strong className="tk-text">dedicated physical SQLite database file</strong> for each company:
              </p>
              <ul className="space-y-2.5 text-[13px] tk-text-2">
                <li className="flex items-start gap-2.5">
                  <ShieldCheck className="w-4 h-4 tk-amber shrink-0 mt-0.5" />
                  <span><strong className="tk-text">Physical Isolation:</strong> Invoice #101 in Company A cannot accidentally query or affect Invoice #101 in Company B.</span>
                </li>
                <li className="flex items-start gap-2.5">
                  <ShieldCheck className="w-4 h-4 tk-amber shrink-0 mt-0.5" />
                  <span><strong className="tk-text">Separate Stock Reserves:</strong> Opening and current stock count exist only in the local company database.</span>
                </li>
                <li className="flex items-start gap-2.5">
                  <ShieldCheck className="w-4 h-4 tk-amber shrink-0 mt-0.5" />
                  <span><strong className="tk-text">Distinct Financial Ledgers:</strong> Outstanding party receivables and supplier payables remain completely confidential per firm.</span>
                </li>
              </ul>
            </div>

            <div className="lg:col-span-6 bg-[#05070B] p-6 rounded-2xl border border-[var(--border-subtle)] space-y-4">
              <div className="grid grid-cols-2 gap-3 text-xs">
                <div className="p-3.5 rounded-xl tk-pill border border-[var(--border-subtle)] space-y-1.5">
                  <div className="text-[11px] font-mono tk-indigo">COMPANY 1 (RETAIL)</div>
                  <div className="font-bold tk-text">Shree Sarees Retail</div>
                  <div className="text-xs tk-green">Stock: 140 Pcs</div>
                  <div className="text-xs tk-muted">Ledger Bal: ₹45,000 Cr</div>
                  <div className="text-[11px] font-mono tk-muted pt-1 border-t border-[var(--border-subtle)]">GSTIN: 24AAACS1234A1Z1</div>
                </div>

                <div className="p-3.5 rounded-xl tk-pill border border-[var(--border-subtle)] space-y-1.5">
                  <div className="text-[11px] font-mono tk-amber">COMPANY 2 (WHOLESALE)</div>
                  <div className="font-bold tk-text">Shree Textiles Whsl</div>
                  <div className="text-xs tk-amber">Stock: 1,250 Pcs</div>
                  <div className="text-xs tk-muted">Ledger Bal: ₹3,80,000 Cr</div>
                  <div className="text-[11px] font-mono tk-muted pt-1 border-t border-[var(--border-subtle)]">GSTIN: 24BBBCS5678B2Z2</div>
                </div>
              </div>
              <div className="p-2.5 rounded-lg tk-badge-green text-[11px] text-center font-mono">
                ✔ Master Catalog Synced • Stock & Financial Ledgers 100% Air-Gapped
              </div>
            </div>
          </div>
        )}
      </div>

      {/* 5. Frequently Asked Questions (Accordion) */}
      <div className="tk-surface backdrop-blur-xl rounded-3xl border border-[var(--border-subtle)] p-6 sm:p-10 shadow-2xl space-y-6">
        <div className="text-center max-w-2xl mx-auto space-y-2">
          <Badge variant="gold" size="sm">Multi-Company Knowledgebase</Badge>
          <h3 className="text-xl sm:text-2xl font-grotesk font-bold tk-text uppercase">
            Frequently Asked Questions on Multi-Company &amp; Sync
          </h3>
          <p className="text-xs sm:text-sm tk-muted">
            Everything you need to know about setting up and running multiple firms on Signatures Bill.
          </p>
        </div>

        <div className="max-w-3xl mx-auto space-y-3">
          {faqs.map((faq, index) => {
            const isOpen = openFaqIndex === index;
            return (
              <div
                key={index}
                className="rounded-xl border border-[var(--border-subtle)] overflow-hidden transition-all tk-pill"
              >
                <button
                  onClick={() => setOpenFaqIndex(isOpen ? null : index)}
                  className="w-full p-4 text-left flex items-center justify-between gap-4 hover:bg-[var(--bg-surface)] transition-colors cursor-pointer"
                >
                  <span className="text-xs sm:text-sm font-bold tk-text">
                    {faq.q}
                  </span>
                  {isOpen ? (
                    <ChevronUp className="w-4 h-4 tk-amber shrink-0" />
                  ) : (
                    <ChevronDown className="w-4 h-4 tk-muted shrink-0" />
                  )}
                </button>
                {isOpen && (
                  <div className="p-4 tk-surface border-t border-[var(--border-subtle)] text-[13px] tk-text-2 leading-relaxed animate-in fade-in duration-200">
                    {faq.a}
                  </div>
                )}
              </div>
            );
          })}
        </div>

        <div className="pt-4 text-center">
          <Button
            variant="gold"
            size="md"
            icon={<ArrowRight className="w-4 h-4" />}
            iconPosition="right"
            onClick={() => (onLaunchDemo ? onLaunchDemo() : onNavigate ? onNavigate('/demo') : undefined)}
          >
            🚀 Try Live Multi-Company In Simulator
          </Button>
        </div>
      </div>

    </section>
  );
};
