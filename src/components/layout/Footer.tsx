import React from 'react';
import { ShieldCheck, Mail, Phone, Laptop, Smartphone, Cloud } from 'lucide-react';
import { siteConfig } from '../../config/siteConfig';

export interface FooterProps {
  onNavigate: (path: string) => void;
  heroTheme?: 'day' | 'night';
}

export const Footer: React.FC<FooterProps> = ({ onNavigate }) => {
  const handleNav = (path: string) => {
    onNavigate(path);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="theme-light-page-scope tk-surface border-t border-[var(--border-subtle)] tk-text-2 text-sm transition-colors duration-300">
      {/* Top Banner / Trust Bar */}
      <div className="border-b border-[var(--border-subtle)] tk-surface">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 text-center md:text-left">
            <div className="flex items-center justify-center md:justify-start gap-3">
              <div className="w-10 h-10 rounded-xl tk-badge-sky flex items-center justify-center shrink-0">
                <Laptop className="w-5 h-5" />
              </div>
              <div>
                <h4 className="tk-text font-semibold text-sm">Offline-First Desktop ERP</h4>
                <p className="text-[13px] tk-muted">Fast, local SQLite database on your Windows PC.</p>
              </div>
            </div>

            <div className="flex items-center justify-center md:justify-start gap-3">
              <div className="w-10 h-10 rounded-xl tk-badge-sky flex items-center justify-center shrink-0">
                <Smartphone className="w-5 h-5" />
              </div>
              <div>
                <h4 className="tk-text font-semibold text-sm">Companion Android App</h4>
                <p className="text-[13px] tk-muted">View sales, purchases, and parties on the go.</p>
              </div>
            </div>

            <div className="flex items-center justify-center md:justify-start gap-3">
              <div className="w-10 h-10 rounded-xl tk-badge-amber flex items-center justify-center shrink-0">
                <Cloud className="w-5 h-5" />
              </div>
              <div>
                <h4 className="tk-text font-semibold text-sm">Private Google Drive Sync</h4>
                <p className="text-[13px] tk-muted">Direct sync to your own drive without third-party servers.</p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Main Footer Links */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 lg:py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-8 lg:gap-12">
          {/* Company & Product Description */}
          <div className="lg:col-span-2 space-y-4">
            <div className="flex items-center gap-3">
              <div className="w-9 h-9 rounded-xl bg-white border border-slate-200 p-1 shadow-xs">
                <img
                  src="/assets/cube_s_master.png"
                  alt="SIGNATURES"
                  className="w-full h-full object-contain"
                />
              </div>
              <div>
                <span className="font-display font-bold tk-text text-base">
                  {siteConfig.brand.productName}
                </span>
                <p className="text-xs tk-muted">By {siteConfig.company.masterName}</p>
              </div>
            </div>

            <p className="text-[13px] leading-relaxed tk-muted max-w-sm">
              {siteConfig.brand.productTagline} Built for Indian small businesses, retail shops, traders, and distributors. Powerful inside, simple outside.
            </p>

            <div className="pt-2 flex items-center gap-2 text-xs tk-green font-semibold">
              <ShieldCheck className="w-4 h-4 shrink-0" />
              <span>Includes 35-Day Full-Featured Free Trial</span>
            </div>
          </div>

          {/* Product Links */}
          <div>
            <h4 className="tk-text text-xs font-semibold uppercase tracking-wider mb-3">Product</h4>
            <ul className="space-y-2 text-xs">
              <li>
                <button onClick={() => handleNav('/product')} className="tk-muted hover:tk-text transition-colors">
                  Features & Overview
                </button>
              </li>
              <li>
                <button onClick={() => handleNav('/pharma')} className="tk-sky font-semibold transition-colors flex items-center gap-1">
                  <span>Pharma &amp; Medical ERP</span>
                  <span className="text-[11px] tk-badge-sky px-2 py-0.5 rounded-full">v8.8.8</span>
                </button>
              </li>
              <li>
                <button onClick={() => handleNav('/restaurant')} className="tk-sky font-semibold transition-colors flex items-center gap-1">
                  <span>Restaurant &amp; Hotel OS</span>
                  <span className="text-[11px] tk-badge-green px-2 py-0.5 rounded-full">3-Screen</span>
                </button>
              </li>
              <li>
                <button onClick={() => handleNav('/multi-counter')} className="tk-sky font-semibold transition-colors flex items-center gap-1">
                  <span>2-Counter LAN Sync</span>
                  <span className="text-[11px] tk-badge-sky px-2 py-0.5 rounded-full">New</span>
                </button>
              </li>
              <li>
                <button onClick={() => handleNav('/updates')} className="tk-sky font-semibold transition-colors flex items-center gap-1">
                  <span>Patch List &amp; Updates</span>
                  <span className="text-[11px] tk-badge-green px-2 py-0.5 rounded-full">v7.4.0</span>
                </button>
              </li>
              <li>
                <button onClick={() => handleNav('/demo')} className="tk-muted hover:tk-text transition-colors">
                  Interactive Demo
                </button>
              </li>
              <li>
                <button onClick={() => handleNav('/pricing')} className="tk-muted hover:tk-text transition-colors">
                  Pricing & Plans
                </button>
              </li>
              <li>
                <button onClick={() => handleNav('/download')} className="tk-muted hover:tk-text transition-colors">
                  Download Desktop & Android
                </button>
              </li>
            </ul>
          </div>

          {/* Company Links */}
          <div>
            <h4 className="tk-text text-xs font-semibold uppercase tracking-wider mb-3">Company</h4>
            <ul className="space-y-2 text-xs">
              <li>
                <button onClick={() => handleNav('/about')} className="tk-muted hover:tk-text transition-colors">
                  About {siteConfig.company.masterName}
                </button>
              </li>
              <li>
                <button onClick={() => handleNav('/support')} className="tk-muted hover:tk-text transition-colors">
                  Support & Contact
                </button>
              </li>
              <li>
                <button onClick={() => handleNav('/privacy')} className="tk-muted hover:tk-text transition-colors">
                  Privacy Policy
                </button>
              </li>
              <li>
                <button onClick={() => handleNav('/developer-policy')} className="tk-muted hover:tk-text transition-colors">
                  Engineering Policy
                </button>
              </li>
              <li>
                <button onClick={() => handleNav('/developer-registration')} className="tk-muted hover:tk-sky transition-colors">
                  Developer Inquiries
                </button>
              </li>
            </ul>
          </div>

          {/* Contact Details */}
          <div>
            <h4 className="tk-text text-xs font-semibold uppercase tracking-wider mb-3">Verified Contact</h4>
            <ul className="space-y-2.5 text-xs">
              <li className="flex items-center gap-2">
                <Mail className="w-3.5 h-3.5 tk-sky shrink-0" />
                <a href={`mailto:${siteConfig.contact.supportEmail}`} className="tk-sky hover:underline transition-colors truncate">
                  {siteConfig.contact.supportEmail}
                </a>
              </li>
              <li className="flex items-center gap-2">
                <Phone className="w-3.5 h-3.5 tk-sky shrink-0" />
                <a href={`tel:${siteConfig.contact.phone.replace(/[^0-9+]/g, '')}`} className="tk-sky hover:underline transition-colors">
                  {siteConfig.contact.phone}
                </a>
              </li>
              <li className="text-xs tk-muted pt-1">
                {siteConfig.contact.hours}
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="mt-12 pt-8 border-t border-[var(--border-subtle)] flex flex-col sm:flex-row items-center justify-between gap-4 text-xs tk-muted">
          <p>
            © {new Date().getFullYear()} {siteConfig.company.masterName}. All rights reserved. {siteConfig.brand.productName} is a trademark of {siteConfig.company.masterName}.
          </p>
          <div className="flex items-center gap-6">
            <button onClick={() => handleNav('/privacy')} className="tk-muted hover:tk-text transition-colors">
              Privacy Policy
            </button>
            <button onClick={() => handleNav('/support')} className="tk-muted hover:tk-text transition-colors">
              Contact Support
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
};
