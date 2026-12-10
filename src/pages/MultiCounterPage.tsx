import React, { useState } from 'react';
import {
  Monitor,
  Laptop,
  Wifi,
  Zap,
  ShieldCheck,
  CheckCircle2,
  RefreshCw,
  ArrowRight,
  Database,
  Sparkles,
} from 'lucide-react';
import { Card } from '../components/ui/Card';
import { Badge } from '../components/ui/Badge';
import { Button } from '../components/ui/Button';
import { Spatial3DCard } from '../components/ui/Spatial3DCard';
import { RevealSection } from '../components/ui/RevealSection';

export interface MultiCounterPageProps {
  onNavigate: (path: string) => void;
  onLaunchDemo?: () => void;
}

export const MultiCounterPage: React.FC<MultiCounterPageProps> = ({
  onNavigate,
  onLaunchDemo,
}) => {
  const [activeWorkflowTab, setActiveWorkflowTab] = useState<number>(0);

  const workflows = [
    {
      title: 'Collision-Free Invoicing',
      tag: 'Independent Prefixes',
      desc: 'Counter A creates INV-A001, INV-A002 while Counter B simultaneously creates INV-B001, INV-B002. Neither cashier ever waits for the other, preventing long checkout lines during peak store hours.',
      badge: 'Zero Lock Contention',
      icon: Zap,
    },
    {
      title: 'Instant Master Catalog Sync',
      tag: 'No Re-entry Needed',
      desc: 'Add a new product, barcode, price change, or customer account on the Main Counter PC. Within 1 second, the secondary laptop receives the entire update automatically across your local LAN.',
      badge: '< 1 ms Local Latency',
      icon: RefreshCw,
    },
    {
      title: 'Unified Store Revenue Audit',
      tag: 'Real-Time Consolidation',
      desc: 'The store owner sitting at Counter A sees real-time combined revenue: Counter A Sales + Counter B Sales = Total Daily Business. Monitor total cash, UPI collections, and stock changes from one screen.',
      badge: 'Live Dashboard',
      icon: Database,
    },
    {
      title: 'Zero-Loss Offline Protection',
      tag: 'Unbreakable Continuity',
      desc: 'If the Wi-Fi router loses power or disconnects, Counter B never freezes. It saves every sale securely into its local SQLite database, and automatically forwards all pending receipts the moment connection is restored.',
      badge: 'Local Queue Outbox',
      icon: ShieldCheck,
    },
  ];

  return (
    <div className="w-full tk-text pb-24 font-sans">
      {/* 1. Hero Section */}
      <RevealSection>
        <section className="relative pt-10 pb-16 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto text-center">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full tk-badge-sky text-xs font-mono font-semibold tracking-wide uppercase mb-6">
            <Sparkles className="w-4 h-4 tk-sky animate-pulse" />
            <span>Multi-Counter Local Network Engine • Dual-PC Sync</span>
          </div>

          <h1 className="text-3xl sm:text-5xl lg:text-6xl font-grotesk font-black tk-text tracking-tight leading-[1.08] uppercase mb-6">
            1 Retail Store. 2 Billing Counters. <br className="hidden sm:inline" />
            <span className="tk-gold-grad">
              100% Real-Time Synchronized.
            </span>
          </h1>

          <p className="max-w-3xl mx-auto text-base sm:text-lg tk-text-2 leading-relaxed mb-10">
            Power your retail shop with two checkout counters running simultaneously on your local Wi-Fi or LAN cable.
            Zero cloud latency, zero monthly subscription fees, and 100% offline billing that never stops.
          </p>

          <div className="flex flex-wrap items-center justify-center gap-4">
            <Button
              size="lg"
              variant="gold"
              onClick={() => onNavigate('/download')}
              icon={<ArrowRight className="w-4 h-4" />}
              iconPosition="right"
            >
              Download Free 35-Day Trial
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
              <span>Independent Series (INV-A &amp; INV-B)</span>
            </div>
            <div className="flex items-center gap-1.5">
              <CheckCircle2 className="w-4 h-4 tk-green" />
              <span>Zero Internet Required (Pure Local LAN)</span>
            </div>
            <div className="flex items-center gap-1.5">
              <CheckCircle2 className="w-4 h-4 tk-green" />
              <span>Runs Smoothly on Basic Core i3 PCs</span>
            </div>
          </div>
        </section>
      </RevealSection>

      {/* 2. 3D Visual Architecture Diagram */}
      <RevealSection delayMs={60}>
        <section className="px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto mb-20">
          <div className="relative rounded-3xl tk-surface p-6 sm:p-10 lg:p-12 tk-text shadow-2xl border border-[var(--border-subtle)] overflow-hidden backdrop-blur-2xl">
            <div className="theme-ambient-soft-glow absolute inset-0 bg-[radial-gradient(ellipse_at_top,rgba(14,165,233,0.12),transparent_70%)] pointer-events-none" />

            <div className="relative z-10 text-center max-w-2xl mx-auto mb-12">
              <span className="text-xs font-mono font-bold tracking-widest tk-sky uppercase">
                NETWORK TOPOLOGY &amp; DATA FLOW
              </span>
              <h2 className="text-2xl sm:text-3xl font-grotesk font-bold mt-2 tk-text uppercase">
                How Dual Counters Work in Your Shop
              </h2>
              <p className="text-sm sm:text-base tk-text-2 mt-2">
                Both computers communicate directly inside your store without sending sensitive sales data to external cloud servers.
              </p>
            </div>

            <div className="relative z-10 grid grid-cols-1 lg:grid-cols-7 gap-6 items-center">
              {/* NODE 1 */}
              <Spatial3DCard accent="sky" tiltIntensity={5} className="lg:col-span-3 p-6 sm:p-8 tk-pill">
                <div className="flex items-center justify-between mb-4">
                  <div className="flex items-center gap-3">
                    <div className="w-12 h-12 rounded-xl tk-badge-sky flex items-center justify-center">
                      <Monitor className="w-6 h-6" />
                    </div>
                    <div>
                      <h3 className="font-grotesk font-bold text-lg tk-text">Counter A (Shop A)</h3>
                      <p className="text-xs font-mono tk-sky">Main Coordinator Hub</p>
                    </div>
                  </div>
                  <span className="px-2.5 py-1 rounded-full tk-badge-green text-xs font-bold">
                    Host Online
                  </span>
                </div>

                <div className="space-y-2.5 pt-2 text-xs sm:text-sm tk-text-2">
                  <div className="flex items-center justify-between gap-2 p-2.5 rounded-lg tk-surface border border-[var(--border-subtle)]">
                    <span className="tk-muted">Invoice Series:</span>
                    <span className="font-mono font-bold tk-amber tk-badge-amber px-2 py-0.5 rounded">INV-A001...</span>
                  </div>
                  <div className="flex items-center justify-between gap-2 p-2.5 rounded-lg tk-surface border border-[var(--border-subtle)]">
                    <span className="tk-muted">Database Role:</span>
                    <span className="font-semibold tk-sky">Master SQLite Engine</span>
                  </div>
                  <div className="flex items-center justify-between gap-2 p-2.5 rounded-lg tk-surface border border-[var(--border-subtle)]">
                    <span className="tk-muted">Functions:</span>
                    <span className="text-right tk-text">Catalog, Reports, Audit</span>
                  </div>
                </div>
              </Spatial3DCard>

              {/* CENTER BRIDGE */}
              <div className="lg:col-span-1 flex flex-col items-center justify-center py-4">
                <div className="relative w-16 h-16 rounded-2xl tk-badge-sky flex items-center justify-center shadow-[0_0_25px_rgba(14,165,233,0.3)] animate-pulse">
                  <Wifi className="w-8 h-8" />
                </div>
                <div className="text-center mt-3">
                  <span className="text-xs font-mono font-bold tk-sky block">LOCAL LAN</span>
                  <span className="text-xs tk-text-2 block">&lt; 1 ms Speed</span>
                  <span className="text-[11px] tk-green font-semibold">No Internet Needed</span>
                </div>
              </div>

              {/* NODE 2 */}
              <Spatial3DCard accent="indigo" tiltIntensity={5} className="lg:col-span-3 p-6 sm:p-8 tk-pill">
                <div className="flex items-center justify-between mb-4">
                  <div className="flex items-center gap-3">
                    <div className="w-12 h-12 rounded-xl tk-badge-purple flex items-center justify-center">
                      <Laptop className="w-6 h-6" />
                    </div>
                    <div>
                      <h3 className="font-grotesk font-bold text-lg tk-text">Counter B (Shop B)</h3>
                      <p className="text-xs font-mono tk-indigo">Fast POS Terminal</p>
                    </div>
                  </div>
                  <span className="px-2.5 py-1 rounded-full tk-badge-green text-xs font-bold">
                    ✓ Synced
                  </span>
                </div>

                <div className="space-y-2.5 pt-2 text-xs sm:text-sm tk-text-2">
                  <div className="flex items-center justify-between gap-2 p-2.5 rounded-lg tk-surface border border-[var(--border-subtle)]">
                    <span className="tk-muted">Invoice Series:</span>
                    <span className="font-mono font-bold tk-amber tk-badge-amber px-2 py-0.5 rounded">INV-B001...</span>
                  </div>
                  <div className="flex items-center justify-between gap-2 p-2.5 rounded-lg tk-surface border border-[var(--border-subtle)]">
                    <span className="tk-muted">Sync Engine:</span>
                    <span className="font-semibold tk-indigo">RetailLanSyncEngine</span>
                  </div>
                  <div className="flex items-center justify-between gap-2 p-2.5 rounded-lg tk-surface border border-[var(--border-subtle)]">
                    <span className="tk-muted">Functions:</span>
                    <span className="text-right tk-text">POS Billing &amp; Thermal Print</span>
                  </div>
                </div>
              </Spatial3DCard>
            </div>

            <div className="relative z-10 mt-8 pt-6 border-t border-[var(--border-subtle)] flex flex-wrap items-center justify-between gap-4 text-xs sm:text-sm tk-text-2">
              <div className="flex items-center gap-2">
                <span className="w-2 h-2 rounded-full bg-emerald-500" aria-hidden="true" />
                <span>Security: Windows DPAPI Vault + AES Session Keys</span>
              </div>
              <div className="flex items-center gap-2">
                <span className="w-2 h-2 rounded-full bg-sky-500" aria-hidden="true" />
                <span>Discovery: Automatic UDP Beaconing + Port 18590</span>
              </div>
              <div className="flex items-center gap-2">
                <span className="w-2 h-2 rounded-full bg-amber-500" aria-hidden="true" />
                <span>Offline Tolerance: Infinite Queued Sales Auto-Push</span>
              </div>
            </div>
          </div>
        </section>
      </RevealSection>

      {/* 3. Deep Dive Workflow Capabilities */}
      <RevealSection delayMs={100}>
        <section className="px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto mb-20">
          <div className="text-center max-w-3xl mx-auto mb-12">
            <Badge variant="brand">AUTONOMOUS ARCHITECTURE</Badge>
            <h2 className="text-3xl sm:text-4xl font-grotesk font-black tk-text tracking-tight mt-3 uppercase">
              Built for Real-World Retail Checkout Speed
            </h2>
            <p className="tk-text-2 text-sm sm:text-base mt-3">
              Designed specifically for busy Indian retail shops where high customer footfall demands simultaneous, zero-delay billing.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {workflows.map((wf, idx) => {
              const Icon = wf.icon;
              return (
                <Card
                  key={idx}
                  variant="hoverable"
                  accent={activeWorkflowTab === idx ? 'amber' : 'sky'}
                  padding="lg"
                  className={activeWorkflowTab === idx ? 'border-amber-500/60 shadow-[0_0_25px_rgba(245,158,11,0.15)]' : ''}
                  onClick={() => setActiveWorkflowTab(idx)}
                >
                  <div className="w-12 h-12 rounded-xl tk-badge-sky flex items-center justify-center mb-5">
                    <Icon className="w-6 h-6" />
                  </div>
                  <div className="text-xs font-mono font-bold tk-amber uppercase tracking-wider mb-1">{wf.tag}</div>
                  <h3 className="text-lg font-grotesk font-bold tk-text mb-2">{wf.title}</h3>
                  <p className="text-[13px] sm:text-sm tk-text-2 leading-relaxed mb-4">{wf.desc}</p>
                  <div className="inline-block px-2.5 py-1 rounded tk-pill tk-text-2 border border-[var(--border-subtle)] text-xs font-mono font-medium">
                    {wf.badge}
                  </div>
                </Card>
              );
            })}
          </div>
        </section>
      </RevealSection>

      {/* 4. 3-Minute Setup */}
      <RevealSection delayMs={140}>
        <section className="px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto mb-20">
          <div className="rounded-3xl tk-surface border border-[var(--border-subtle)] shadow-2xl p-6 sm:p-12 backdrop-blur-xl">
            <div className="text-center max-w-2xl mx-auto mb-12">
              <span className="text-xs font-mono font-bold tracking-widest tk-amber uppercase">
                ZERO IT KNOWLEDGE REQUIRED
              </span>
              <h2 className="text-2xl sm:text-3xl font-grotesk font-black tk-text mt-2 uppercase">
                Setup 2 Counters in Under 3 Minutes
              </h2>
              <p className="tk-text-2 text-sm sm:text-base mt-2">
                No complicated IP addressing or network setup. The software discovers your computers automatically.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 relative">
              {[
                {
                  num: '1',
                  title: 'Open Counter A (Main PC)',
                  desc: 'Launch Signatures Bill on your Main PC. Open POS Counter. It assigns prefix INV-A automatically.',
                  badge: 'Badge: Counter A (Shop A)',
                  color: 'tk-btn-primary',
                },
                {
                  num: '2',
                  title: 'Connect Counter B (Laptop)',
                  desc: 'On your second laptop, click "Join Existing Business via LAN". Select Cashier and enter the 6-digit pairing code.',
                  badge: 'OTP: 6-Digit Secure Code',
                  color: 'tk-btn-gold',
                },
                {
                  num: '3',
                  title: 'Start Billing in Parallel',
                  desc: 'The sync pill turns Synced. All your products, stock, and customers appear immediately on Counter B.',
                  badge: 'Next Bill: INV-B001',
                  color: 'tk-btn-emerald',
                },
              ].map((step) => (
                <Spatial3DCard key={step.num} accent="sky" className="p-6 flex flex-col items-start tk-pill">
                  <div className={`w-10 h-10 rounded-full ${step.color} font-grotesk font-black flex items-center justify-center mb-4 text-base shadow-md`}>
                    {step.num}
                  </div>
                  <h4 className="font-grotesk font-bold tk-text text-lg mb-2">{step.title}</h4>
                  <p className="text-sm tk-text-2 leading-relaxed mb-4">{step.desc}</p>
                  <div className="mt-auto px-3 py-1.5 rounded-lg tk-badge-sky text-xs font-mono font-semibold">
                    {step.badge}
                  </div>
                </Spatial3DCard>
              ))}
            </div>
          </div>
        </section>
      </RevealSection>

      {/* 5. Head-to-Head Comparison */}
      <RevealSection delayMs={180}>
        <section className="px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto mb-20">
          <div className="text-center max-w-2xl mx-auto mb-10">
            <Badge variant="gold">HEAD-TO-HEAD COMPARISON</Badge>
            <h2 className="text-2xl sm:text-3xl font-grotesk font-black tk-text tracking-tight mt-3 uppercase">
              Why Local LAN Sync Beats Cloud POS
            </h2>
          </div>

          <div className="overflow-x-auto rounded-2xl border border-[var(--border-subtle)] tk-surface shadow-2xl">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="tk-pill tk-text text-xs sm:text-sm font-grotesk font-bold uppercase tracking-wider border-b border-[var(--border-subtle)]">
                  <th className="py-4 px-6">Feature</th>
                  <th className="py-4 px-6 tk-rose">Traditional Cloud POS</th>
                  <th className="py-4 px-6 tk-green">Signatures Bill Dual Counter</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[var(--border-subtle)] text-xs sm:text-sm">
                {[
                  ['Internet Dependency', 'Requires continuous fast broadband.', 'Zero internet required. Runs 100% locally.'],
                  ['Monthly Subscriptions', '₹1,500 – ₹4,000 / month per terminal.', '₹0 recurring monthly fees. Lifetime ownership.'],
                  ['Invoice Speed', '500 ms – 3s cloud API latency.', '< 10 ms instantaneous SQLite transaction.'],
                  ['Collision Protection', 'Duplicate invoice errors during reconnects.', 'Guaranteed collision-free INV-A & INV-B series.'],
                  ['Data Privacy', 'Stored on 3rd-party cloud servers.', '100% local on your PC with DPAPI encryption.'],
                ].map(([f, c, s], i) => (
                  <tr key={i} className="hover:bg-[var(--bg-pill)]">
                    <td className="py-4 px-6 font-semibold tk-text">{f}</td>
                    <td className="py-4 px-6 tk-muted">{c}</td>
                    <td className="py-4 px-6 font-bold tk-green">{s}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>
      </RevealSection>

      {/* 6. CTA */}
      <RevealSection delayMs={200}>
        <section className="px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
          <div className="rounded-3xl tk-surface border border-amber-500/40 p-8 sm:p-14 tk-text text-center backdrop-blur-xl shadow-2xl">
            <h2 className="text-2xl sm:text-4xl font-grotesk font-black mb-4 uppercase tk-text">
              Double Your Store Checkout Speed Today
            </h2>
            <p className="max-w-2xl mx-auto tk-text-2 text-sm sm:text-lg mb-8 leading-relaxed">
              Eliminate customer checkout queues. Download Signatures Bill V1 and test dual-counter billing on your PCs with our 35-day trial.
            </p>
            <div className="flex flex-wrap items-center justify-center gap-4">
              <Button size="lg" variant="gold" onClick={() => onNavigate('/download')}>
                <span>Download for Windows (.exe)</span>
              </Button>
              <Button size="lg" variant="secondary" onClick={() => onNavigate('/support')}>
                <span>Speak with Technical Support</span>
              </Button>
            </div>
          </div>
        </section>
      </RevealSection>
    </div>
  );
};
export default MultiCounterPage;
