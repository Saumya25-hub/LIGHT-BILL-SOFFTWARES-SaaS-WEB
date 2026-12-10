import React from 'react';
import type { PageProps } from './HomePage';
import { Badge } from '../components/ui/Badge';
import { Card } from '../components/ui/Card';
import { RevealSection } from '../components/ui/RevealSection';
import { siteConfig } from '../config/siteConfig';
import { Mail, Phone, Clock, ExternalLink } from 'lucide-react';

export const SupportPage: React.FC<PageProps> = () => {
  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-10 sm:py-16 space-y-12 tk-text">
      <RevealSection>
        <div className="text-center space-y-4">
          <Badge variant="gold" size="md">Direct Assistance</Badge>
          <h1 className="text-3xl sm:text-5xl font-grotesk font-black tk-text tracking-tight uppercase">
            Support &amp;{' '}
            <span className="tk-gold-grad">
              Contact
            </span>
          </h1>
          <p className="tk-text-2 text-sm sm:text-base leading-relaxed max-w-2xl mx-auto">
            Need help installing, configuring cloud sync, or activating your 35-day trial? Reach out directly to our engineering team.
          </p>
        </div>
      </RevealSection>

      <RevealSection delayMs={80}>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {/* Email Support */}
          <Card variant="hoverable" accent="sky" padding="lg" className="space-y-4">
            <div className="w-12 h-12 rounded-xl tk-badge-sky flex items-center justify-center">
              <Mail className="w-6 h-6" />
            </div>
            <div>
              <h3 className="text-lg font-grotesk font-bold tk-text">Email Support</h3>
              <p className="text-[13px] sm:text-sm tk-text-2 mt-1 leading-relaxed">
                Send us queries regarding license keys, feature assistance, or feedback.
              </p>
            </div>
            <div className="pt-2">
              <a
                href={`mailto:${siteConfig.contact.supportEmail}`}
                className="text-sm font-mono tk-sky font-semibold underline break-all"
              >
                {siteConfig.contact.supportEmail}
              </a>
            </div>
          </Card>

          {/* Phone & WhatsApp Support */}
          <Card variant="hoverable" accent="emerald" padding="lg" className="space-y-4">
            <div className="w-12 h-12 rounded-xl tk-badge-green flex items-center justify-center">
              <Phone className="w-6 h-6" />
            </div>
            <div>
              <h3 className="text-lg font-grotesk font-bold tk-text">Phone &amp; WhatsApp</h3>
              <p className="text-[13px] sm:text-sm tk-text-2 mt-1 leading-relaxed">
                Direct line for customer assistance and instant onboarding guidance.
              </p>
            </div>
            <div className="pt-2 flex flex-wrap items-center gap-3">
              <a
                href={`tel:${siteConfig.contact.phone.replace(/[^0-9+]/g, '')}`}
                className="text-sm font-mono tk-green font-semibold"
              >
                {siteConfig.contact.phone}
              </a>
              <a
                href={`https://wa.me/${siteConfig.contact.whatsappPhone.replace(/[^0-9]/g, '')}`}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 px-3 py-1 rounded-full tk-badge-green hover:tk-btn-emerald text-xs font-bold transition-all"
              >
                <span>WhatsApp</span>
                <ExternalLink className="w-3 h-3" />
              </a>
            </div>
          </Card>
        </div>
      </RevealSection>

      {/* Support Hours Card */}
      <RevealSection delayMs={140}>
        <Card variant="subtle" padding="lg" className="flex flex-col sm:flex-row items-center justify-between gap-4 border-[var(--border-subtle)]">
          <div className="flex items-center gap-3">
            <Clock className="w-5 h-5 tk-amber shrink-0" />
            <div>
              <h4 className="tk-text text-sm font-grotesk font-bold">Operating Hours</h4>
              <p className="text-xs tk-text-2 font-mono">{siteConfig.contact.hours}</p>
            </div>
          </div>
          <Badge variant="success" size="sm">Active Team</Badge>
        </Card>
      </RevealSection>
    </div>
  );
};
