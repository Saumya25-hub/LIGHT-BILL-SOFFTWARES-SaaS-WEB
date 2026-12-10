import React from 'react';
import type { PageProps } from './HomePage';
import { Badge } from '../components/ui/Badge';
import { Card } from '../components/ui/Card';
import { Button } from '../components/ui/Button';
import { RevealSection } from '../components/ui/RevealSection';
import { siteConfig } from '../config/siteConfig';
import { Download, Laptop, Smartphone, ShieldCheck, ExternalLink, Clock, Sparkles } from 'lucide-react';

export const DownloadPage: React.FC<PageProps> = () => {
  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 sm:py-16 space-y-12 tk-text">
      {/* Header */}
      <RevealSection>
        <div className="text-center max-w-3xl mx-auto space-y-4">
          <Badge variant="gold" size="md">
            <Sparkles className="w-3.5 h-3.5" /> <span>Verified Production Release</span>
          </Badge>
          <h1 className="text-3xl sm:text-5xl font-grotesk font-black tk-text tracking-tight uppercase">
            Download{' '}
            <span className="tk-gold-grad">
              {siteConfig.brand.productName}
            </span>
          </h1>
          <p className="tk-text-2 text-sm sm:text-base leading-relaxed">
            Get started in seconds with a full-featured 35-day unrestricted trial. Clean setup, zero bloatware, offline-ready.
          </p>
        </div>
      </RevealSection>

      {/* Download Grid */}
      <RevealSection delayMs={100}>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-5xl mx-auto">
          {/* Windows Desktop */}
          <Card variant="hoverable" accent="amber" padding="lg" className="flex flex-col justify-between border-amber-500/40">
            <div className="space-y-6">
              <div className="flex items-center justify-between gap-2">
                <div className="w-12 h-12 rounded-xl tk-badge-amber flex items-center justify-center">
                  <Laptop className="w-6 h-6" />
                </div>
                <Badge variant="gold" size="sm">Desktop Source of Truth</Badge>
              </div>

              <div>
                <h3 className="text-xl font-grotesk font-bold tk-text">Windows 64-bit Desktop</h3>
                <p className="text-[13px] sm:text-sm tk-text-2 mt-1.5 leading-relaxed">
                  Full ERP edition with SQLite database, GST billing, catalog studio, and Google Drive cloud sync.
                </p>
              </div>

              <div className="space-y-2 text-[13px] tk-text-2 pt-3 border-t border-[var(--border-subtle)]">
                <div className="flex justify-between py-1.5 border-b border-[var(--border-subtle)]">
                  <span className="tk-muted">Version:</span>
                  <span className="font-mono font-bold tk-text">v{siteConfig.download.desktop.version}</span>
                </div>
                <div className="flex justify-between py-1.5 border-b border-[var(--border-subtle)]">
                  <span className="tk-muted">Package Size:</span>
                  <span className="font-mono font-bold tk-text">{siteConfig.download.desktop.fileSizeFormatted}</span>
                </div>
                <div className="flex justify-between py-1.5 border-b border-[var(--border-subtle)]">
                  <span className="tk-muted">System Compatibility:</span>
                  <span className="font-medium tk-text">{siteConfig.download.desktop.osSupport}</span>
                </div>
                <div className="flex justify-between py-1.5">
                  <span className="tk-muted">Trial Period:</span>
                  <span className="tk-green font-bold">35 Days Free</span>
                </div>
              </div>

              <div className="p-4 tk-badge-green rounded-xl text-[13px] space-y-2">
                <span className="font-grotesk font-bold flex items-center gap-1.5 tk-green">
                  <Sparkles className="w-3.5 h-3.5 tk-green" /> <span>Latest Highlights (v2.2.7 – v2.2.9):</span>
                </span>
                <ul className="list-disc list-inside space-y-1 tk-text-2 leading-relaxed">
                  <li>📧 1-Click "Send to CA": Auto-export GSTR-1, GSTR-2/2B &amp; GSTR-3B (JSON + Excel) via Gmail/Outlook</li>
                  <li>🔄 Legacy ERP → SBV1 XML Migration + 1-Click Tally Prime XML CA Pack</li>
                  <li>🏭 Weaving Mill &amp; Factory Floor: Live Loom monitoring, Warp Beam &amp; Taka cutter</li>
                  <li>📦 Floor-to-Sales Taka Roll Picker: 1-Click roll selection in Sales invoices</li>
                  <li>🏢 Selective Multi-Company Sync Pool with 100% private isolated stores</li>
                  <li>🚚 BOS E-Way Bill Engine &amp; Visual Node Engine (BNVE)</li>
                  <li>🔒 Safe In-Place Upgrade: Zero data loss guarantee for existing SQLite DB</li>
                </ul>
              </div>
            </div>

            <div className="pt-6 mt-6 border-t border-[var(--border-subtle)] space-y-3">
              <a
                href={siteConfig.download.desktop.directDownloadUrl}
                download={siteConfig.download.desktop.installerFileName}
                className="block w-full no-underline"
              >
                <Button
                  variant="gold"
                  size="lg"
                  fullWidth
                  icon={<Download className="w-4 h-4" />}
                >
                  Download Windows Installer (Direct)
                </Button>
              </a>

              <a
                href={siteConfig.download.desktop.releaseTagUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-center gap-1.5 py-2.5 px-4 rounded-full tk-btn-secondary text-xs font-grotesk font-semibold transition-colors no-underline"
              >
                <span>GitHub Release v{siteConfig.download.desktop.version} &amp; Changelog</span>
                <ExternalLink className="w-3.5 h-3.5 tk-muted" />
              </a>

              <div className="pt-2 text-xs text-center tk-muted space-y-1">
                <p className="flex items-center justify-center gap-1.5 tk-green font-semibold">
                  <ShieldCheck className="w-3.5 h-3.5" /> <span>Authenticode Signed • Safe In-Place Auto-Update</span>
                </p>
                <p className="text-[11px] font-mono tk-muted break-all px-2">
                  SHA256: {siteConfig.download.desktop.sha256Checksum}
                </p>
              </div>
            </div>
          </Card>

          {/* Android Mobile */}
          <Card variant="hoverable" accent="sky" padding="lg" className="flex flex-col justify-between">
            <div className="space-y-6">
              <div className="flex items-center justify-between gap-2">
                <div className="w-12 h-12 rounded-xl tk-badge-sky flex items-center justify-center">
                  <Smartphone className="w-6 h-6" />
                </div>
                <Badge variant="brand" size="sm" icon={<Clock className="w-3 h-3" />}>
                  {siteConfig.download.android.statusLabel}
                </Badge>
              </div>

              <div>
                <h3 className="text-xl font-grotesk font-bold tk-text">Android Mobile App</h3>
                <p className="text-[13px] sm:text-sm tk-text-2 mt-1.5 leading-relaxed">
                  Companion mobile app for real-time visibility of daily sales, bills, and party statements.
                </p>
              </div>

              <div className="space-y-2 text-[13px] tk-text-2 pt-3 border-t border-[var(--border-subtle)]">
                <div className="flex justify-between py-1.5 border-b border-[var(--border-subtle)]">
                  <span className="tk-muted">App Mode:</span>
                  <span className="tk-sky font-semibold">100% Read-Only Sync</span>
                </div>
                <div className="flex justify-between py-1.5 border-b border-[var(--border-subtle)]">
                  <span className="tk-muted">Security:</span>
                  <span className="font-medium tk-text">4-Digit PIN &amp; Biometrics</span>
                </div>
                <div className="flex justify-between py-1.5 border-b border-[var(--border-subtle)]">
                  <span className="tk-muted">Cloud Sync:</span>
                  <span className="font-medium tk-text">Private Google Drive</span>
                </div>
                <div className="flex justify-between py-1.5">
                  <span className="tk-muted">Distribution:</span>
                  <span className="tk-amber font-semibold">Google Play Store (In Review)</span>
                </div>
              </div>
            </div>

            <div className="pt-6 mt-6 border-t border-[var(--border-subtle)] space-y-3">
              <Button
                variant="secondary"
                size="lg"
                fullWidth
                disabled
                className="cursor-not-allowed !opacity-90 tk-muted"
              >
                Coming to Google Play
              </Button>
              <p className="text-xs text-center tk-muted">
                Native Kotlin app currently undergoing Play Store publishing.
              </p>
            </div>
          </Card>
        </div>
      </RevealSection>

      {/* Safety Assurance Callout */}
      <RevealSection delayMs={150}>
        <div className="max-w-3xl mx-auto p-4 rounded-2xl tk-surface border border-[var(--border-subtle)] text-[13px] tk-text-2 flex items-center gap-3 shadow-lg backdrop-blur-xl">
          <ShieldCheck className="w-5 h-5 tk-green shrink-0" />
          <span>Installation is self-contained. Your business database resides locally on your computer with encrypted backups.</span>
        </div>
      </RevealSection>
    </div>
  );
};
