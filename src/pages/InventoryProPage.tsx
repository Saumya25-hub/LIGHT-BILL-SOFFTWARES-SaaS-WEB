import React, { useMemo, useState } from 'react';
import type { PageProps } from './HomePage';
import { Card } from '../components/ui/Card';
import { RevealSection } from '../components/ui/RevealSection';
import {
  Package,
  Barcode,
  Warehouse,
  ArrowRight,
  Download,
  CheckCircle2,
  AlertTriangle,
  Search,
  RefreshCw,
  Layers,
  ShieldCheck,
  Database,
  Printer,
  ArrowLeftRight,
  FileSpreadsheet,
  Sparkles,
} from 'lucide-react';

interface StockItem {
  sku: string;
  barcode: string;
  name: string;
  godown: 'Main Showroom' | 'Surat Godown A' | 'Dispatch Bay B';
  batch: string;
  qty: number;
  unit: string;
  reorderAt: number;
  mrp: number;
}

const INITIAL_STOCK: StockItem[] = [
  {
    sku: 'SKU-4012',
    barcode: '8904109204012',
    name: 'Cotton Combed Yarn 40s (Box)',
    godown: 'Surat Godown A',
    batch: 'LOT-26-A9',
    qty: 142,
    unit: 'Boxes',
    reorderAt: 40,
    mrp: 4850,
  },
  {
    sku: 'SKU-1189',
    barcode: '8904109201189',
    name: 'Premium Banarasi Viscose Thaan',
    godown: 'Main Showroom',
    batch: 'THN-08-B2',
    qty: 18,
    unit: 'Mtrs',
    reorderAt: 25,
    mrp: 1240,
  },
  {
    sku: 'SKU-7740',
    barcode: '8904109207740',
    name: 'Thermal Paper Roll 80mm x 50m',
    godown: 'Dispatch Bay B',
    batch: 'PRM-26-C4',
    qty: 310,
    unit: 'Rolls',
    reorderAt: 60,
    mrp: 95,
  },
  {
    sku: 'SKU-5521',
    barcode: '8904109205521',
    name: 'Industrial Overlock Cone Thread',
    godown: 'Surat Godown A',
    batch: 'IND-19-K1',
    qty: 24,
    unit: 'Cones',
    reorderAt: 30,
    mrp: 310,
  },
];

