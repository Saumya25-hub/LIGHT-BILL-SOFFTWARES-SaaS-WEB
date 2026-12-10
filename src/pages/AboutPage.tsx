import React from 'react';
import type { PageProps } from './HomePage';
import { Badge } from '../components/ui/Badge';
import { Card } from '../components/ui/Card';
import { RevealSection } from '../components/ui/RevealSection';
import { siteConfig } from '../config/siteConfig';
import {
  Building2,
  Cpu,
  Users,
  ShieldCheck,
  Clock,
  Sparkles,
  FileSpreadsheet,
  Layers,
  HeartHandshake,
  CheckCircle2,
} from 'lucide-react';

export const AboutPage: React.FC<PageProps> = () => {
  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-10 sm:py-16 space-y-12 tk-text">
      {/* Header */}
      <RevealSection>
        <div className="text-center space-y-4">
          <Badge variant="gold" size="md">Corporate Entity &amp; Startup Story</Badge>
          <h1 className="text-3xl sm:text-5xl font-grotesk font-black tk-text tracking-tight uppercase">
            About{' '}
            <span className="tk-gold-grad">
              {siteConfig.company.masterName}
            </span>
          </h1>
          <p className="tk-text-2 text-sm sm:text-base leading-relaxed max-w-3xl mx-auto">
            The technology engineering division behind <strong className="tk-text">{siteConfig.brand.productName}</strong>.
            Bootstrapped, customer-first, anti-VC, and engineered to eliminate administrative stress for Indian business owners.
          </p>
        </div>
      </RevealSection>

      {/* Corporate Architecture */}
      <RevealSection delayMs={60}>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <Card variant="hoverable" accent="amber" padding="lg" className="space-y-3">
            <div className="w-10 h-10 rounded-xl tk-badge-amber flex items-center justify-center">
              <Building2 className="w-5 h-5" />
            </div>
            <div className="text-xs font-mono font-bold tk-amber uppercase tracking-wider">Parent Umbrella</div>
            <h3 className="text-lg font-grotesk font-bold tk-text">{siteConfig.company.masterName}</h3>
            <p className="text-[13px] tk-text-2 leading-relaxed">
              Multi-sector Indian enterprise group operating across diverse traditional commerce, textiles, manufacturing, and technology ventures.
            </p>
          </Card>

          <Card variant="hoverable" accent="sky" padding="lg" className="space-y-3">
            <div className="w-10 h-10 rounded-xl tk-badge-sky flex items-center justify-center">
              <Cpu className="w-5 h-5" />
            </div>
            <div className="text-xs font-mono font-bold tk-sky uppercase tracking-wider">Technology Division</div>
            <h3 className="text-lg font-grotesk font-bold tk-text">{siteConfig.company.divisionName}</h3>
            <p className="text-[13px] tk-text-2 leading-relaxed">
              Dedicated commercial startup arm specializing in high-speed desktop ERP architecture, native C# .NET 8 engines, and local data isolation.
            </p>
          </Card>

          <Card variant="hoverable" accent="emerald" padding="lg" className="space-y-3">
            <div className="w-10 h-10 rounded-xl tk-badge-green flex items-center justify-center">
              <Users className="w-5 h-5" />
            </div>
            <div className="text-xs font-mono font-bold tk-green uppercase tracking-wider">Engineering Scale</div>
            <h3 className="text-lg font-grotesk font-bold tk-text">{siteConfig.company.teamScale}</h3>
            <p className="text-[13px] tk-text-2 leading-relaxed">
              Collaborating remotely and recruited via LinkedIn under strict software quality, security, and same-day delivery governance rules.
            </p>
          </Card>
        </div>
      </RevealSection>

      {/* Brand Hierarchy Tree */}
      <RevealSection delayMs={100}>
        <Card padding="lg" variant="hoverable" accent="sky" className="space-y-4">
          <div className="flex items-center gap-3">
            <div className="p-2.5 rounded-xl tk-badge-sky">
              <Layers className="w-5 h-5" />
            </div>
            <h3 className="text-lg font-grotesk font-bold tk-text">The Authoritative Entity Hierarchy</h3>
          </div>
          <div className="space-y-2.5 text-xs">
            <div className="p-3.5 rounded-xl tk-pill border border-[var(--border-subtle)] flex flex-col sm:flex-row sm:items-center justify-between gap-1">
              <div className="flex items-center gap-2">
                <span className="w-2 h-2 rounded-full bg-amber-500" aria-hidden="true" />
                <span className="font-bold tk-text">{siteConfig.company.masterName}</span>
              </div>
              <span className="tk-muted font-mono">Master Umbrella Conglomerate (Commerce &amp; Industry)</span>
            </div>

            <div className="p-3.5 rounded-xl tk-pill border border-[var(--border-subtle)] flex flex-col sm:flex-row sm:items-center justify-between gap-1 pl-4 sm:pl-8">
              <div className="flex items-center gap-2">
                <span className="w-2 h-2 rounded-full bg-sky-500" aria-hidden="true" />
                <span className="font-bold tk-text">{siteConfig.company.divisionName}</span>
              </div>
              <span className="tk-muted font-mono">Commercial Software Division &amp; 16-Member Engineering Force</span>
            </div>

            <div className="p-3.5 rounded-xl tk-badge-sky flex flex-col sm:flex-row sm:items-center justify-between gap-1 pl-6 sm:pl-14">
              <div className="flex items-center gap-2">
                <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" aria-hidden="true" />
                <span className="font-bold tk-text">{siteConfig.brand.productName} (SBV1)</span>
              </div>
              <span className="tk-sky font-mono font-semibold">Flagship Commercial Desktop ERP (v2.2.9)</span>
            </div>
          </div>
        </Card>
      </RevealSection>

      {/* Customer-First Manifesto */}
      <RevealSection delayMs={140}>
        <div className="space-y-6">
          <div className="flex items-center gap-3">
            <div className="p-2.5 rounded-xl tk-badge-green">
              <HeartHandshake className="w-5 h-5" />
            </div>
            <div>
              <h2 className="text-xl font-grotesk font-bold tk-text">Our Anti-VC, Customer-First Startup Manifesto</h2>
              <p className="text-xs tk-muted">Real software for real businessmen — not for venture capital pitch decks.</p>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <Card variant="hoverable" accent="amber" padding="md" className="space-y-3">
              <div className="flex items-center gap-2.5 tk-text font-grotesk font-bold text-sm">
                <Sparkles className="w-4 h-4 tk-amber" />
                <span>5-Hour Work in 30 Minutes</span>
              </div>
              <p className="text-[13px] tk-text-2 leading-relaxed">
                We do not treat AI as a buzzword or marketing illusion. We engineer high-speed automation engines into daily operations:
                taka roll cutters, loom production tally, multi-company master catalog sync, and 1-click E-Way Bill JSON generation.
              </p>
            </Card>

            <Card variant="hoverable" accent="sky" padding="md" className="space-y-3">
              <div className="flex items-center gap-2.5 tk-text font-grotesk font-bold text-sm">
                <Clock className="w-4 h-4 tk-sky" />
                <span>Same-Day Issue Resolution Guarantee</span>
              </div>
              <p className="text-[13px] tk-text-2 leading-relaxed">
                When a factory floor loom stops or a counter cashier hits an issue, you cannot afford to wait weeks for support.
                Our 16-member engineering team guarantees direct issue investigation and same-day hotfix releases.
              </p>
            </Card>

            <Card variant="hoverable" accent="emerald" padding="md" className="space-y-3">
              <div className="flex items-center gap-2.5 tk-text font-grotesk font-bold text-sm">
                <FileSpreadsheet className="w-4 h-4 tk-green" />
                <span>Zero Vendor Lock-In &amp; 35-Day Trial</span>
              </div>
              <p className="text-[13px] tk-text-2 leading-relaxed">
                Every customer gets a full 35-day unrestricted trial with zero payment details required. If you decide not to continue,
                100% of your business data (items, invoices, customers, ledgers) is exportable to open Excel (.xlsx) files anytime.
              </p>
            </Card>

            <Card variant="hoverable" accent="indigo" padding="md" className="space-y-3">
              <div className="flex items-center gap-2.5 tk-text font-grotesk font-bold text-sm">
                <ShieldCheck className="w-4 h-4 tk-indigo" />
                <span>Commercial Proprietary Software License</span>
              </div>
              <p className="text-[13px] tk-text-2 leading-relaxed">
                SIGNATURES LIGHT BILL ERP is a commercial, production-grade proprietary software product protected under Indian copyright law.
                All intellectual property, database schema, and native .NET binaries are maintained under strict commercial governance.
              </p>
            </Card>
          </div>
        </div>
      </RevealSection>

      {/* Quote / Bottom Banner */}
      <RevealSection delayMs={180}>
        <Card padding="lg" variant="glow" className="space-y-3 border-amber-400/35">
          <div className="flex items-center gap-2 tk-amber text-xs font-mono font-bold uppercase tracking-wider">
            <CheckCircle2 className="w-4 h-4" />
            <span>The Founder's Promise</span>
          </div>
          <blockquote className="text-base sm:text-lg font-medium italic tk-text leading-relaxed">
            "We built this software so business owners can run their operations with complete peace of mind — putting an end to expensive recurring software bills and server downtimes forever."
          </blockquote>
          <div className="pt-3 text-xs tk-muted flex flex-wrap items-center justify-between gap-2 border-t border-[var(--border-subtle)]">
            <span>Signatures IT Groups • Surat, Gujarat, India</span>
            <span className="font-mono tk-amber font-semibold">Direct Desk: {siteConfig.contact.phone}</span>
          </div>
        </Card>
      </RevealSection>
    </div>
  );
};
