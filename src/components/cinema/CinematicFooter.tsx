import React from 'react';
import { ArrowRight, Mail, Phone, Shield, Sparkles } from 'lucide-react';
import { siteConfig } from '../../config/siteConfig';

interface CinematicFooterProps {
  onNavigate?: (path: string) => void;
  heroTheme?: 'day' | 'night';
}

export const CinematicFooter: React.FC<CinematicFooterProps> = ({
  onNavigate,
  heroTheme: _heroTheme = 'night',
}) => {
  return (
    <footer
      id="contact"
      className="relative w-full bg-transparent pt-20 sm:pt-24 pb-12 px-4 sm:px-10 lg:px-14 overflow-hidden border-t border-[var(--border-subtle)] tk-text max-w-full transition-colors duration-300"
    >
      
      {/* Ambient Cosmic Lights in Footer */}
      <div className="theme-ambient-amber-glow absolute top-0 left-1/2 -translate-x-1/2 w-[800px] max-w-full h-[350px] bg-gradient-to-b from-amber-500/15 via-sky-500/10 to-transparent blur-[140px] pointer-events-none rounded-full overflow-hidden" />
      <div className="theme-ambient-soft-glow absolute bottom-0 right-0 w-[400px] max-w-full h-[400px] bg-amber-500/10 blur-[120px] pointer-events-none rounded-full overflow-hidden" />

      <div className="max-w-7xl mx-auto relative z-10 space-y-16 sm:space-y-20">
        
        {/* Main Oversized Statement & CTA */}
        <div className="max-w-4xl mx-auto text-center space-y-6 sm:space-y-8">
          <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full tk-badge-amber text-xs font-mono tracking-widest uppercase">
            <Sparkles className="w-3.5 h-3.5 tk-amber" />
            <span>COMMERCIAL SOFTWARE SHOWROOM</span>
          </div>

          <h2 className="font-grotesk font-black text-3xl sm:text-5xl lg:text-6xl leading-[1.1] tracking-tight tk-text uppercase">
            Ready to accelerate your <br className="hidden sm:inline" />
            <span className="tk-gold-grad">
              business counter?
            </span>
          </h2>

          <p className="tk-text-2 text-sm sm:text-base font-normal max-w-xl mx-auto leading-relaxed">
            35-day unrestricted commercial evaluation trial with zero credit card required. Test real 0ms billing, loom factory floor monitoring, and dual-counter LAN synchronization.
          </p>

          {/* Prominent Action Buttons */}
          <div className="pt-3 flex flex-wrap items-center justify-center gap-3 sm:gap-4">
            <button
              onClick={() => {
                if (onNavigate) onNavigate('/demo');
              }}
              className="group relative inline-flex items-center gap-3 px-8 py-4 rounded-full tk-btn-gold font-grotesk text-sm sm:text-base font-black tracking-wider uppercase transition-all duration-300 shadow-[0_0_35px_rgba(245,158,11,0.5)] hover:shadow-[0_0_50px_rgba(245,158,11,0.8)] hover:scale-105 active:scale-95 cursor-pointer border border-amber-300"
            >
              <span>Launch Live Simulator</span>
              <div className="w-7 h-7 rounded-full bg-black/15 flex items-center justify-center group-hover:translate-x-1 transition-transform">
                <ArrowRight className="w-4 h-4" />
              </div>
            </button>

            <a
              href={`https://wa.me/${siteConfig.contact.whatsappPhone.replace(/[^0-9]/g, '')}`}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2.5 px-6 py-4 rounded-full tk-badge-green hover:brightness-110 font-grotesk text-sm font-bold tracking-wide transition-all shadow-sm cursor-pointer"
            >
              <Phone className="w-4 h-4 tk-green" />
              <span>WhatsApp Helpdesk</span>
            </a>
          </div>
        </div>

        {/* Studio Info & Channels Grid */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-10 pt-16 border-t border-[var(--border-subtle)] text-xs font-mono">
          
          {/* Col 1: Studio Brand */}
          <div className="space-y-4 md:col-span-1">
            <div className="flex items-center gap-3">
              <span className="font-grotesk font-black text-xl tracking-wider tk-text">S TOM’S</span>
              <span className="text-[11px] tracking-widest px-2 py-0.5 rounded-full tk-badge-amber">ENTERPRISE</span>
            </div>
            <p className="tk-muted text-sm font-sans leading-relaxed">
              Proprietary commercial software engineering, offline-first accounting, and textile manufacturing automation.
            </p>
            <div className="tk-muted text-xs">
              Surat, Gujarat, India
            </div>
          </div>

          {/* Col 2: Navigation Links */}
          <div className="space-y-3">
            <h4 className="tk-text uppercase tracking-widest font-bold">Navigation</h4>
            <ul className="space-y-2 tk-muted">
              <li><a href="#hero" className="tk-amber-soft hover:tk-amber transition-colors">Home Studio</a></li>
              <li><a href="#software-suite" className="tk-amber-soft hover:tk-amber transition-colors">Software Suite</a></li>
              <li><a href="#demo-portal" className="tk-amber-soft hover:tk-amber transition-colors">Live Demo Portal</a></li>
              <li><a href="#works" className="tk-amber-soft hover:tk-amber transition-colors">Production Modules</a></li>
              <li><a href="#process" className="tk-amber-soft hover:tk-amber transition-colors">Engineering Process</a></li>
              {onNavigate && (
                <>
                  <li><button onClick={() => onNavigate('/product')} className="hover:tk-amber transition-colors">Software Features</button></li>
                  <li><button onClick={() => onNavigate('/pharma')} className="hover:tk-sky transition-colors tk-sky font-semibold flex items-center gap-1.5"><span>Pharma &amp; Medical ERP</span><span className="text-[11px] tk-badge-sky px-1.5 py-0.5 rounded-full">v8.8.8</span></button></li>
                  <li><button onClick={() => onNavigate('/multi-counter')} className="hover:tk-amber transition-colors tk-amber font-semibold flex items-center gap-1.5"><span>2-Counter LAN Sync</span><span className="text-[11px] tk-badge-amber px-1.5 py-0.5 rounded-full">New</span></button></li>
                  <li><button onClick={() => onNavigate('/pricing')} className="hover:tk-amber transition-colors">Commercial Plans</button></li>
                  <li><button onClick={() => onNavigate('/updates')} className="hover:tk-amber transition-colors tk-amber font-semibold flex items-center gap-1.5"><span>Patch List &amp; Updates</span><span className="text-[10px] tk-badge-green px-1.5 py-0.5 rounded-full">v7.4.0</span></button></li>
                </>
              )}
            </ul>
          </div>

          {/* Col 3: Direct Contact */}
          <div className="space-y-3">
            <h4 className="tk-text uppercase tracking-widest font-bold">Contact Studio</h4>
            <ul className="space-y-2 tk-muted">
              <li className="flex items-center gap-2">
                <Mail className="w-3.5 h-3.5 tk-amber" />
                <a href={`mailto:${siteConfig.contact.supportEmail}`} className="tk-amber hover:underline transition-colors underline">
                  {siteConfig.contact.supportEmail}
                </a>
              </li>
              <li className="flex items-center gap-2">
                <Phone className="w-3.5 h-3.5 tk-green" />
                <span className="tk-text-2">{siteConfig.contact.phone}</span>
              </li>
              <li className="flex items-center gap-2">
                <svg className="w-3.5 h-3.5 tk-muted fill-current" viewBox="0 0 24 24" aria-hidden="true">
                  <path d="M12 0C5.37 0 0 5.37 0 12c0 5.31 3.435 9.795 8.205 11.385.6.105.825-.255.825-.57 0-.285-.015-1.23-.015-2.235-3.015.555-3.795-.735-4.035-1.41-.135-.345-.72-1.41-1.23-1.695-.42-.225-1.02-.78-.015-.795.945-.015 1.62.87 1.845 1.23 1.08 1.815 2.805 1.305 3.495.99.105-.78.42-1.305.765-1.605-2.67-.3-5.46-1.335-5.46-5.925 0-1.305.465-2.385 1.23-3.225-.12-.3-.54-1.53.12-3.18 0 0 1.005-.315 3.3 1.23.96-.27 1.98-.405 3-.405s2.04.135 3 .405c2.295-1.56 3.3-1.23 3.3-1.23.66 1.65.24 2.88.12 3.18.765.84 1.23 1.905 1.23 3.225 0 4.605-2.805 5.625-5.475 5.925.435.375.81 1.095.81 2.22 0 1.605-.015 2.895-.015 3.3 0 .315.225.69.825.57A12.02 12.02 0 0024 12c0-6.63-5.37-12-12-12z"/>
                </svg>
                <a href={siteConfig.social.githubOrgUrl} target="_blank" rel="noopener noreferrer" className="tk-sky hover:underline transition-colors">
                  github.com/Saumya25-hub
                </a>
              </li>
            </ul>
          </div>

          {/* Col 4: Legal & Policy (Crucial for Google Play & Corporate Standards) */}
          <div className="space-y-3">
            <h4 className="tk-text uppercase tracking-widest font-bold">Compliance & Legal</h4>
            <p className="tk-muted text-sm font-sans">
              Google Play Certified Privacy &amp; Enterprise Governance Standards.
            </p>
            <div className="pt-1 flex flex-col gap-2">
              <button
                onClick={() => onNavigate ? onNavigate('/privacy') : window.location.href = '/privacy'}
                className="inline-flex items-center gap-2 px-3 py-1.5 rounded-lg tk-badge-green hover:brightness-110 transition-colors cursor-pointer w-fit"
              >
                <Shield className="w-3.5 h-3.5 tk-green" />
                <span>Privacy Policy</span>
              </button>

              <button
                onClick={() => onNavigate ? onNavigate('/developer-policy') : window.location.href = '/developer-policy'}
                className="inline-flex items-center gap-2 px-3 py-1.5 rounded-lg tk-badge-sky hover:brightness-110 transition-colors cursor-pointer w-fit"
              >
                <Shield className="w-3.5 h-3.5 tk-sky" />
                <span>Engineering Policy</span>
              </button>

              <button
                onClick={() => onNavigate ? onNavigate('/developer-registration') : window.location.href = '/developer-registration'}
                className="inline-flex items-center gap-2 px-3 py-1.5 rounded-lg tk-badge-amber hover:brightness-110 transition-colors cursor-pointer w-fit text-[11px]"
              >
                <span>Developer Registration ➜</span>
              </button>
            </div>
          </div>

        </div>

        {/* Bottom Copyright & Status */}
        <div className="flex flex-col sm:flex-row items-center justify-between gap-4 pt-8 border-t border-[var(--border-subtle)] text-xs font-mono tk-muted">
          <div>
            © {new Date().getFullYear()} S TOM’S. All rights reserved.
          </div>
          <div className="flex items-center gap-4 text-[11px]">
            <span className="flex items-center gap-1.5">
              <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" aria-hidden="true" />
              <span>Systems Online & Verified</span>
            </span>
            <span aria-hidden="true">•</span>
            <span>Where Creativity Meets Technology</span>
          </div>
        </div>

      </div>
    </footer>
  );
};