export const InventoryProPage: React.FC<PageProps> = ({ onNavigate, onLaunchDemo }) => {
  const [stockItems, setStockItems] = useState<StockItem[]>(INITIAL_STOCK);
  const [selectedGodown, setSelectedGodown] = useState<'ALL' | StockItem['godown']>('ALL');
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedSku, setSelectedSku] = useState<string>(INITIAL_STOCK[0].sku);

  const filteredItems = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return stockItems.filter((item) => {
      const matchGodown = selectedGodown === 'ALL' || item.godown === selectedGodown;
      const matchText =
        !q ||
        item.name.toLowerCase().includes(q) ||
        item.sku.toLowerCase().includes(q) ||
        item.barcode.includes(q);
      return matchGodown && matchText;
    });
  }, [stockItems, selectedGodown, searchQuery]);

  const activeItem =
    stockItems.find((i) => i.sku === selectedSku) || filteredItems[0] || stockItems[0];

  const adjustStock = (sku: string, delta: number) => {
    setStockItems((prev) =>
      prev.map((item) =>
        item.sku === sku ? { ...item, qty: Math.max(0, item.qty + delta) } : item
      )
    );
  };

  const scrollToSection = (id: string) => {
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  const capabilities = [
    {
      icon: Barcode,
      badge: '1D / EAN-13 / QR',
      title: 'Instant USB & Bluetooth Barcode Scanning',
      desc: 'Generate, print, and scan custom product barcodes in under 5ms. Works seamlessly on standard 58mm/80mm thermal rolls and sticky barcode label printers.',
      benefit: 'Zero manual SKU typing errors at busy retail or wholesale counters.',
      accent: 'amber' as const,
    },
    {
      icon: Warehouse,
      badge: 'MULTI-GODOWN',
      title: 'Storefront + Warehouse Bin Transfers',
      desc: 'Track real-time quantities across multiple storage rooms, showrooms, and factory floors. Record internal stock transfers with full serial & timestamp trails.',
      benefit: 'Know the exact rack and godown count before promising buyer dispatch.',
      accent: 'sky' as const,
    },
    {
      icon: Layers,
      badge: 'LOT & EXPIRY',
      title: 'Batch, Expiry & Dead-Stock Audit',
      desc: 'Automatic FIFO valuation, expiry countdown alerts, and non-moving SKU aging reports highlight capital locked up in slow inventory.',
      benefit: 'Stop expiry write-offs and recover dead-stock working capital fast.',
      accent: 'emerald' as const,
    },
    {
      icon: ArrowLeftRight,
      badge: 'TEXTILE & MILL',
      title: 'Taka Roll, Meter & GSM Tracking',
      desc: 'Purpose-built for Surat textile wholesalers and weaving mills: track lot numbers, exact cut meters, piece weight in Kg, and party reserve locks.',
      benefit: '1-click taka selection straight inside your GST sales invoice.',
      accent: 'amber' as const,
    },
    {
      icon: FileSpreadsheet,
      badge: 'EXCEL + XML',
      title: 'Bulk Catalog Import & Physical Verification',
      desc: 'Import thousands of SKUs, HSN codes, GST slabs, and opening balances from Excel or Tally XML in seconds, plus reconcile physical counts via spreadsheet.',
      benefit: 'Migrate from legacy billing tools in under 5 minutes without downtime.',
      accent: 'sky' as const,
    },
    {
      icon: RefreshCw,
      badge: 'LAN & SYNC',
      title: '2-Counter Store LAN & Multi-Firm Sync Pool',
      desc: 'Deduct inventory atomically across Master and Satellite counters over local Wi-Fi/LAN, while optionally sharing item masters across sister firms.',
      benefit: 'Concurrent billing on 2 PCs with zero negative-stock race conditions.',
      accent: 'indigo' as const,
    },
  ];

  const comparisonRows = [
    {
      metric: 'Barcode & Lookup Latency',
      cloud: '350ms - 2,000ms web API round-trip per scan',
      stoms: '0ms instant local SQLite WAL memory lookup',
    },
    {
      metric: 'Internet Outage Resilience',
      cloud: 'Counter halts completely when Wi-Fi drops',
      stoms: '100% air-gapped — bill & manage stock permanently offline',
    },
    {
      metric: 'Multi-Godown & Taka Roll Support',
      cloud: 'Generic quantity only or expensive ERP add-ons',
      stoms: 'Built-in multi-godown transfers, lots, batches & meters',
    },
    {
      metric: 'Label Printer Driver Support',
      cloud: 'Browser print dialog quirks & misaligned PDF margins',
      stoms: 'Native .NET 8 raw ESC/POS & TSV thermal barcode spooler',
    },
    {
      metric: 'Annual Renewal Burden',
      cloud: '₹6,000 - ₹24,000/yr recurring per warehouse user',
      stoms: 'Included inside SBV1 commercial plan with 35-day full trial',
    },
  ];

  return (
    <div className="w-full tk-text pb-24 font-sans space-y-20 sm:space-y-24">
      {/* 01. Hero Section */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-6 sm:pt-10">
        <RevealSection>
          <div className="text-center max-w-4xl mx-auto space-y-6">
            <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full tk-badge-amber shadow-[0_0_20px_rgba(245,158,11,0.18)]">
              <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" aria-hidden="true" />
              <span className="text-xs font-mono font-bold tracking-wider uppercase">
                STOMS SBV1 • INVENTORY PRO // WAREHOUSE &amp; STOCK SUITE
              </span>
            </div>

            <h1 className="font-grotesk font-black text-4xl sm:text-5xl lg:text-6xl tracking-tight tk-text uppercase leading-[1.08]">
              Zero-Lag Warehouse,{' '}
              <span className="tk-gold-grad">Barcode &amp; Godown</span> Control.
            </h1>

            <p className="text-sm sm:text-lg tk-text-2 max-w-2xl mx-auto leading-relaxed">
              Built for wholesalers, supermarkets, textile traders, and manufacturing godowns. Print EAN-13 barcodes, track live multi-godown stock, prevent stock-outs, and bill at 0ms speed with 100% local data ownership.
            </p>

            <div className="flex flex-wrap items-center justify-center gap-3.5 pt-2">
              <button
                onClick={() => (onLaunchDemo ? onLaunchDemo() : onNavigate('/demo'))}
                className="flex items-center gap-2 px-7 py-3.5 rounded-full tk-btn-gold font-grotesk font-black text-xs sm:text-sm uppercase tracking-wider shadow-[0_0_28px_rgba(245,158,11,0.35)] hover:scale-[1.03] active:scale-95 transition-all cursor-pointer"
              >
                <Sparkles className="w-4 h-4" />
                <span>Launch Live Simulator</span>
                <ArrowRight className="w-4 h-4" />
              </button>

              <button
                onClick={() => onNavigate('/download')}
                className="flex items-center gap-2 px-6 py-3.5 rounded-full tk-btn-primary font-grotesk font-bold text-xs sm:text-sm shadow-md hover:scale-[1.02] active:scale-95 transition-all cursor-pointer"
              >
                <Download className="w-4 h-4" />
                <span>Download Windows (.exe)</span>
              </button>

              <button
                onClick={() => scrollToSection('warehouse-live')}
                className="flex items-center gap-2 px-6 py-3.5 rounded-full tk-btn-secondary font-grotesk font-bold text-xs sm:text-sm transition-all cursor-pointer"
              >
                <Barcode className="w-4 h-4 tk-amber" />
                <span>Inspect Live Stock Widget</span>
              </button>
            </div>

            {/* Metrics Strip */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 pt-4 max-w-3xl mx-auto text-left">
              <div className="p-3.5 rounded-2xl tk-surface border border-[var(--border-subtle)]">
                <div className="font-mono font-black text-base sm:text-lg tk-amber">0 ms</div>
                <div className="text-[11px] font-semibold tk-muted mt-0.5">SQLite Stock Lookup</div>
              </div>
              <div className="p-3.5 rounded-2xl tk-surface border border-[var(--border-subtle)]">
                <div className="font-mono font-black text-base sm:text-lg tk-sky">EAN-13 / QR</div>
                <div className="text-[11px] font-semibold tk-muted mt-0.5">Thermal Sticker Engine</div>
              </div>
              <div className="p-3.5 rounded-2xl tk-surface border border-[var(--border-subtle)]">
                <div className="font-mono font-black text-base sm:text-lg tk-green">Multi-Godown</div>
                <div className="text-[11px] font-semibold tk-muted mt-0.5">Rack &amp; Lot Transfers</div>
              </div>
              <div className="p-3.5 rounded-2xl tk-surface border border-[var(--border-subtle)]">
                <div className="font-mono font-black text-base sm:text-lg tk-indigo">35 Days</div>
                <div className="text-[11px] font-semibold tk-muted mt-0.5">Full Trial • ₹0 Card</div>
              </div>
            </div>
          </div>
        </RevealSection>
      </section>

      {/* 02. Interactive Warehouse & Barcode Live Stock Inspector */}
      <section id="warehouse-live" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <RevealSection delayMs={60}>
          <Card padding="lg" variant="glow" className="space-y-6 border-[var(--accent-border)]">
            <div className="flex flex-wrap items-center justify-between gap-4 border-b border-[var(--border-subtle)] pb-5">
              <div>
                <div className="flex items-center gap-2 text-xs font-mono font-bold uppercase tracking-wider tk-sky mb-1">
                  <Package className="w-4 h-4" />
                  <span>INTERACTIVE WAREHOUSE &amp; BARCODE CONSOLE</span>
                </div>
                <h2 className="text-2xl sm:text-3xl font-grotesk font-black tk-text tracking-tight">
                  Simulate Live Stock Dispatch &amp; Thermal Labels
                </h2>
                <p className="text-[13px] tk-text-2 mt-1">
                  Filter across storage godowns, adjust stock in real time (+1 / -1), or click any row to inspect its ready-to-print barcode sticker.
                </p>
              </div>

              <div className="flex flex-wrap items-center gap-2">
                {(['ALL', 'Main Showroom', 'Surat Godown A', 'Dispatch Bay B'] as const).map((g) => (
                  <button
                    key={g}
                    onClick={() => setSelectedGodown(g)}
                    className={`px-3 py-1.5 rounded-full text-xs font-semibold transition-all cursor-pointer ${
                      selectedGodown === g ? 'tk-btn-gold' : 'tk-btn-secondary'
                    }`}
                  >
                    {g === 'ALL' ? 'All Godowns' : g}
                  </button>
                ))}
              </div>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
              {/* Left: Filterable Warehouse Table */}
              <div className="lg:col-span-8 space-y-4">
                <div className="relative">
                  <Search className="w-4 h-4 tk-muted absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
                  <input
                    type="text"
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    placeholder="Search SKU, item name, or scan EAN-13 barcode (e.g. 8904109204012)..."
                    className="w-full pl-10 pr-4 py-2.5 rounded-xl border border-[var(--border-strong)] tk-surface text-xs sm:text-sm tk-text placeholder:text-[var(--text-muted)] outline-none focus:border-[var(--accent-amber)]"
                  />
                </div>

                <div className="overflow-x-auto rounded-2xl border border-[var(--border-subtle)] tk-surface">
                  <table className="w-full text-left text-xs sm:text-[13px]">
                    <thead>
                      <tr className="border-b border-[var(--border-subtle)] tk-pill tk-muted uppercase text-[11px] font-mono">
                        <th className="py-3 px-2.5 sm:px-4">Item &amp; SKU</th>
                        <th className="py-3 px-4 hidden sm:table-cell">Godown</th>
                        <th className="py-3 px-2 sm:px-4">Stock</th>
                        <th className="py-3 px-4 hidden sm:table-cell">Status</th>
                        <th className="py-3 px-2.5 sm:px-4 text-right">Adjust</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-[var(--border-subtle)]">
                      {filteredItems.map((item) => {
                        const isLow = item.qty < item.reorderAt;
                        const isSelected = activeItem?.sku === item.sku;
                        return (
                          <tr
                            key={item.sku}
                            onClick={() => setSelectedSku(item.sku)}
                            className={`cursor-pointer transition-colors ${
                              isSelected ? 'bg-[var(--accent-soft)]' : 'hover:bg-[var(--bg-pill)]'
                            }`}
                          >
                            <td className="py-3 px-2.5 sm:px-4 max-w-[125px] sm:max-w-none">
                              <div className="font-bold tk-text truncate">{item.name}</div>
                              <div className="text-[11px] font-mono tk-muted truncate">
                                {item.sku} • <span className="sm:hidden">{isLow ? 'Low' : 'Healthy'}</span><span className="hidden sm:inline">{item.barcode}</span>
                              </div>
                            </td>
                            <td className="py-3 px-4 tk-text-2 font-medium whitespace-nowrap hidden sm:table-cell">
                              {item.godown}
                            </td>
                            <td className="py-3 px-2 sm:px-4 font-mono font-bold tk-text whitespace-nowrap">
                              {item.qty} <span className="hidden sm:inline">{item.unit}</span>
                            </td>
                            <td className="py-3 px-4 whitespace-nowrap hidden sm:table-cell">
                              {isLow ? (
                                <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-[11px] font-semibold bg-[var(--badge-rose-bg)] border border-[var(--badge-rose-border)] tk-rose">
                                  <AlertTriangle className="w-3 h-3" />
                                  <span>Low (&lt;{item.reorderAt})</span>
                                </span>
                              ) : (
                                <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full tk-badge-green">
                                  <CheckCircle2 className="w-3 h-3" />
                                  <span>Healthy</span>
                                </span>
                              )}
                            </td>
                            <td className="py-3 px-2.5 sm:px-4 text-right whitespace-nowrap">
                              <div
                                className="inline-flex items-center gap-1"
                                onClick={(e) => e.stopPropagation()}
                              >
                                <button
                                  type="button"
                                  onClick={() => adjustStock(item.sku, -5)}
                                  className="px-2 py-1 rounded-lg tk-btn-secondary text-xs font-bold cursor-pointer"
                                  title="Dispatch 5 units"
                                >
                                  -5
                                </button>
                                <button
                                  type="button"
                                  onClick={() => adjustStock(item.sku, 5)}
                                  className="px-2 py-1 rounded-lg tk-btn-gold text-xs font-black cursor-pointer"
                                  title="Receive 5 units"
                                >
                                  +5
                                </button>
                              </div>
                            </td>
                          </tr>
                        );
                      })}
                      {filteredItems.length === 0 && (
                        <tr>
                          <td colSpan={5} className="py-8 text-center text-xs tk-muted">
                            No items match "{searchQuery}" in this godown.
                          </td>
                        </tr>
                      )}
                    </tbody>
                  </table>
                </div>
              </div>

              {/* Right: Option B Dark Terminal Thermal Barcode Preview */}
              <div className="lg:col-span-4 space-y-4">
                <div
                  data-surface="dark"
                  className="theme-preserve-dark rounded-2xl bg-[#070B12] border border-amber-500/35 p-5 space-y-4 shadow-xl"
                >
                  <div className="flex items-center justify-between border-b border-white/10 pb-3">
                    <div className="flex items-center gap-2 text-xs font-mono font-bold text-amber-300">
                      <Printer className="w-4 h-4 text-amber-400" />
                      <span>THERMAL STICKER SPOOLER</span>
                    </div>
                    <span className="text-[11px] font-mono px-2 py-0.5 rounded bg-emerald-500/20 text-emerald-300 border border-emerald-400/40">
                      50x25mm
                    </span>
                  </div>

                  {/* Crisp White Thermal Sticker Card Preview (intentional white paper label) */}
                  <div
                    data-surface="light"
                    className="rounded-xl bg-white p-4 text-[#111827] border border-slate-300 shadow-inner space-y-2"
                  >
                    <div className="flex items-center justify-between text-[11px] font-mono font-bold text-[#374151]">
                      <span>STOMS VERIFIED</span>
                      <span>MRP ₹{activeItem.mrp.toLocaleString('en-IN')}</span>
                    </div>
                    <div className="font-grotesk font-black text-sm text-[#111827] truncate">
                      {activeItem.name}
                    </div>
                    {/* Vector CSS Barcode Bars */}
                    <div
                      aria-hidden="true"
                      className="h-10 w-full flex items-stretch gap-[2px] py-1"
                    >
                      {activeItem.barcode.split('').map((digit, idx) => (
                        <div
                          key={idx}
                          className="bg-[#111827] flex-1"
                          style={{ opacity: Number(digit) % 2 === 0 ? 1 : 0.72, flexGrow: (Number(digit) % 3) + 1 }}
                        />
                      ))}
                    </div>
                    <div className="flex items-center justify-between font-mono text-[11px] font-bold text-[#111827]">
                      <span>*{activeItem.barcode}*</span>
                      <span>{activeItem.batch}</span>
                    </div>
                  </div>

                  <div className="space-y-1.5 text-xs font-mono text-slate-300">
                    <div className="flex justify-between">
                      <span className="text-slate-400">Active Location:</span>
                      <span className="text-white font-semibold">{activeItem.godown}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-slate-400">Live Stock Value:</span>
                      <span className="text-amber-300 font-bold">
                        ₹{(activeItem.qty * activeItem.mrp).toLocaleString('en-IN')}
                      </span>
                    </div>
                  </div>

                  <button
                    type="button"
                    onClick={() => adjustStock(activeItem.sku, -1)}
                    className="w-full py-2.5 rounded-xl bg-amber-500 hover:bg-amber-400 text-black font-black text-xs uppercase tracking-wider transition-all cursor-pointer"
                  >
                    Simulate Scan &amp; Deduct 1 Unit
                  </button>
                </div>
              </div>
            </div>
          </Card>
        </RevealSection>
      </section>

      {/* 03. Core Capabilities Grid */}
      <section id="features" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
        <RevealSection>
          <div className="text-center max-w-3xl mx-auto space-y-3">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full tk-badge-sky text-xs font-mono font-bold uppercase tracking-wider">
              <Database className="w-3.5 h-3.5" />
              <span>ENTERPRISE STOCK ARCHITECTURE</span>
            </div>
            <h2 className="text-3xl sm:text-5xl font-grotesk font-black tk-text uppercase tracking-tight">
              Built For High-Volume Trade
            </h2>
            <p className="text-sm sm:text-base tk-text-2">
              Every module needed by wholesale godowns, supermarkets, hardware depots, and weaving factories.
            </p>
          </div>
        </RevealSection>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {capabilities.map((cap, idx) => {
            const Icon = cap.icon;
            return (
              <RevealSection key={idx} delayMs={idx * 40}>
                <Card padding="lg" variant="hoverable" accent={cap.accent} className="h-full flex flex-col justify-between space-y-4">
                  <div className="space-y-3">
                    <div className="flex items-center justify-between gap-2">
                      <div className="w-10 h-10 rounded-xl tk-badge-amber flex items-center justify-center shrink-0">
                        <Icon className="w-5 h-5" />
                      </div>
                      <span className="px-2.5 py-0.5 rounded-full tk-badge-sky font-mono uppercase">
                        {cap.badge}
                      </span>
                    </div>
                    <h3 className="text-lg font-grotesk font-bold tk-text leading-snug">
                      {cap.title}
                    </h3>
                    <p className="text-[13px] tk-text-2 leading-relaxed">{cap.desc}</p>
                  </div>
                  <div className="pt-3 border-t border-[var(--border-subtle)] text-[12px] font-semibold tk-green flex items-start gap-1.5">
                    <CheckCircle2 className="w-4 h-4 shrink-0 mt-0.5" />
                    <span>{cap.benefit}</span>
                  </div>
                </Card>
              </RevealSection>
            );
          })}
        </div>
      </section>

      {/* 04. Comparison Matrix */}
      <section className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
        <RevealSection>
          <div className="text-center space-y-2">
            <h2 className="text-2xl sm:text-4xl font-grotesk font-black tk-text uppercase">
              Inventory Pro <span className="tk-amber">vs</span> Cloud Warehouse SaaS
            </h2>
            <p className="text-sm tk-text-2">
              Why growing Indian distributors prefer a local desktop SQLite engine over per-seat cloud rentals.
            </p>
          </div>
        </RevealSection>

        <RevealSection delayMs={60}>
          <div className="overflow-x-auto rounded-3xl border border-[var(--border-subtle)] tk-surface shadow-xl">
            <table className="w-full text-left text-xs sm:text-sm">
              <thead>
                <tr className="border-b border-[var(--border-subtle)] tk-pill tk-muted uppercase tracking-wider text-[11px] font-mono">
                  <th className="py-4 px-6">Capability</th>
                  <th className="py-4 px-6 tk-amber font-extrabold">STOMS Inventory Pro</th>
                  <th className="py-4 px-6 tk-muted">Generic Cloud Tools</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[var(--border-subtle)] tk-text-2">
                {comparisonRows.map((row, idx) => (
                  <tr key={idx}>
                    <td className="py-4 px-6 font-bold tk-text">{row.metric}</td>
                    <td className="py-4 px-6 font-semibold tk-green">✓ {row.stoms}</td>
                    <td className="py-4 px-6 tk-rose">✗ {row.cloud}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </RevealSection>
      </section>

      {/* 05. Final Action Banner */}
      <section className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        <RevealSection>
          <Card padding="lg" variant="glow" className="text-center space-y-5 border-[var(--accent-border)]">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full tk-badge-green text-xs font-mono font-bold uppercase">
              <ShieldCheck className="w-4 h-4" />
              <span>Included Free in 35-Day Full ERP Trial</span>
            </div>
            <h2 className="text-2xl sm:text-4xl font-grotesk font-black tk-text uppercase">
              Ready To Take Total Control Of Your Stock?
            </h2>
            <p className="text-sm tk-text-2 max-w-xl mx-auto">
              Start using Signatures Inventory Pro on Windows desktop today, or launch the interactive browser simulator immediately.
            </p>
            <div className="flex flex-wrap items-center justify-center gap-3 pt-1">
              <button
                onClick={() => onNavigate('/pricing')}
                className="px-7 py-3 rounded-full tk-btn-gold font-grotesk font-black text-xs sm:text-sm uppercase tracking-wider shadow-lg hover:scale-[1.03] transition-all cursor-pointer"
              >
                View Pricing (₹299/mo) ➜
              </button>
              <button
                onClick={() => onNavigate('/download')}
                className="px-6 py-3 rounded-full tk-btn-secondary font-grotesk font-bold text-xs sm:text-sm transition-all cursor-pointer"
              >
                Download Windows Setup
              </button>
            </div>
          </Card>
        </RevealSection>
      </section>
    </div>
  );
};
