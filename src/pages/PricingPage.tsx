import React, { useState } from 'react';
import type { PageProps } from './HomePage';
import { Badge } from '../components/ui/Badge';
import { Card } from '../components/ui/Card';
import { Button } from '../components/ui/Button';
import { RevealSection } from '../components/ui/RevealSection';
import { siteConfig } from '../config/siteConfig';
import { Check, Sparkles, ShieldCheck, HelpCircle, Zap, Star, SearchCheck } from 'lucide-react';

export const PricingPage: React.FC<PageProps> = ({ onNavigate }) => {
  const [billingCycle, setBillingCycle] = useState<'monthly' | 'annual'>('monthly');

  const coreBillingFeatures = [
    'Complete GST Sales Invoicing (CGST, SGST, IGST)',
    '1-Click "Send to CA" (GSTR-1, GSTR-2/2B & GSTR-3B JSON + Excel via Gmail / Outlook OAuth)',
    'Legacy ERP → SBV1 A-to-Z XML Migration Engine + Tally Prime XML CA Export Pack',
    'Multi-Company & Universal Master Sync (Shared Catalogs, Isolated Stock & Ledgers)',
    '1-Click Master Catch-Up & 0ms Company Switcher',
    'Restaurant POS Counter with Live Interactive Table Layout',
    'Zero-Trust LAN KDS (Kitchen Display System) Mesh',
    'SEZ & Zero-Rated Export Compliance (LUT / IGST)',
    'Delivery Challan Designer (Stage 3 Multi-Templates)',
    '80mm Thermal Receipt + Full A4/A5 PDF Invoice Print',
    'Inventory Management & Real-Time Low Stock Alerts',
    'Customer & Supplier Directory with Debit/Credit Ledgers',
    '6 Comprehensive Financial Reports with Excel (.xlsx) Export',
    'Branded Luxury PDF Catalog Studio & WhatsApp Lookbooks',
    'Automated AES Encrypted Database Backup Engine',
    'Instant Global Financial Year Switcher (FY 2026-27)',
    'Smart 1-Click Update Engine (Safe In-Place Updates)',
    'Day & Night Visual Luxury UI Themes',
  ];

  return (
    <div className="theme-light-page-scope max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 sm:py-16 space-y-12 tk-text transition-colors duration-300">
      {/* Header */}
      <RevealSection>
        <div className="text-center max-w-3xl mx-auto space-y-4">
          <Badge
            variant="gold"
            size="md"
            icon={<Sparkles className="w-3.5 h-3.5 tk-amber" />}
          >
            Transparent Business Pricing
          </Badge>
          <h1 className="text-3xl sm:text-5xl font-grotesk font-black tk-text tracking-tight uppercase">
            Affordable, Honest &amp;{' '}
            <span className="tk-gold-grad">
              High Performance.
            </span>
          </h1>
          <p className="tk-text-2 text-sm sm:text-base leading-relaxed">
            Choose month-to-month flexibility or save more with annual billing. Add official Government GST API autofill for effortless error-free party creation.
          </p>

          {/* Monthly vs Annual Toggle */}
          <div className="inline-flex p-1.5 rounded-full tk-pill border border-[var(--border-subtle)] mt-4 shadow-sm">
            <button
              onClick={() => setBillingCycle('monthly')}
              className={`px-5 py-2 rounded-full text-xs sm:text-sm font-grotesk font-bold transition-all cursor-pointer ${billingCycle === 'monthly'
                ? 'tk-surface tk-text shadow-sm border border-[var(--border-subtle)]'
                : 'tk-muted hover:tk-text'
                }`}
            >
              Monthly Billing
            </button>
            <button
              onClick={() => setBillingCycle('annual')}
              className={`px-5 py-2 rounded-full text-xs sm:text-sm font-grotesk font-bold transition-all flex items-center gap-1.5 cursor-pointer ${billingCycle === 'annual'
                ? 'tk-btn-gold shadow-md'
                : 'tk-muted hover:tk-text'
                }`}
            >
              <span>Annual Plan</span>
              <span data-surface="dark" className="text-[11px] px-2 py-0.5 rounded-full bg-[#0F172A] tk-amber font-mono">
                Save Extra
              </span>
            </button>
          </div>
        </div>
      </RevealSection>

      {/* 35-Day Trial Banner */}
      <RevealSection delayMs={60}>
        <div className="max-w-4xl mx-auto p-5 rounded-2xl tk-badge-green flex items-center justify-between flex-wrap gap-4 shadow-xs">
          <div className="flex items-center gap-3.5">
            <div className="p-2.5 rounded-xl tk-surface border border-[var(--border-subtle)] tk-green shadow-xs">
              <ShieldCheck className="w-6 h-6" />
            </div>
            <div>
              <h4 className="tk-text font-grotesk font-bold text-sm sm:text-base">35-Day Full-Featured Free Trial</h4>
              <p className="text-[13px] tk-text-2">Experience the entire software on Desktop and Android before choosing a subscription.</p>
            </div>
          </div>
          <Button variant="primary" size="sm" onClick={() => onNavigate('/download')}>
            Download Trial Setup
          </Button>
        </div>
      </RevealSection>

      {/* Pricing Cards Grid */}
      <RevealSection delayMs={120}>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-6xl mx-auto items-stretch">
          {/* Plan 1: Core Billing ERP */}
          <Card variant="hoverable" accent="sky" padding="lg" className="flex flex-col justify-between tk-surface">
            <div className="space-y-6">
              <div>
                <span className="text-xs font-mono uppercase tracking-wider tk-sky font-semibold">Standard Core</span>
                <h3 className="text-lg font-grotesk font-bold tk-text mt-1">Billing ERP Suite</h3>

                <div className="mt-4 flex items-baseline gap-1.5">
                  <span className="text-4xl font-grotesk font-black tk-text">
                    ₹{billingCycle === 'monthly' ? siteConfig.pricing.monthly.price : siteConfig.pricing.annual.offerPrice}
                  </span>
                  <span className="tk-muted text-xs font-mono">
                    {billingCycle === 'monthly' ? '/month' : '/year (21% OFF)'}
                  </span>
                </div>

                {billingCycle === 'annual' && (
                  <div className="mt-1.5 flex items-center gap-2 text-xs">
                    <span className="tk-muted line-through">
                      Regular ₹{siteConfig.pricing.annual.regularPrice.toLocaleString('en-IN')}/yr
                    </span>
                    <span className="tk-green font-bold font-mono">
                      Save ₹{siteConfig.pricing.annual.savings} (21% OFF)
                    </span>
                  </div>
                )}

                <p className="text-[13px] tk-text-2 mt-3 leading-relaxed">
                  Complete offline-first GST billing, inventory, ledgers, and Challan Designer for individual shops &amp; wholesalers.
                </p>
              </div>

              <div className="pt-4 border-t border-[var(--border-subtle)] space-y-3">
                <span className="text-xs font-mono font-bold tk-text uppercase tracking-wider">Features Included:</span>
                <ul className="space-y-2.5 text-[13px] tk-text-2">
                  {coreBillingFeatures.map((feat) => (
                    <li key={feat} className="flex items-start gap-2">
                      <Check className="w-4 h-4 tk-sky shrink-0 mt-0.5" />
                      <span>{feat}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            <div className="pt-6 mt-6 border-t border-[var(--border-subtle)]">
              <Button variant="secondary" size="md" fullWidth onClick={() => onNavigate('/support')}>
                {billingCycle === 'monthly'
                  ? `Get Started (₹${siteConfig.pricing.monthly.price}/mo)`
                  : `Get Annual Plan (₹${siteConfig.pricing.annual.offerPrice.toLocaleString('en-IN')})`}
              </Button>
            </div>
          </Card>

          {/* Plan 2: All-in-One PRO Bundle (FEATURED) */}
          <Card
            variant="hoverable"
            accent="amber"
            padding="lg"
            className="flex flex-col justify-between border-2 border-amber-500/70 tk-surface relative md:-translate-y-2 shadow-[0_20px_50px_rgba(245,158,11,0.16)]"
          >
            <div className="absolute -top-3.5 left-1/2 -translate-x-1/2">
              <span className="px-3.5 py-1 rounded-full tk-btn-gold font-grotesk font-black text-[11px] uppercase tracking-wider shadow-md flex items-center gap-1 whitespace-nowrap">
                <Star className="w-3 h-3 fill-current" /> <span>{siteConfig.pricing.proCombo.badgeText}</span>
              </span>
            </div>

            <div className="space-y-6 pt-2">
              <div>
                <span className="text-xs font-mono uppercase tracking-wider tk-amber font-bold">All-In-One Suite</span>
                <h3 className="text-lg font-grotesk font-bold tk-text mt-1">PRO Billing + GST API Bundle</h3>

                <div className="mt-4 flex items-baseline gap-1.5">
                  <span className="text-4xl font-grotesk font-black tk-amber">
                    ₹{billingCycle === 'monthly' ? siteConfig.pricing.proCombo.monthlyPrice : siteConfig.pricing.proCombo.annualPrice}
                  </span>
                  <span className="tk-muted text-xs font-mono">
                    {billingCycle === 'monthly' ? '/month' : '/year'}
                  </span>
                </div>

                <div className="mt-1.5 flex items-center gap-2 text-xs">
                  <span className="tk-muted line-through">
                    Separate ₹{billingCycle === 'monthly' ? '449/mo' : '5,388/yr'}
                  </span>
                  <span className="tk-amber font-bold font-mono">
                    Save ₹{billingCycle === 'monthly' ? '50/mo' : '1,389/yr'}
                  </span>
                </div>

                <p className="text-[13px] tk-text-2 mt-3 leading-relaxed">
                  The ultimate combo: All ERP features plus 30 live Government GSTIN autofills every single month.
                </p>
              </div>

              <div className="pt-4 border-t border-amber-500/25 space-y-3">
                <div className="p-3 rounded-xl tk-badge-amber text-xs space-y-1">
                  <div className="font-bold flex items-center gap-1.5 tk-amber">
                    <Zap className="w-3.5 h-3.5 tk-amber" />
                    <span>30 GST API Auto-Fills Included / Mo</span>
                  </div>
                  <p className="text-xs tk-text-2 leading-tight">
                    Auto-fetches party Trade Name, Legal Entity, Registered Address &amp; Filing Status with zero typing!
                  </p>
                </div>

                <span className="text-xs font-mono font-bold tk-text uppercase tracking-wider">Everything in Core, Plus:</span>
                <ul className="space-y-2.5 text-[13px] tk-text-2">
                  <li className="flex items-start gap-2">
                    <Check className="w-4 h-4 tk-amber shrink-0 mt-0.5" />
                    <span className="font-semibold tk-text">30 GSTIN Gov Portal Lookups / Month</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <Check className="w-4 h-4 tk-amber shrink-0 mt-0.5" />
                    <span>1-Click Auto-Fill Party Address &amp; Name</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <Check className="w-4 h-4 tk-amber shrink-0 mt-0.5" />
                    <span>Fraud Protection (Verifies Active/Cancelled GST)</span>
                  </li>
                  {coreBillingFeatures.slice(0, 7).map((feat) => (
                    <li key={feat} className="flex items-start gap-2">
                      <Check className="w-4 h-4 tk-amber shrink-0 mt-0.5" />
                      <span>{feat}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            <div className="pt-6 mt-6 border-t border-amber-500/25">
              <Button variant="gold" size="md" fullWidth onClick={() => onNavigate('/support')}>
                {billingCycle === 'monthly'
                  ? `Get PRO Combo (₹${siteConfig.pricing.proCombo.monthlyPrice}/mo)`
                  : `Get PRO Annual (₹${siteConfig.pricing.proCombo.annualPrice.toLocaleString('en-IN')}/yr)`}
              </Button>
            </div>
          </Card>

          {/* Plan 3: GST API Add-on */}
          <Card variant="hoverable" accent="indigo" padding="lg" className="flex flex-col justify-between tk-surface">
            <div className="space-y-6">
              <div>
                <span className="text-xs font-mono uppercase tracking-wider tk-indigo font-semibold">Live Integration</span>
                <h3 className="text-lg font-grotesk font-bold tk-text mt-1">GST API Auto-Fill Add-On</h3>

                <div className="mt-4 flex items-baseline gap-1.5">
                  <span className="text-4xl font-grotesk font-black tk-text">
                    ₹{siteConfig.pricing.gstAddon.price}
                  </span>
                  <span className="tk-muted text-xs font-mono">/month</span>
                </div>

                <div className="mt-1.5 text-xs tk-indigo font-mono font-semibold">
                  30 GSTIN Lookups Every Month
                </div>

                <p className="text-[13px] tk-text-2 mt-3 leading-relaxed">
                  Add-on pack for businesses that already have custom setups and need fast 1-click GSTIN verification.
                </p>
              </div>

              <div className="pt-4 border-t border-[var(--border-subtle)] space-y-3">
                <span className="text-xs font-mono font-bold tk-text uppercase tracking-wider">Add-on Capabilities:</span>
                <ul className="space-y-2.5 text-[13px] tk-text-2">
                  <li className="flex items-start gap-2">
                    <SearchCheck className="w-4 h-4 tk-indigo shrink-0 mt-0.5" />
                    <span>Direct Government Portal GSTIN Verification</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <Check className="w-4 h-4 tk-indigo shrink-0 mt-0.5" />
                    <span>Auto-Fills Trade Name, Legal Name &amp; Jurisdiction</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <Check className="w-4 h-4 tk-indigo shrink-0 mt-0.5" />
                    <span>Full Registered Address with Pincode auto-fill</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <Check className="w-4 h-4 tk-indigo shrink-0 mt-0.5" />
                    <span>Checks Active/Suspended GST Status</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <Check className="w-4 h-4 tk-indigo shrink-0 mt-0.5" />
                    <span>Rolls over with your monthly subscription</span>
                  </li>
                </ul>
              </div>
            </div>

            <div className="pt-6 mt-6 border-t border-[var(--border-subtle)]">
              <Button variant="secondary" size="md" fullWidth onClick={() => onNavigate('/support')}>
                Add GST Pack (₹100/mo)
              </Button>
            </div>
          </Card>
        </div>
      </RevealSection>

      {/* Value Comparison Banner */}
      <RevealSection delayMs={150}>
        <div className="max-w-4xl mx-auto p-6 rounded-2xl tk-surface border border-amber-500/35 flex items-center justify-between flex-wrap gap-4 shadow-xs">
          <div>
            <h4 className="tk-text font-grotesk font-bold text-sm sm:text-base flex items-center gap-2">
              <Sparkles className="w-4 h-4 tk-amber" />
              <span>Why Choose the ₹{siteConfig.pricing.proCombo.monthlyPrice} PRO Combo?</span>
            </h4>
            <p className="text-[13px] sm:text-sm tk-text-2 mt-1">
              Buying Core Billing (₹{siteConfig.pricing.monthly.price}) + GST API Add-on (₹{siteConfig.pricing.gstAddon.price}) separately costs ₹449/mo. The PRO Combo gives you everything bundled for just <strong className="tk-amber">₹{siteConfig.pricing.proCombo.monthlyPrice}/month</strong> (save ₹50/mo or ₹1,389/year on annual).
            </p>
          </div>
          <Button variant="gold" size="sm" onClick={() => onNavigate('/support')}>
            Claim PRO Bundle
          </Button>
        </div>
      </RevealSection>

      {/* Tax Note */}
      <div className="max-w-2xl mx-auto text-center text-xs tk-muted flex items-center justify-center gap-1.5 font-mono">
        <HelpCircle className="w-3.5 h-3.5 tk-amber" />
        <span>{siteConfig.pricing.taxNote}</span>
      </div>
    </div>
  );
};
