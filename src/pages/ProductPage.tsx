import React from 'react';
import type { PageProps } from './HomePage';
import { Badge } from '../components/ui/Badge';
import { Card } from '../components/ui/Card';
import { Button } from '../components/ui/Button';
import { RevealSection } from '../components/ui/RevealSection';
import { siteConfig } from '../config/siteConfig';
import {
  FileText,
  ShoppingCart,
  Package,
  Users,
  BarChart3,
  BookOpen,
  ShieldCheck,
  ArrowRight,
  Layers,
  SearchCheck,
  RefreshCw,
  Building2,
  UtensilsCrossed,
  Wifi,
  Calendar,
  Database,
  Sparkles,
  Table,
  Keyboard,
  Truck,
  Cpu,
  Mail,
  FileCode2,
  Printer,
} from 'lucide-react';
import { MultiCompanySyncSection } from '../components/product/MultiCompanySyncSection';

export const ProductPage: React.FC<PageProps> = ({ onNavigate, onLaunchDemo }) => {
  const verifiedDesktopModules = [
    {
      title: '💊 SBV1 Pharma & Medical Distributor ERP (Trader + Wholesale)',
      desc: 'Dedicated Medical Store & Distributor engine with Salt/Company/Packing master, Schedule H/H-1/C/Narcotics flags, per-batch PTS/PTR/MRP/Cost/Rack, strict FEFO & Expiry blocking, Main + Cold Storage (2–8°C) + Dump Expiry godowns, bucketed returns, DL 20B/21B/FSSAI print, 7 Pharma reports, and 22-column Excel batch import.',
      icon: <ShieldCheck className="w-5 h-5 tk-sky" />,
      tag: '⚡ NEW v8.8.8 Pharma',
    },
    {
      title: '🔐 ATMS Gear (Multi-Staff Login, Immutable Audit & EMS Sync)',
      desc: 'Two-step Firm + Staff session login (Owner, Admin, Accountant, Biller, Purchase, Viewer) with role permissions, max discount caps, trigger-protected SystemAuditLogs, Ctrl+Shift+U Quick Switch, Option A 3-PC LAN sync, and automatic EMS employee directory + daily attendance on login.',
      icon: <Users className="w-5 h-5 tk-green" />,
      tag: '⚡ NEW v8.8.8 ATMS',
    },
    {
      title: '🖨️ CPPS Gear (Cheque Printing & Party System)',
      desc: 'Print Indian CTS-2010 cheques (20+ banks including SBI, HDFC, Kotak, ICICI, Axis & Custom) directly on laser/inkjet trays with vertical center-feed rotation, auto Lakh/Crore words, Party Ledger payee auto-fill, 0.5 mm calibration nudging, A4 Payment Vouchers, CSV history & 4-step placement guide.',
      icon: <Printer className="w-5 h-5 tk-sky" />,
      tag: '⚡ NEW v7.3.0 Gear',
    },
    {
      title: '⚙️ P2SRS Gear (Party Product Sync Rate Smart)',
      desc: 'Automatically remembers and applies the last billed rate per Party & Product (or separate rate per Buyer + Consignee Branch) on every new bill — without ever altering your master Product rate card.',
      icon: <RefreshCw className="w-5 h-5 tk-amber" />,
      tag: '⚡ NEW v7.2.0 Gear',
    },
    {
      title: '🗂️ PCS Gear (Product Category System)',
      desc: 'Built for businesses with 800+ product variants: guided multi-step Category Cards (e.g. MAIN → QUALITY → DESIGN) replace slow flat dropdowns and auto-link combined items directly inside Sales billing.',
      icon: <Layers className="w-5 h-5 tk-indigo" />,
      tag: '⚡ NEW v7.2.0 Gear',
    },
    {
      title: '💳 P2PS Gear (Party Payment System)',
      desc: 'Seamless settlement engine with OFF / Simple / Pro modes right inside billing. Supports instant Cash, UPI, and Saved Bank Account receipts with atomic Receipt Voucher & Party Ledger synchronization.',
      icon: <ShieldCheck className="w-5 h-5 tk-green" />,
      tag: '⚡ NEW v7.2.0 Gear',
    },
    {
      title: '🧾 Buyer & Consignee Engine (Bill-To / Ship-To)',
      desc: 'Switch cleanly between Single Party and Buyer + Consignee billing. Select Buyer (Bill To) and separate Branch/Consignee (Ship To) while keeping GST compliance, E-Way JSON, PDFs, and Ledgers strictly on the Buyer.',
      icon: <Users className="w-5 h-5 tk-sky" />,
      tag: '⚡ NEW v7.2.0',
    },
    {
      title: '⚡ RCM & TDS Statutory Compliance + Ctrl+E Fast Voucher',
      desc: 'Accountant-grade double-entry vouchers with built-in GST Reverse Charge (RCM), Income Tax TDS sections (194C / 194J), searchable Account Lookup Picker, English/Hindi Help Guide, and Ctrl+E keyboard-first flow.',
      icon: <Keyboard className="w-5 h-5 tk-amber" />,
      tag: '⚡ NEW v7.2.0',
    },
    {
      title: '📑 4-Sheet GSTR-3B Live Reconciliation & IMI Engine',
      desc: 'Export a 4-sheet live-linked GSTR-3B Excel workbook (3B, SUMMARY, FULL, PENDING) with automatic reconciliation — plus the precision IMI Engine for Yarn/Jari/Imitation billing with 3-decimal weights & bordered bills.',
      icon: <BarChart3 className="w-5 h-5 tk-green" />,
      tag: '⚡ NEW v7.2.0',
    },
    {
      title: '🏪 Hardware Trader Preset & Party/Product Utilities Hub',
      desc: '1-click Trader Business Profile setup with Hardware Trader presets, smart manual invoice number continuation (ignoring deleted demo bills), and a dedicated Settings → Party & Product Utilities workspace.',
      icon: <Building2 className="w-5 h-5 tk-sky" />,
      tag: '⚡ NEW v7.2.0',
    },
    {
      title: '📧 1-Click "Send to CA" (GSTR-1, 2B & 3B + Gmail/Outlook API)',
      desc: 'Send monthly GSTR-1, GSTR-2/2B reconciliation, and GSTR-3B returns directly to your Chartered Accountant in one click. Auto-generates both GST Portal JSON and formatted Excel (.xlsx), connects with Gmail or Outlook via 1-click browser sign-in, and falls back smoothly to Mail app.',
      icon: <Mail className="w-5 h-5 tk-green" />,
      tag: '⚡ NEW v2.2.9',
    },
    {
      title: '🔄 Legacy ERP → SBV1 A-to-Z XML Migration & Tally Pack',
      desc: 'Switch from old billing software without losing a single rupee or bill. Automatically scans Access (.mdb), DBF, SQLite, Excel, or SBV1 Full XML packages to import Parties, Products, Sales, Purchases, Credit/Debit Notes, and opening ledgers — plus 1-Click Tally Prime XML export.',
      icon: <FileCode2 className="w-5 h-5 tk-sky" />,
      tag: '⚡ NEW v2.2.9',
    },
    {
      title: '🏭 Weaving Mill & Karkhana Factory Floor Engine',
      desc: 'Comprehensive production monitoring for modern textile manufacturing: Real-time Loom machine monitoring (Waterjet, Airjet, Rapier) with live status dashboard, Warp Beam register with run-out forecasting, Taka production cutter, and multilingual floor guide.',
      icon: <Layers className="w-5 h-5 tk-green" />,
      tag: '⚡ NEW v2.2.7',
    },
    {
      title: '📦 Floor-to-Sales Taka Roll Picker Modal',
      desc: 'Direct bridge connecting factory floor stock to billing. Open the Taka Picker right inside the Sales invoice, tick completed rolls with exact meters, lot numbers, and roll weights, and auto-populate line items with zero re-typing.',
      icon: <Package className="w-5 h-5 tk-indigo" />,
      tag: '⚡ NEW v2.2.7',
    },
    {
      title: '🏢 Selective Multi-Company Sync Pool & Opt-In Isolation',
      desc: 'Run unlimited business firms with custom catalog sharing. Select exactly which companies participate in the master sync pool while keeping independent retail shops, kirana stores, or personal firms 100% private and unflooded.',
      icon: <Building2 className="w-5 h-5 tk-sky" />,
      tag: '⚡ NEW v2.2.7',
    },
    {
      title: '🚀 Smart Business Setup Wizard (4 Industry Packs)',
      desc: 'Instant 1-click enterprise onboarding: Surat Kapad & Textile Advanced, Wholesale Trading & Distribution, Retail & Supermarket, and General Manufacturing. Auto-configures units (Taka, Meters, Bori, PCS) and tax profiles.',
      icon: <Sparkles className="w-5 h-5 tk-amber" />,
      tag: '⚡ NEW v2.2.7',
    },
    {
      title: '🚚 BOS E-Way Bill & Dispatch Engine',
      desc: 'Full statutory Rule 138 automation: 1-click official NIC JSON payload generation, embedded WebView2 portal automation, cryptographic SHA-256 PDF vault verification, and multi-invoice batch dispatch.',
      icon: <Truck className="w-5 h-5 tk-sky" />,
      tag: '⚡ NEW v2.1.0',
    },
    {
      title: '🧠 Visual Node Engine (BNVE)',
      desc: 'Drag-and-drop node graph formula system for complex multi-tier manufacturing calculations, textile weight-to-meters conversions, chemical batch equations, and PIN-protected enterprise rules.',
      icon: <Cpu className="w-5 h-5 tk-amber" />,
      tag: '⚡ NEW v2.1.0',
    },
    {
      title: '📊 Universal Excel Bulk Import & Verification Engine',
      desc: 'Migrate thousands of parties and products in seconds with standardized Excel (.xlsx) templates, strict schema validation, real-time deduplication against existing GST numbers, and 2-step preview.',
      icon: <Table className="w-5 h-5 tk-green" />,
      tag: '⚡ NEW Phase 4',
    },
    {
      title: '⌨️ Rapid Billing & Keyboard Shortcut Engine',
      desc: 'Designed for high-speed counter billing. Quick party picker via Ctrl+P in Sales & Purchase, instant Party creation via Ctrl+N, rapid edit via Ctrl+E, and full shortcut key rebinding.',
      icon: <Keyboard className="w-5 h-5 tk-amber" />,
      tag: '⚡ NEW Shortcuts',
    },
    {
      title: '⚡ AI Purchase Bill Import & Scanner',
      desc: 'Zero-data-entry vendor purchases: Upload or scan any vendor bill (PDF or photo). OCR extracts line items, validates GSTIN checksums, tests 5 Indian GST math recipes, and provides side-by-side human review.',
      icon: <Sparkles className="w-5 h-5 tk-indigo" />,
      tag: '⚡ NEW AI Import',
    },
    {
      title: 'Multi-Company & Universal Master Sync',
      desc: 'Run unlimited business firms and sister branches with 100% database-per-company isolation. Real-time Universal Master Sync replicates products and parties across all firms while keeping stock and ledgers air-gapped.',
      icon: <Building2 className="w-5 h-5 tk-sky" />,
      tag: 'NEW Universal Sync',
    },
    {
      title: 'Restaurant POS & Live Table Management',
      desc: 'Fast dine-in and counter billing with interactive table status tiles (Available, Occupied, Cleaning), multi-round KOTs, dish sync, and 3-way split payments (Cash+UPI+Card).',
      icon: <UtensilsCrossed className="w-5 h-5 tk-amber" />,
      tag: 'NEW Restaurant',
    },
    {
      title: 'Zero-Trust LAN KDS (Kitchen Display System)',
      desc: 'Sync cashier registers with kitchen displays across local Wi-Fi without internet. Powered by high-speed ASP.NET Core Kestrel with OTP terminal pairing and HMAC message security.',
      icon: <Wifi className="w-5 h-5 tk-green" />,
      tag: 'NEW LAN Mesh',
    },
    {
      title: 'GST Sales & 80mm Thermal Engine',
      desc: 'Instant GST invoices with automatic CGST, SGST, IGST calculations, HSN codes, discounts, 80mm thermal receipt printing, and A4/A5 PDF invoices.',
      icon: <FileText className="w-5 h-5 tk-sky" />,
      tag: 'Core ERP',
    },
    {
      title: 'SEZ & Zero-Rated Export Compliance',
      desc: 'Full legal compliance for Special Economic Zone (SEZ) supplies under GST Law with automated LUT / IGST payment routes, custom invoice series, and tax exemptions.',
      icon: <ShieldCheck className="w-5 h-5 tk-green" />,
      tag: 'GST Law',
    },
    {
      title: 'Global Financial Year Context Switcher',
      desc: 'Seamlessly switch between FY 2024-25, FY 2025-26, and FY 2026-27 without restarting the software. Automatically isolates accounting periods, bill counters, and ledgers.',
      icon: <Calendar className="w-5 h-5 tk-sky" />,
      tag: 'Accounting',
    },
    {
      title: 'Automated AES Encrypted Backup Engine',
      desc: 'Automated local and Google Drive cloud backups with AES encryption, database-per-company snapshots, and write-gate pause protection preventing corrupted exports.',
      icon: <Database className="w-5 h-5 text-rose-400" />,
      tag: 'Data Safety',
    },
    {
      title: 'Challan Designer & Stage 3 Studio',
      desc: 'Drag-and-drop visual layout customizer for delivery challans. Switch templates, manage header/company blocks, barcode integration, and print directly.',
      icon: <Layers className="w-5 h-5 tk-amber" />,
      tag: 'NEW Studio',
    },
    {
      title: 'GSTIN Direct API Auto-Fill',
      desc: '1-Click party creation: Enter any 15-digit GSTIN to auto-fetch Trade Name, Legal Name, Complete Address, and active filing status directly from Government servers.',
      icon: <SearchCheck className="w-5 h-5 tk-sky" />,
      tag: 'API Integration',
    },
    {
      title: 'Smart 1-Click In-Place Updater',
      desc: 'Auto-detects existing installations on user PCs. Performs seamless binary upgrades while keeping customer databases, invoices, and settings 100% untouched.',
      icon: <RefreshCw className="w-5 h-5 tk-green" />,
      tag: 'Auto-Updater',
    },
    {
      title: 'Purchase Bills & ITC Tracking',
      desc: 'Record supplier purchases, track payables, maintain supplier bill numbers, and compute input tax credit data automatically.',
      icon: <ShoppingCart className="w-5 h-5 tk-green" />,
      tag: 'Purchasing',
    },
    {
      title: 'Products & Stock Tracking',
      desc: 'Item catalog with unit prices, sale/purchase rates, MRP, minimum stock thresholds, barcode scanners, and real-time low-stock visual alerts.',
      icon: <Package className="w-5 h-5 tk-amber" />,
      tag: 'Inventory',
    },
    {
      title: 'Parties & Double-Entry Ledgers',
      desc: 'Unified customer & supplier directory with GSTIN, credit limits, payment terms, and running debit/credit ledger balance statements.',
      icon: <Users className="w-5 h-5 tk-sky" />,
      tag: 'Ledger',
    },
    {
      title: 'Business Reports & Excel Export',
      desc: '6 core financial reports (Sales, Purchase, Stock, Outstanding, Product Sales, Payment) with high-speed formatted Excel export via ClosedXML.',
      icon: <BarChart3 className="w-5 h-5 tk-sky" />,
      tag: 'Analytics',
    },
    {
      title: 'PDF Catalog Studio',
      desc: 'Build luxury wholesale lookbooks directly from inventory using 4 grid layouts and 10 branded themes with live preview and 1-tap WhatsApp sharing.',
      icon: <BookOpen className="w-5 h-5 tk-amber" />,
      tag: 'Lookbooks',
    },
  ];

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 sm:py-16 space-y-12">
      <RevealSection>
        <div className="text-center max-w-3xl mx-auto space-y-4">
          <Badge variant="gold" size="md">Product Architecture &amp; New Features</Badge>
          <h1 className="text-3xl sm:text-5xl font-grotesk font-black tk-text uppercase tracking-tight">
            {siteConfig.brand.productName}
          </h1>
          <p className="tk-text-2 text-sm sm:text-base leading-relaxed">
            Comprehensive offline-first business billing and inventory ERP on Windows Desktop. Built for maximum speed, 100% data safety, and zero downtime.
          </p>
        </div>
      </RevealSection>

      {/* STOMS Multi-Industry Software Banner: 8PM Pool Software Spotlight */}
      <RevealSection delayMs={60}>
        <div className="relative overflow-hidden rounded-2xl tk-banner-8pm p-5 sm:p-6 shadow-[0_15px_45px_rgba(16,185,129,0.12)] flex flex-col sm:flex-row items-center justify-between gap-4 backdrop-blur-xl">
          <div className="flex items-center gap-3.5">
            <div className="w-12 h-12 rounded-xl tk-badge-green flex items-center justify-center text-2xl shadow-inner shrink-0" aria-hidden="true">
              🎱
            </div>
            <div>
              <div className="flex flex-wrap items-center gap-2">
                <span className="font-grotesk font-extrabold text-sm sm:text-base tk-text">8 PM Pool &amp; Snooker Club Management</span>
                <span className="text-[11px] font-mono font-bold px-2.5 py-0.5 rounded-full tk-banner-8pm-chip">NEW v2.3 PRO</span>
              </div>
              <p className="text-[13px] tk-muted mt-1 leading-relaxed">
                Need cue sports &amp; club table billing? Dual hourly &amp; per-minute timers, 1v1 to 3v3 loser-pays tournament matching &amp; WhatsApp dues.
              </p>
            </div>
          </div>
          <button
            onClick={() => onNavigate('/8pm')}
            className="shrink-0 flex items-center gap-2 px-5 py-2.5 rounded-full tk-btn-emerald font-grotesk text-xs uppercase tracking-wider transition-all shadow-[0_0_20px_rgba(16,185,129,0.35)] cursor-pointer"
          >
            <span>Open 8 PM Club Web ➜</span>
          </button>
        </div>
      </RevealSection>

      {/* Modules 3D Grid */}
      <RevealSection delayMs={100}>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {verifiedDesktopModules.map((module) => (
            <Card key={module.title} variant="hoverable" accent="amber" padding="lg">
              <div className="flex items-center justify-between gap-2 mb-4">
                <div className="p-2.5 rounded-xl tk-pill border border-[var(--border-subtle)]">
                  {module.icon}
                </div>
                <Badge variant={module.tag.includes('NEW') ? 'gold' : 'neutral'} size="sm">
                  {module.tag}
                </Badge>
              </div>
              <h3 className="text-base font-grotesk font-bold tk-text mb-2 leading-snug">{module.title}</h3>
              <p className="text-[13px] tk-text-2 leading-relaxed">{module.desc}</p>
            </Card>
          ))}
        </div>
      </RevealSection>

      {/* Deep-Dive Spotlight: Multi-Company Architecture & Universal Master Sync */}
      <RevealSection delayMs={140}>
        <MultiCompanySyncSection onLaunchDemo={onLaunchDemo} onNavigate={onNavigate} />
      </RevealSection>

      <RevealSection delayMs={180}>
        <Card variant="glow" padding="lg" className="text-center space-y-4 max-w-2xl mx-auto border-amber-400/35">
          <div className="inline-flex p-3 rounded-2xl tk-badge-amber">
            <ShieldCheck className="w-8 h-8" />
          </div>
          <h3 className="text-xl font-grotesk font-bold tk-text">Ready to test every module in action?</h3>
          <div className="pt-2 flex flex-wrap items-center justify-center gap-3">
            <Button
              variant="gold"
              size="md"
              icon={<ArrowRight className="w-4 h-4" />}
              iconPosition="right"
              onClick={() => onNavigate('/pricing')}
            >
              View Plans &amp; Pricing
            </Button>
            <Button
              variant="secondary"
              size="md"
              onClick={() => (onLaunchDemo ? onLaunchDemo() : onNavigate('/demo'))}
            >
              🚀 Try Live Simulator (Sandbox)
            </Button>
          </div>
        </Card>
      </RevealSection>
    </div>
  );
};
