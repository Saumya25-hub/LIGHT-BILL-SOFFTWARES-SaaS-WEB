import React from 'react';
import type { PageProps } from './HomePage';
import { Badge } from '../components/ui/Badge';
import { Card } from '../components/ui/Card';
import { RevealSection } from '../components/ui/RevealSection';
import { siteConfig } from '../config/siteConfig';
import { ShieldCheck, Lock, Database, Cloud, Trash2, Share2, Users, FileText, Mail, Phone, MapPin } from 'lucide-react';

export const PrivacyPage: React.FC<PageProps> = () => {
  const lastUpdated = 'September 2026';

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-10 sm:py-16 space-y-12">
      {/* Page Header */}
      <RevealSection>
        <div className="text-center space-y-4">
          <Badge variant="gold" size="md">Official Legal &amp; Policy Disclosure</Badge>
          <h1 className="text-3xl sm:text-5xl font-grotesk font-black tk-text tracking-tight uppercase">
            Privacy Policy
          </h1>
          <p className="tk-text-2 text-sm sm:text-base leading-relaxed max-w-2xl mx-auto">
            How your business records and personal data are protected across {siteConfig.brand.productName} (Desktop &amp; Android Companion Application).
          </p>
          <p className="text-xs tk-muted font-mono font-medium">
            Effective Date: {lastUpdated} | Publisher: {siteConfig.company.masterName}
          </p>
        </div>
      </RevealSection>

      <div className="space-y-6 text-sm tk-text-2 leading-relaxed">
        <RevealSection delayMs={40}>
          <Card padding="lg" variant="glow" className="space-y-4 border-sky-500/35">
            <div className="flex items-center gap-3">
              <ShieldCheck className="w-6 h-6 tk-sky shrink-0" />
              <h2 className="text-xl font-grotesk font-bold tk-text">1. Core Data Privacy Architecture &amp; Zero-Tracking Philosophy</h2>
            </div>
            <p>
              At <strong className="tk-text">{siteConfig.company.masterName}</strong>, we believe your commercial data belongs solely to you. Unlike multi-tenant cloud platforms that aggregate business invoices and customer ledgers on centralized servers, <strong className="tk-text">{siteConfig.brand.productName}</strong> is architected with a strict <strong className="tk-amber">offline-first local privacy model</strong>.
            </p>
            <p>
              We do not operate central databases that collect, store, or analyze your commercial transactions. We do not sell, rent, monetize, or track your business activities.
            </p>
          </Card>
        </RevealSection>

        <RevealSection delayMs={60}>
          <Card padding="lg" variant="hoverable" accent="emerald" className="space-y-4">
            <div className="flex items-center gap-3">
              <Database className="w-5 h-5 tk-green shrink-0" />
              <h3 className="text-lg font-grotesk font-bold tk-text">2. Local Desktop Application Storage</h3>
            </div>
            <p>
              All operational business records — including party master profiles, sales invoices, purchase records, inventory quantities, GST calculations, and payment receipts — are stored exclusively on your local computer hardware inside a secured SQLite database (<code className="tk-pill tk-sky font-mono text-xs px-1.5 py-0.5 rounded border border-[var(--border-subtle)] break-all">%LOCALAPPDATA%\SignaturesBill\signatures_bill.db</code>).
            </p>
            <ul className="list-disc pl-5 space-y-1.5 text-[13px] tk-muted">
              <li>No business data or customer records are ever uploaded to any company servers.</li>
              <li>Database files and automated backup archives remain strictly within your local Windows environment.</li>
              <li>Authentication and local locking are enforced using industry-standard PBKDF2 cryptography with 100,000 salt iterations.</li>
            </ul>
          </Card>
        </RevealSection>

        <RevealSection delayMs={80}>
          <Card padding="lg" variant="hoverable" accent="amber" className="space-y-4">
            <div className="flex items-center gap-3">
              <Lock className="w-5 h-5 tk-amber shrink-0" />
              <h3 className="text-lg font-grotesk font-bold tk-text">3. Android Companion Application &amp; Device Permissions</h3>
            </div>
            <p>
              The <strong className="tk-text">SIGNATURES BILL</strong> Android application is a companion viewer designed for business owners to inspect daily sales, party ledgers, and stock balances on the go.
            </p>
            <div className="space-y-2">
              <h4 className="font-semibold tk-text text-xs uppercase tracking-wider font-mono">Device Permissions Used:</h4>
              <ul className="list-disc pl-5 space-y-1 text-[13px] tk-muted">
                <li><strong className="tk-text">Internet &amp; Network State:</strong> Required solely to communicate directly with Google Drive API for downloading your synchronized business snapshots.</li>
                <li><strong className="tk-text">Zero Sensitive Hardware Permissions:</strong> Does NOT request Camera, Microphone, GPS Location, Contacts, SMS, Call Logs, or External Shared Media Storage.</li>
              </ul>
            </div>
            <p className="text-[13px] tk-muted">
              Local access on your Android device is secured using a 4-digit PIN stored in Android Keystore-backed <code className="tk-pill tk-amber font-mono px-1.5 py-0.5 rounded border border-[var(--border-subtle)]">EncryptedSharedPreferences</code> and optional biometric fingerprint authentication.
            </p>
          </Card>
        </RevealSection>

        <RevealSection delayMs={100}>
          <Card padding="lg" variant="hoverable" accent="sky" className="space-y-4">
            <div className="flex items-center gap-3">
              <Cloud className="w-5 h-5 tk-sky shrink-0" />
              <h3 className="text-lg font-grotesk font-bold tk-text">4. Private Google Drive Synchronization &amp; Google API User Data Policy</h3>
            </div>
            <p>
              When you choose to enable mobile synchronization, data transfer occurs directly between your personal desktop and <strong className="tk-text">your own personal Google Drive account</strong> using official Google OAuth 2.0 PKCE authentication.
            </p>
            <ul className="list-disc pl-5 space-y-1.5 text-[13px] tk-muted">
              <li>Snapshots are placed inside your private Google Drive directory (<code className="tk-pill tk-sky font-mono text-xs px-1.5 py-0.5 rounded border border-[var(--border-subtle)]">My Drive / SIGNATURES BILL / [Your Business] / Mobile Data</code>).</li>
              <li>The Android app reads snapshots directly from your own Google Drive. No intermediary third-party relay servers exist.</li>
              <li>Our use and transfer of information received from Google APIs adheres to the <strong className="tk-text">Google API Services User Data Policy</strong>, including Limited Use requirements.</li>
            </ul>
          </Card>
        </RevealSection>

        <RevealSection delayMs={120}>
          <Card padding="lg" variant="hoverable" accent="indigo" className="space-y-4">
            <div className="flex items-center gap-3">
              <Share2 className="w-5 h-5 tk-indigo shrink-0" />
              <h3 className="text-lg font-grotesk font-bold tk-text">5. Third-Party Sharing &amp; Data Sale Prohibition</h3>
            </div>
            <p>We adhere to a strict policy regarding the sharing and commercialization of user data:</p>
            <ul className="list-disc pl-5 space-y-1.5 text-[13px] tk-muted">
              <li><strong className="tk-text">Zero Sale of Data:</strong> We do not sell, rent, lease, or trade personal or business data to any third parties.</li>
              <li><strong className="tk-text">No Third-Party Ad Networks:</strong> Zero advertising SDKs or tracking pixels.</li>
              <li><strong className="tk-text">No Third-Party Analytics SDKs:</strong> No behavioral tracker libraries.</li>
            </ul>
          </Card>
        </RevealSection>

        <RevealSection delayMs={140}>
          <Card padding="lg" variant="hoverable" accent="emerald" className="space-y-4 border-emerald-500/35">
            <div className="flex items-center gap-3">
              <Trash2 className="w-5 h-5 tk-green shrink-0" />
              <h3 className="text-lg font-grotesk font-bold tk-text">6. Data Retention &amp; User Data Deletion Rights</h3>
            </div>
            <p>
              Because {siteConfig.company.masterName} does not store your business or customer records on centralized servers, you maintain direct, total ownership over data retention and deletion:
            </p>
            <div className="space-y-3 text-[13px] tk-text-2">
              <div className="p-3.5 tk-pill rounded-xl border border-[var(--border-subtle)]">
                <strong className="tk-text block mb-1">A. Deleting Local Mobile Data:</strong>
                Purge all local caches, tokens, and snapshots on Android via <em>Android Settings &gt; Apps &gt; SIGNATURES BILL &gt; Storage &gt; Clear Data</em>, or by uninstalling.
              </div>
              <div className="p-3.5 tk-pill rounded-xl border border-[var(--border-subtle)]">
                <strong className="tk-text block mb-1">B. Deleting Google Drive Cloud Snapshots:</strong>
                Delete the <code className="tk-sky font-mono">SIGNATURES BILL</code> folder in Google Drive or revoke access via{' '}
                <a href="https://myaccount.google.com/permissions" target="_blank" rel="noopener noreferrer" className="tk-sky underline font-medium">
                  Google Account Security
                </a>.
              </div>
              <div className="p-3.5 tk-pill rounded-xl border border-[var(--border-subtle)]">
                <strong className="tk-text block mb-1">C. Deleting Desktop Data:</strong>
                Deleting <code className="tk-sky font-mono break-all">%LOCALAPPDATA%\SignaturesBill\signatures_bill.db</code> permanently removes local ledgers and invoices.
              </div>
              <div className="p-3.5 tk-pill rounded-xl border border-[var(--border-subtle)]">
                <strong className="tk-text block mb-1">D. Data Deletion Support Request:</strong>
                Contact{' '}
                <a href={`mailto:${siteConfig.contact.supportEmail}?subject=Data%20Deletion%20Request`} className="tk-sky underline font-medium">
                  {siteConfig.contact.supportEmail}
                </a>{' '}
                (handled within 48 business hours).
              </div>
            </div>
          </Card>
        </RevealSection>

        <RevealSection delayMs={160}>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <Card padding="lg" variant="hoverable" accent="amber" className="space-y-3">
              <div className="flex items-center gap-3">
                <Users className="w-5 h-5 tk-rose shrink-0" />
                <h3 className="text-base font-grotesk font-bold tk-text">7. Children's Privacy (COPPA)</h3>
              </div>
              <p className="text-[13px] tk-text-2">
                {siteConfig.brand.productName} is an enterprise commercial accounting utility intended strictly for commercial operators and accountants, not individuals under 13 (or 16).
              </p>
            </Card>

            <Card padding="lg" variant="hoverable" accent="sky" className="space-y-3">
              <div className="flex items-center gap-3">
                <FileText className="w-5 h-5 tk-text-2 shrink-0" />
                <h3 className="text-base font-grotesk font-bold tk-text">8. Amendments to Policy</h3>
              </div>
              <p className="text-[13px] tk-text-2">
                Updates to reflect software features or Google Play policy changes are published on this URL with an updated Effective Date.
              </p>
            </Card>
          </div>
        </RevealSection>

        <RevealSection delayMs={180}>
          <Card padding="lg" variant="glow" className="space-y-4 border-[var(--accent-border)]">
            <h3 className="text-lg font-grotesk font-bold tk-text">9. Developer &amp; Support Contact Information</h3>
            <p className="text-[13px] sm:text-sm tk-text-2">
              For privacy inquiries or technical assistance regarding {siteConfig.brand.productName}:
            </p>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-[13px]">
              <div className="flex items-center gap-2 tk-text-2">
                <Mail className="w-4 h-4 tk-sky shrink-0" />
                <span>
                  Email:{' '}
                  <a href={`mailto:${siteConfig.contact.supportEmail}`} className="tk-sky underline font-medium">
                    {siteConfig.contact.supportEmail}
                  </a>
                </span>
              </div>
              <div className="flex items-center gap-2 tk-text-2">
                <Phone className="w-4 h-4 tk-green shrink-0" />
                <span>
                  WhatsApp: <span className="font-mono font-semibold tk-text">{siteConfig.contact.phone}</span>
                </span>
              </div>
              <div className="flex items-center gap-2 tk-text-2 sm:col-span-2">
                <MapPin className="w-4 h-4 tk-amber shrink-0" />
                <span>
                  Location: <span className="font-medium tk-text">Surat, Gujarat, India</span>
                </span>
              </div>
            </div>
          </Card>
        </RevealSection>
      </div>
    </div>
  );
};
