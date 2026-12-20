import React, { useMemo, useState } from 'react';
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
  Download,
  Smartphone,
  Lock,
  Undo2,
  Briefcase,
  Search,
  Warehouse,
  ExternalLink,
  CheckCircle2,
  Bot,
} from 'lucide-react';
import { MultiCompanySyncSection } from '../components/product/MultiCompanySyncSection';

type ModuleCategory =
  | 'All'
  | 'Billing & GST'
  | 'Verticals'
  | 'Sync & LAN'
  | 'Design & Print'
  | 'Security & EMS'
  | 'AI & Migration';

type ModuleStatus = 'LIVE' | 'RC' | 'BETA';

interface DesktopModuleItem {
  title: string;
  desc: string;
  icon: React.ReactNode;
  tag: string;
  category: Exclude<ModuleCategory, 'All'>;
  status: ModuleStatus;
}

const CATEGORIES: ModuleCategory[] = [
  'All',
  'Billing & GST',
  'Verticals',
  'Sync & LAN',
  'Design & Print',
  'Security & EMS',
  'AI & Migration',
];

export const ProductPage: React.FC<PageProps> = ({ onNavigate, onLaunchDemo }) => {
  const [selectedCategory, setSelectedCategory] = useState<ModuleCategory>('All');
  const [searchQuery, setSearchQuery] = useState('');

  const ecosystemEditions = [
    {
      emoji: '💊',
      title: 'SBV1 Pharma & Medical',
      badge: 'RC / PILOT',
      desc: 'Batch/FEFO, MRP, expiry blocking, Cold Storage godowns, return buckets & DL 20B/21B print.',
      path: '/pharma',
      accent: 'tk-sky',
    },
    {
      emoji: '🍽️',
      title: 'Restaurant & Hotel OS',
      badge: 'LIVE',
      desc: '3-Screen Mesh: Waiter App + Cashier POS + Kitchen KDS over local Wi-Fi with split bills.',
      path: '/restaurant',
      accent: 'tk-amber',
    },
    {
      emoji: '🖥️',
      title: '2-Counter LAN Sync',
      badge: 'LIVE',
      desc: 'Multi-PC billing on private shop Wi-Fi with collision-free INV-A/INV-B invoice series.',
      path: '/multi-counter',
      accent: 'tk-green',
    },
    {
      emoji: '📦',
      title: 'Inventory Pro',
      badge: 'LIVE',
      desc: 'Multi-godown tracking, barcode labels, low-stock thresholds & real-time stock transfers.',
      path: '/inventory-pro',
      accent: 'tk-indigo',
    },
    {
      emoji: '🎱',
      title: '8 PM Pool & Snooker',
      badge: 'LIVE v2.3',
      desc: 'Table timers, dual hourly/per-min rates, loser-pays matches, tournaments & WhatsApp dues.',
      path: '/8pm',
      accent: 'tk-green',
    },
    {
      emoji: '🏋️',
      title: 'ONYX GYM Pro',
      badge: 'SEPARATE APP',
      desc: 'Dedicated gym memberships, renewals, fee reminders & fitness studio desk billing.',
      path: '/onyx-gym',
      accent: 'tk-amber',
    },
  ];

  const verifiedDesktopModules: DesktopModuleItem[] = [
    {
      title: 'SBV1 Pharma & Medical Distributor ERP',
      desc: 'Dedicated Medical Store & Distributor engine with Salt/Company/Packing master, Schedule H/H-1/C/Narcotics flags, per-batch PTS/PTR/MRP/Cost/Rack, strict FEFO & Expiry blocking, Main + Cold Storage (2–8°C) + Dump Expiry godowns, bucketed returns, DL 20B/21B/FSSAI print, Pharma Batch Tracker reports, and 22-column Excel batch import.',
      icon: <ShieldCheck className="w-5 h-5 tk-sky" />,
      tag: 'Pharma RC',
      category: 'Verticals',
      status: 'RC',
    },
    {
      title: 'ATMS Gear (Multi-Staff Login & Immutable Audit)',
      desc: 'Two-step Firm + Staff session login (Owner, Admin, Accountant, Biller, Purchase, Viewer) with RBAC permissions, max discount caps, PBKDF2 100k password hashing, trigger-protected SystemAuditLogs, Ctrl+Shift+U Quick Switch, Idle Auto-Lock, and automatic EMS employee directory + daily attendance on login.',
      icon: <Lock className="w-5 h-5 tk-green" />,
      tag: 'ATMS RC',
      category: 'Security & EMS',
      status: 'RC',
    },
    {
      title: 'EMS & Karigar Piece-Rate Payroll (Local-Only)',
      desc: 'Integrated Employee Management System inside SBV1: employee directory, daily attendance, piece-rate production/job slips, staff advances, leave tracking, salary sessions, and PDF/Excel payroll slips. Auto-links with ATMS logins and keeps payroll data strictly local on your PC.',
      icon: <Briefcase className="w-5 h-5 tk-indigo" />,
      tag: 'EMS Built-In',
      category: 'Security & EMS',
      status: 'LIVE',
    },
    {
      title: 'S.Bill Mobile (Android Encrypted Companion)',
      desc: 'End-to-End Encrypted (AES-256-GCM + HKDF-SHA256 + AAD) sync with Desktop PC via zero-knowledge Supabase Relay. Supports 4-digit PIN + biometric lock, N2B invoice push, payment proof photo FIFO queue (max 4 pending, wiped on PC ACK), and Restaurant Waiter LAN pairing.',
      icon: <Smartphone className="w-5 h-5 tk-sky" />,
      tag: 'Mobile Beta',
      category: 'Sync & LAN',
      status: 'BETA',
    },
    {
      title: 'Complete Returns & Credit/Debit Note Lifecycle',
      desc: 'Full hybrid Sales Return and Purchase Return chain inside one atomic SQLite transaction: automatic stock reversal, party ledger updates, Double-Entry Credit/Debit Note posting, Saleable/Expired/Damaged bucket routing, CDNR/CDNUR GST feed, and printable Return PDF/Excel.',
      icon: <Undo2 className="w-5 h-5 tk-amber" />,
      tag: 'Returns Chain',
      category: 'Billing & GST',
      status: 'LIVE',
    },
    {
      title: 'Multi-Counter Retail LAN Sync',
      desc: 'Sync master products, parties, stock, and sales across multiple shop counters over local private Wi-Fi with zero internet required and collision-free invoice numbering. Note: Run strictly on a private, password-protected staff Wi-Fi network (never expose LAN ports publicly).',
      icon: <Wifi className="w-5 h-5 tk-green" />,
      tag: 'Private LAN',
      category: 'Sync & LAN',
      status: 'LIVE',
    },
    {
      title: 'Security, Recovery & Data Ownership Architecture',
      desc: '100% local-first physical per-company SQLite isolation (WAL + Foreign Keys ON), ECDSA P-256 hardware-bound offline licensing, PBKDF2-HMAC-SHA256 (100,000 iter) auth hashing, AES-256-GCM encrypted USB backups (SBUSB1), Google OAuth PKCE + DPAPI token vault, and native anti-tamper guard.',
      icon: <ShieldCheck className="w-5 h-5 tk-green" />,
      tag: 'Security Core',
      category: 'Security & EMS',
      status: 'LIVE',
    },
    {
      title: 'CPPS Gear (Cheque Printing & Party System)',
      desc: 'Print Indian CTS-2010 cheques (20+ banks including SBI, HDFC, Kotak, ICICI, Axis & Custom) directly on laser/inkjet trays with vertical center-feed rotation, auto Lakh/Crore words, Party Ledger payee auto-fill, 0.5 mm calibration nudging, A4 Payment Vouchers, and CSV history.',
      icon: <Printer className="w-5 h-5 tk-sky" />,
      tag: 'CPPS Gear',
      category: 'Design & Print',
      status: 'LIVE',
    },
    {
      title: 'P2SRS Gear (Party Product Sync Rate Smart)',
      desc: 'Automatically remembers and applies the last billed rate per Party & Product (or separate rate per Buyer + Consignee Branch) on every new bill — without ever altering your master Product rate card.',
      icon: <RefreshCw className="w-5 h-5 tk-amber" />,
      tag: 'P2SRS Gear',
      category: 'Billing & GST',
      status: 'LIVE',
    },
    {
      title: 'PCS Gear (Product Category System)',
      desc: 'Built for businesses with 800+ product variants: guided multi-step Category Cards (e.g. MAIN → QUALITY → DESIGN) replace slow flat dropdowns and auto-link combined items directly inside Sales billing.',
      icon: <Layers className="w-5 h-5 tk-indigo" />,
      tag: 'PCS Gear',
      category: 'Verticals',
      status: 'LIVE',
    },
    {
      title: 'P2PS Gear (Party Payment System)',
      desc: 'Seamless settlement engine with OFF / Simple / Pro modes right inside billing. Supports instant Cash, UPI, and Saved Bank Account receipts with atomic Receipt Voucher & Party Ledger synchronization.',
      icon: <ShieldCheck className="w-5 h-5 tk-green" />,
      tag: 'P2PS Gear',
      category: 'Billing & GST',
      status: 'LIVE',
    },
    {
      title: 'Buyer & Consignee Engine (Bill-To / Ship-To)',
      desc: 'Switch cleanly between Single Party and Buyer + Consignee billing. Select Buyer (Bill To) and separate Branch/Consignee (Ship To) while keeping GST compliance, E-Way JSON, PDFs, and Ledgers strictly on the Buyer.',
      icon: <Users className="w-5 h-5 tk-sky" />,
      tag: 'Dual Party',
      category: 'Billing & GST',
      status: 'LIVE',
    },
    {
      title: 'RCM & TDS Compliance + Ctrl+E Fast Voucher',
      desc: 'Accountant-grade double-entry vouchers with built-in GST Reverse Charge (RCM), Income Tax TDS sections (194C / 194J), searchable Account Lookup Picker, English/Hindi Help Guide, and Ctrl+E keyboard-first flow.',
      icon: <Keyboard className="w-5 h-5 tk-amber" />,
      tag: 'Accounting',
      category: 'Billing & GST',
      status: 'LIVE',
    },
    {
      title: '4-Sheet GSTR-3B Live Reconciliation & IMI Engine',
      desc: 'Export a 4-sheet live-linked GSTR-3B Excel workbook (3B, SUMMARY, FULL, PENDING) with automatic reconciliation — plus the precision IMI Engine for Yarn/Jari/Imitation billing with 3-decimal weights & bordered bills.',
      icon: <BarChart3 className="w-5 h-5 tk-green" />,
      tag: 'GST + IMI',
      category: 'Billing & GST',
      status: 'LIVE',
    },
    {
      title: 'Hardware Trader Preset & Utilities Hub',
      desc: '1-click Trader Business Profile setup with Hardware Trader presets, smart manual invoice number continuation (ignoring deleted demo bills), and a dedicated Settings → Party & Product Utilities workspace.',
      icon: <Building2 className="w-5 h-5 tk-sky" />,
      tag: 'Trader Pack',
      category: 'Verticals',
      status: 'LIVE',
    },
    {
      title: '1-Click "Send to CA" (GSTR-1, 2B & 3B + Tally XML)',
      desc: 'Send monthly GSTR-1, GSTR-2B reconciliation, and GSTR-3B Excel + JSON packs directly to your Chartered Accountant via Gmail/Outlook OAuth PKCE or Mail fallback, plus 1-Click TallyPrime XML Audit Bundle. (Verify final JSON files on GSTN portal before upload.)',
      icon: <Mail className="w-5 h-5 tk-green" />,
      tag: 'CA Bundle',
      category: 'Billing & GST',
      status: 'BETA',
    },
    {
      title: 'Legacy ERP → SBV1 Migration (.dbf / .mdb / XML)',
      desc: 'Switch from old billing software without losing data. Automatically scans Access (.mdb/.accdb), DBF/FPT, SQLite, Excel, or SBV1 Full XML packages with Smart Column Matching to import Parties, Products, Bills, and opening ledgers.',
      icon: <FileCode2 className="w-5 h-5 tk-sky" />,
      tag: 'Migration',
      category: 'AI & Migration',
      status: 'LIVE',
    },
    {
      title: 'Weaving Mill & Karkhana Factory Floor Engine',
      desc: 'Production monitoring for textile manufacturing: Loom machine tracking (Waterjet, Airjet, Rapier), Warp Beam register with run-out forecasting, sequential Cone & Bori tare weight math, and Taka production cutter.',
      icon: <Layers className="w-5 h-5 tk-green" />,
      tag: 'Textile Mill',
      category: 'Verticals',
      status: 'LIVE',
    },
    {
      title: 'Floor-to-Sales Taka Roll Picker Modal',
      desc: 'Direct bridge connecting factory floor stock to billing. Open the Taka Picker right inside the Sales invoice, tick completed rolls with exact meters, lot numbers, and roll weights, and auto-populate line items with zero re-typing.',
      icon: <Package className="w-5 h-5 tk-indigo" />,
      tag: 'Floor Sync',
      category: 'Verticals',
      status: 'LIVE',
    },
    {
      title: 'Selective Multi-Company Sync Pool',
      desc: 'Run unlimited business firms with custom catalog sharing. Select exactly which companies participate in the master sync pool while keeping independent retail shops, kirana stores, or personal firms 100% isolated.',
      icon: <Building2 className="w-5 h-5 tk-sky" />,
      tag: 'Multi-Firm',
      category: 'Sync & LAN',
      status: 'LIVE',
    },
    {
      title: 'Smart Business Setup Wizard (Industry Packs)',
      desc: 'Fast 1-click onboarding packs: Surat Kapad & Textile, Wholesale Trading & Distribution, Retail & Supermarket POS, Restaurant & Cafe, and Yarn/Cone-Bori Manufacturing. Auto-configures units (Taka, Meters, Bori, PCS) and tax profiles.',
      icon: <Sparkles className="w-5 h-5 tk-amber" />,
      tag: 'Onboarding',
      category: 'Verticals',
      status: 'LIVE',
    },
    {
      title: 'BOS E-Way Bill & Dispatch Engine',
      desc: 'Rule 138 helper: 1-click NIC JSON payload generation, embedded WebView2 assistive portal workflow, SHA-256 PDF vault verification, checkpoint recovery, and multi-invoice batch dispatch. (Direct government API not included.)',
      icon: <Truck className="w-5 h-5 tk-sky" />,
      tag: 'E-Way Beta',
      category: 'Billing & GST',
      status: 'BETA',
    },
    {
      title: 'Visual Node Engine (BNVE)',
      desc: 'Drag-and-drop DAG node-graph formula editor for multi-tier manufacturing calculations, textile weight-to-meters conversions, batch equations, and PIN-protected custom enterprise rules.',
      icon: <Cpu className="w-5 h-5 tk-amber" />,
      tag: 'BNVE Beta',
      category: 'AI & Migration',
      status: 'BETA',
    },
    {
      title: 'Universal Excel Bulk Import & Deduplication',
      desc: 'Migrate thousands of parties and products in seconds with standardized Excel (.xlsx) templates, strict schema validation, GSTIN deduplication, and 2-step preview.',
      icon: <Table className="w-5 h-5 tk-green" />,
      tag: 'Excel Import',
      category: 'AI & Migration',
      status: 'LIVE',
    },
    {
      title: 'Rapid Billing & Keyboard Shortcut Engine',
      desc: 'Built for high-speed counter billing. Quick party picker via Ctrl+P in Sales & Purchase, instant Party creation via Ctrl+N, rapid edit via Ctrl+E, and full shortcut key rebinding.',
      icon: <Keyboard className="w-5 h-5 tk-amber" />,
      tag: 'Shortcuts',
      category: 'Billing & GST',
      status: 'LIVE',
    },
    {
      title: 'AI Purchase Bill Import & Scanner + Sam Bot',
      desc: 'Upload PDF vendor bills to extract line items, validate GSTIN checksums, test GST math recipes, and review side-by-side (with manual fallback). Includes Sam AI Assistant for guided accounting entry.',
      icon: <Sparkles className="w-5 h-5 tk-indigo" />,
      tag: 'AI Beta',
      category: 'AI & Migration',
      status: 'BETA',
    },
    {
      title: 'Restaurant POS & Live Table Management',
      desc: 'Fast dine-in, takeaway & delivery billing with interactive table status tiles, Veg/Non-Veg/Egg tagging, multi-round KOTs, cashier PIN switcher, and 3-way split payments (Cash+UPI+Card).',
      icon: <UtensilsCrossed className="w-5 h-5 tk-amber" />,
      tag: 'Restaurant',
      category: 'Verticals',
      status: 'LIVE',
    },
    {
      title: 'Zero-Trust LAN KDS & Waiter Pairing',
      desc: 'Sync cashier registers with kitchen displays and Waiter tablets over private local Wi-Fi without internet. Powered by Kestrel with 4-digit OTP pairing, mutual HMAC-SHA256 handshake, sequence dedup, RBAC, and durable MutationJournal.',
      icon: <Wifi className="w-5 h-5 tk-green" />,
      tag: 'KDS Mesh',
      category: 'Sync & LAN',
      status: 'LIVE',
    },
    {
      title: 'WhatsApp Invoice Dispatch (Chrome / Brave Ext.)',
      desc: 'Send invoice PDFs & payment reminders via WhatsApp Web directly from SBV1 with zero paid WhatsApp API credits, strict party mobile lineage checks, and double DOM header verification before sending.',
      icon: <Mail className="w-5 h-5 tk-green" />,
      tag: 'WhatsApp Ext',
      category: 'Sync & LAN',
      status: 'LIVE',
    },
    {
      title: 'GST Sales & 58mm / 80mm Thermal Engine',
      desc: 'Instant GST & Non-GST invoices with CGST, SGST, IGST calculations, HSN codes, discounts, UPI QR codes, 58mm/80mm ESC/POS thermal receipts, and A4/A5 PDF invoices.',
      icon: <FileText className="w-5 h-5 tk-sky" />,
      tag: 'Core ERP',
      category: 'Billing & GST',
      status: 'LIVE',
    },
    {
      title: 'SEZ & Zero-Rated Export Compliance',
      desc: 'Special Economic Zone (SEZ) supplies under GST Law with LUT (SEZWOP) / IGST (SEZWP) payment routes, custom invoice series, and proper tax treatment.',
      icon: <ShieldCheck className="w-5 h-5 tk-green" />,
      tag: 'GST Law',
      category: 'Billing & GST',
      status: 'LIVE',
    },
    {
      title: 'Global Financial Year Context Switcher',
      desc: 'Switch cleanly between FY 2024-25, FY 2025-26, and FY 2026-27 without restarting. Automatically isolates accounting periods, bill counters, and ledgers.',
      icon: <Calendar className="w-5 h-5 tk-sky" />,
      tag: 'Accounting',
      category: 'Billing & GST',
      status: 'LIVE',
    },
    {
      title: 'Hindu Panchang & Indian Festival Calendar (2026–2040)',
      desc: 'Built-in multi-year Indian business calendar covering major festivals, muhurat awareness, and seasonal planning right inside your desktop ERP workspace.',
      icon: <Calendar className="w-5 h-5 tk-amber" />,
      tag: 'India Ready',
      category: 'Verticals',
      status: 'LIVE',
    },
    {
      title: 'Automated AES Encrypted Backup & Restore',
      desc: 'Rotating hourly/daily/weekly local SQLite backups (WAL-safe), pre-migration verified auto-backup (5 snapshots), AES-256-GCM USB backups, Google Drive BYOS backup, and write-gate pause protection.',
      icon: <Database className="w-5 h-5 text-rose-400" />,
      tag: 'Data Safety',
      category: 'Security & EMS',
      status: 'LIVE',
    },
    {
      title: 'Challan, Invoice & Excel Visual Designers',
      desc: 'Drag-and-drop visual studios for Invoices, Delivery Challans, Sales Reports, and Excel layouts with barcodes, custom headers, UPI QR blocks, and template switching.',
      icon: <Layers className="w-5 h-5 tk-amber" />,
      tag: '4 Designers',
      category: 'Design & Print',
      status: 'LIVE',
    },
    {
      title: 'GSTIN Direct API Auto-Fill',
      desc: 'Enter any 15-digit GSTIN to auto-fetch Trade Name, Legal Name, Address, and filing status (₹100/mo add-on or included in PRO Bundle with 30 auto-fills/month).',
      icon: <SearchCheck className="w-5 h-5 tk-sky" />,
      tag: 'API Add-On',
      category: 'Billing & GST',
      status: 'LIVE',
    },
    {
      title: 'Smart 1-Click In-Place Updater',
      desc: 'Auto-detects existing installs and upgrades binaries cleanly while keeping all company SQLite databases, invoices, and settings untouched.',
      icon: <RefreshCw className="w-5 h-5 tk-green" />,
      tag: 'Updater',
      category: 'Security & EMS',
      status: 'LIVE',
    },
    {
      title: 'Purchase Bills & ITC Tracking',
      desc: 'Record supplier purchases, track payables, maintain supplier bill numbers, and compute Input Tax Credit (ITC) data automatically.',
      icon: <ShoppingCart className="w-5 h-5 tk-green" />,
      tag: 'Purchasing',
      category: 'Billing & GST',
      status: 'LIVE',
    },
    {
      title: 'Products, Stock & Multi-Godown Tracking',
      desc: 'Item catalog with unit prices, MRP, minimum stock alerts, barcode scanning, custom fields JSON, and warehouse/godown inward-outward stock ledger.',
      icon: <Warehouse className="w-5 h-5 tk-amber" />,
      tag: 'Inventory',
      category: 'Verticals',
      status: 'LIVE',
    },
    {
      title: 'Parties & Double-Entry Ledgers',
      desc: 'Unified customer & supplier directory with GSTIN, credit limits, payment terms, Trial Balance, P&L, Balance Sheet, and running Dr/Cr statements.',
      icon: <Users className="w-5 h-5 tk-sky" />,
      tag: 'Ledger',
      category: 'Billing & GST',
      status: 'LIVE',
    },
    {
      title: 'Business Reports & Excel Export',
      desc: '6+ core financial reports (Sales, Purchase, Stock, Outstanding, Product Sales, Payment) plus IMI & Pharma reports with fast ClosedXML Excel export.',
      icon: <BarChart3 className="w-5 h-5 tk-sky" />,
      tag: 'Analytics',
      category: 'Design & Print',
      status: 'LIVE',
    },
    {
      title: 'PDF Catalog Studio',
      desc: 'Build wholesale lookbooks directly from inventory using 4 grid layouts and 10 branded themes with live preview and WhatsApp sharing.',
      icon: <BookOpen className="w-5 h-5 tk-amber" />,
      tag: 'Lookbooks',
      category: 'Design & Print',
      status: 'LIVE',
    },
  ];

  const filteredModules = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return verifiedDesktopModules.filter((m) => {
      const catMatch = selectedCategory === 'All' || m.category === selectedCategory;
      const textMatch =
        !q ||
        m.title.toLowerCase().includes(q) ||
        m.desc.toLowerCase().includes(q) ||
        m.tag.toLowerCase().includes(q) ||
        m.category.toLowerCase().includes(q);
      return catMatch && textMatch;
    });
  }, [selectedCategory, searchQuery]);

  const statusPillClass = (status: ModuleStatus) => {
    if (status === 'LIVE') return 'bg-emerald-500/15 text-emerald-400 border border-emerald-500/30';
    if (status === 'RC') return 'bg-sky-500/15 text-sky-400 border border-sky-500/30';
    return 'bg-amber-500/15 text-amber-400 border border-amber-500/30';
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 sm:py-16 space-y-12">
      {/* Hero Header */}
      <RevealSection>
        <div className="text-center max-w-3xl mx-auto space-y-4">
          <Badge variant="gold" size="md">Complete Ecosystem &amp; Feature Catalog</Badge>
          <h1 className="text-3xl sm:text-5xl font-grotesk font-black tk-text uppercase tracking-tight">
            {siteConfig.brand.productName}
          </h1>
          <p className="tk-text-2 text-sm sm:text-base leading-relaxed">
            Offline-first Indian business billing, accounting, and vertical ERP on Windows Desktop + Android Companion. Built for real daily businesses — 100% local data ownership, zero vendor lock-in.
          </p>
          <div className="flex flex-wrap items-center justify-center gap-2 pt-2 text-[11px] font-mono">
            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full tk-pill border border-[var(--border-subtle)] tk-text-2">
              <CheckCircle2 className="w-3.5 h-3.5 tk-green" /> Udyam MSME-Registered Startup
            </span>
            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full tk-pill border border-[var(--border-subtle)] tk-text-2">
              <ShieldCheck className="w-3.5 h-3.5 tk-sky" /> Real Businesses Active Daily
            </span>
            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full tk-pill border border-[var(--border-subtle)] tk-text-2">
              <Database className="w-3.5 h-3.5 tk-amber" /> 35-Day Full Free Trial
            </span>
          </div>
        </div>
      </RevealSection>

      {/* Downloadable AI-Ready Catalog & Guides Banner */}
      <RevealSection delayMs={40}>
        <Card variant="glow" padding="lg" className="border-sky-400/35">
          <div className="flex flex-col lg:flex-row items-start lg:items-center justify-between gap-5">
            <div className="flex items-start gap-4">
              <div className="w-12 h-12 rounded-2xl tk-pill border border-[var(--border-subtle)] flex items-center justify-center shrink-0">
                <Bot className="w-6 h-6 tk-sky" />
              </div>
              <div className="space-y-1.5">
                <div className="flex flex-wrap items-center gap-2">
                  <h2 className="font-grotesk font-extrabold text-base sm:text-lg tk-text">
                    Download Complete SBV1 AI Catalog &amp; Workflow (.txt)
                  </h2>
                  <Badge variant="gold" size="sm">AI-READY GUIDE</Badge>
                </div>
                <p className="text-[13px] tk-text-2 leading-relaxed max-w-2xl">
                  Simple plain-text guide with every SBV1 gear, workflow, pricing, competitor summary &amp; honest Live/RC/Beta status. Read it yourself — or paste/upload it to ChatGPT, Claude, or Gemini and ask <em>&ldquo;Mera yeh business hai, mere liye kaunsa SBV1 option best hai?&rdquo;</em>
                </p>
              </div>
            </div>
            <div className="flex flex-wrap items-center gap-2.5 shrink-0">
              <a
                href="/SBV1_COMPLETE_AI_CATALOG.txt"
                download="SBV1_COMPLETE_AI_CATALOG.txt"
                className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl tk-btn-primary text-xs font-grotesk font-bold uppercase tracking-wider shadow-md"
              >
                <Download className="w-4 h-4" />
                <span>AI Catalog (.txt)</span>
              </a>
              <a
                href="/docs/Signatures_Bill_Restaurant_Hotel_OS_Guide.pdf"
                download="Signatures_Bill_Restaurant_Hotel_OS_Guide.pdf"
                className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl tk-pill border border-[var(--border-subtle)] text-xs font-grotesk font-semibold tk-text hover:opacity-90 transition"
              >
                <FileText className="w-4 h-4 tk-amber" />
                <span>Restaurant OS PDF</span>
              </a>
              <button
                onClick={() => onNavigate('/updates')}
                className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl tk-badge-amber text-xs font-grotesk font-extrabold uppercase tracking-wider cursor-pointer hover:opacity-90 transition"
              >
                <span>Patch List (ENGINE / GEAR)</span>
              </button>
              <button
                onClick={() => onNavigate('/download')}
                className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl tk-pill border border-[var(--border-subtle)] text-xs font-grotesk font-semibold tk-text hover:opacity-90 transition cursor-pointer"
              >
                <Download className="w-4 h-4 tk-green" />
                <span>Download Installer</span>
              </button>
            </div>
          </div>
        </Card>
      </RevealSection>

      {/* STOMS Multi-Console Edition Hub */}
      <RevealSection delayMs={70}>
        <div className="space-y-4">
          <div className="flex flex-wrap items-end justify-between gap-2">
            <div>
              <h2 className="text-xl sm:text-2xl font-grotesk font-extrabold tk-text">
                STOMS Multi-Industry Suite
              </h2>
              <p className="text-[13px] tk-muted">
                Jump straight to dedicated industry editions under the S TOM&rsquo;S Enterprises umbrella.
              </p>
            </div>
            <div className="flex items-center gap-3 text-xs">
              <a
                href="https://www.youtube.com/@SBV1ERP"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 tk-text-2 hover:tk-text transition"
              >
                <ExternalLink className="w-3.5 h-3.5 text-red-400" /> YouTube @SBV1ERP
              </a>
              <a
                href="https://www.linkedin.com/company/s-toms/"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 tk-text-2 hover:tk-text transition"
              >
                <ExternalLink className="w-3.5 h-3.5 tk-sky" /> LinkedIn S TOM&rsquo;S
              </a>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {ecosystemEditions.map((ed) => (
              <button
                key={ed.path}
                onClick={() => onNavigate(ed.path)}
                className="text-left rounded-2xl p-4 tk-pill border border-[var(--border-subtle)] hover:border-amber-400/50 transition-all cursor-pointer group"
              >
                <div className="flex items-center justify-between gap-2 mb-2">
                  <span className="text-2xl" aria-hidden="true">{ed.emoji}</span>
                  <span className="text-[10px] font-mono font-bold px-2 py-0.5 rounded-full bg-[var(--bg-surface)] border border-[var(--border-subtle)] tk-text-2">
                    {ed.badge}
                  </span>
                </div>
                <div className="flex items-center justify-between gap-2">
                  <h3 className="font-grotesk font-bold text-sm tk-text group-hover:underline">{ed.title}</h3>
                  <ArrowRight className={`w-4 h-4 shrink-0 ${ed.accent}`} />
                </div>
                <p className="text-[12px] tk-muted mt-1 leading-relaxed">{ed.desc}</p>
              </button>
            ))}
          </div>
        </div>
      </RevealSection>

      {/* Filter & Search Bar + Honest Status Legend */}
      <RevealSection delayMs={90}>
        <div className="space-y-4">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-3">
            <div className="flex flex-wrap gap-2">
              {CATEGORIES.map((cat) => {
                const active = selectedCategory === cat;
                return (
                  <button
                    key={cat}
                    onClick={() => setSelectedCategory(cat)}
                    className={`px-3.5 py-1.5 rounded-full text-xs font-grotesk font-semibold transition cursor-pointer ${
                      active
                        ? 'tk-btn-primary shadow-sm'
                        : 'tk-pill border border-[var(--border-subtle)] tk-text-2 hover:tk-text'
                    }`}
                  >
                    {cat}
                  </button>
                );
              })}
            </div>
            <div className="relative w-full md:w-64 shrink-0">
              <Search className="w-4 h-4 tk-muted absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search gears & features..."
                className="w-full pl-9 pr-3 py-2 rounded-xl text-xs tk-pill border border-[var(--border-subtle)] tk-text placeholder:opacity-60 focus:outline-none focus:border-amber-400/60"
              />
            </div>
          </div>

          <div className="flex flex-wrap items-center justify-between gap-2 text-[11px] font-mono tk-muted">
            <span>Showing {filteredModules.length} of {verifiedDesktopModules.length} verified modules</span>
            <div className="flex flex-wrap items-center gap-2">
              <span className={`px-2 py-0.5 rounded-full ${statusPillClass('LIVE')}`}>LIVE = Ready Now</span>
              <span className={`px-2 py-0.5 rounded-full ${statusPillClass('RC')}`}>RC = Finalizing Release</span>
              <span className={`px-2 py-0.5 rounded-full ${statusPillClass('BETA')}`}>BETA = Assistive / Pilot</span>
            </div>
          </div>
        </div>
      </RevealSection>

      {/* Modules Grid */}
      <RevealSection delayMs={110}>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredModules.map((module) => (
            <Card key={module.title} variant="hoverable" accent="amber" padding="lg">
              <div className="flex items-center justify-between gap-2 mb-4">
                <div className="p-2.5 rounded-xl tk-pill border border-[var(--border-subtle)]">
                  {module.icon}
                </div>
                <div className="flex items-center gap-1.5">
                  <span className={`text-[10px] font-mono font-bold px-2 py-0.5 rounded-full ${statusPillClass(module.status)}`}>
                    {module.status}
                  </span>
                  <Badge variant="neutral" size="sm">{module.tag}</Badge>
                </div>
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

      {/* Trust & CTA Footer */}
      <RevealSection delayMs={180}>
        <Card variant="glow" padding="lg" className="text-center space-y-4 max-w-3xl mx-auto border-amber-400/35">
          <div className="inline-flex p-3 rounded-2xl tk-badge-amber">
            <ShieldCheck className="w-8 h-8" />
          </div>
          <h3 className="text-xl font-grotesk font-bold tk-text">Ready to test every module in action?</h3>
          <p className="text-[13px] tk-text-2 max-w-xl mx-auto">
            Built by <strong>S TOM&rsquo;S Enterprises &amp; Signatures IT Groups</strong> (Nanpura, Surat, Gujarat — Udyam MSME-registered startup). Genuine business software with 35-day full free trial and same-day support ({siteConfig.contact.phone}).
          </p>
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
              Try Live Simulator (Sandbox)
            </Button>
            <a
              href="/SBV1_COMPLETE_AI_CATALOG.txt"
              download="SBV1_COMPLETE_AI_CATALOG.txt"
              className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl tk-pill border border-[var(--border-subtle)] text-xs font-grotesk font-bold tk-text hover:opacity-90 transition"
            >
              <Download className="w-4 h-4 tk-sky" />
              Download AI Catalog (.txt)
            </a>
          </div>
        </Card>
      </RevealSection>
    </div>
  );
};
