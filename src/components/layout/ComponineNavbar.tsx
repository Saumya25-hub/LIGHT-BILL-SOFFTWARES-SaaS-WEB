import React, { useState, useEffect, useRef } from 'react';
import {
  Home,
  Layers,
  Box,
  Zap,
  CreditCard,
  MessageSquare,
  Sparkles,
  Menu,
  X,
  ChevronDown,
  ArrowRight,
  Download,
  ShieldCheck,
  Phone,
  ExternalLink,
  Sun,
  Moon,
} from 'lucide-react';
import { RollingText } from '../ui/RollingText';
import { siteConfig } from '../../config/siteConfig';

interface ComponineNavbarProps {
  onNavigate: (path: string) => void;
  onLaunchDemo?: () => void;
  currentPath?: string;
  heroTheme?: 'day' | 'night';
  onToggleHeroTheme?: () => void;
}

export const ComponineNavbar: React.FC<ComponineNavbarProps> = ({
  onNavigate,
  onLaunchDemo,
  currentPath = '/',
  heroTheme = 'night',
  onToggleHeroTheme,
}) => {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [suiteDropdownOpen, setSuiteDropdownOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 30);
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
        setSuiteDropdownOpen(false);
      }
    };
    if (suiteDropdownOpen) {
      document.addEventListener('mousedown', handleClickOutside);
    }
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, [suiteDropdownOpen]);

  useEffect(() => {
    if (mobileMenuOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => {
      document.body.style.overflow = '';
    };
  }, [mobileMenuOpen]);

  const navigateAndScroll = (path: string, sectionId?: string) => {
    setMobileMenuOpen(false);
    setSuiteDropdownOpen(false);
    if (sectionId && currentPath === '/') {
      const el = document.getElementById(sectionId);
      if (el) {
        el.scrollIntoView({ behavior: 'smooth' });
        return;
      }
    }
    onNavigate(path);
    if (sectionId) {
      setTimeout(() => {
        const el = document.getElementById(sectionId);
        if (el) el.scrollIntoView({ behavior: 'smooth' });
      }, 120);
    } else {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  const navItems = [
    {
      id: 'home',
      label: 'Home',
      icon: Home,
      isActive: currentPath === '/',
      action: () => navigateAndScroll('/'),
    },
    {
      id: 'product',
      label: 'Modules',
      icon: Box,
      isActive: currentPath === '/product',
      action: () => navigateAndScroll('/product'),
    },
    {
      id: 'works',
      label: 'Showcase',
      icon: Layers,
      isActive: false,
      action: () => navigateAndScroll('/', 'works'),
    },
    {
      id: 'demo',
      label: 'Live Demo',
      icon: Zap,
      isSpecial: true,
      isActive: currentPath === '/demo',
      action: () => {
        setMobileMenuOpen(false);
        setSuiteDropdownOpen(false);
        if (onLaunchDemo) onLaunchDemo();
        else navigateAndScroll('/demo');
      },
    },
    {
      id: 'pricing',
      label: 'Pricing',
      icon: CreditCard,
      isActive: currentPath === '/pricing',
      action: () => navigateAndScroll('/pricing'),
    },
    {
      id: 'updates',
      label: 'Updates',
      icon: Sparkles,
      isActive: currentPath === '/updates' || currentPath === '/changelog' || currentPath === '/patches',
      action: () => navigateAndScroll('/updates'),
    },
    {
      id: 'support',
      label: 'Support',
      icon: MessageSquare,
      isActive: currentPath === '/support' || currentPath === '/about',
      action: () => navigateAndScroll('/support'),
    },
  ];

  const softwareProducts = [
    {
      id: 'erp',
      title: 'Full ERP (SBV1)',
      subtitle: 'Signatures Light Bill ERP',
      icon: '🧾',
      tag: 'v2.2.9',
      tagColor: 'tk-badge-sky',
      action: () => navigateAndScroll('/product'),
    },
    {
      id: 'pharma',
      title: 'Pharma & Medical ERP',
      subtitle: 'Batch FEFO, DL 20B/21B & ATMS',
      icon: '💊',
      tag: 'v8.8.8',
      tagColor: 'tk-badge-sky',
      action: () => navigateAndScroll('/pharma'),
    },
    {
      id: '8pm',
      title: '8PM Pool Software',
      subtitle: 'Pool & Snooker Club OS',
      icon: '🎱',
      tag: 'v2.3 Pro',
      tagColor: 'tk-badge-green',
      action: () => navigateAndScroll('/8pm'),
    },
    {
      id: 'restaurant',
      title: 'Restaurant & Hotel OS',
      subtitle: 'POS + Mobile + KDS Sync',
      icon: '🍽️',
      tag: '3-Screen',
      tagColor: 'tk-badge-sky',
      action: () => navigateAndScroll('/restaurant'),
    },
    {
      id: 'gym',
      title: 'ONYX Gym App',
      subtitle: 'Diet Engine & Athletic OS',
      icon: '🏋️‍♂️',
      tag: 'v1.0 Pro',
      tagColor: 'tk-badge-amber',
      action: () => navigateAndScroll('/onyx-gym'),
    },
    {
      id: 'multi-counter',
      title: '2-Counter Store LAN Sync',
      subtitle: '0ms Offline Master-Satellite',
      icon: '🖥️',
      tag: 'LAN Mesh',
      tagColor: 'tk-badge-purple',
      action: () => navigateAndScroll('/multi-counter'),
    },
    {
      id: 'inventory',
      title: 'Inventory Pro',
      subtitle: 'Warehouse Stock & Barcode',
      icon: '📦',
      tag: 'Go ➜',
      tagColor: 'tk-badge-amber',
      action: () => navigateAndScroll('/inventory-pro'),
    },
  ];

  return (
    <>
      {/* 1. DESKTOP CAPSULE NAVIGATION (>= 1024px) */}
      <nav className="hidden lg:flex fixed top-4 left-1/2 -translate-x-1/2 z-50 items-center gap-2.5 w-max max-w-[96vw] select-none">
        {/* Left Circular Brand Emblem Button */}
        <button
          onClick={() => navigateAndScroll('/')}
          className="w-11 h-11 rounded-full tk-surface backdrop-blur-2xl border border-amber-500/40 flex items-center justify-center shadow-[0_8px_25px_rgba(0,0,0,0.4)] hover:border-amber-400 hover:shadow-[0_0_22px_rgba(245,158,11,0.45)] hover:scale-105 active:scale-95 transition-all duration-300 cursor-pointer group shrink-0"
          aria-label="Home"
          title="S TOM'S — Signatures Bill ERP"
        >
          <div className="relative w-6 h-6 flex items-center justify-center">
            <div className="absolute inset-0 rounded-full border border-amber-400/45 border-dashed animate-spin-slow group-hover:border-amber-400" />
            <span className="font-grotesk font-black text-xs tk-amber group-hover:tk-text transition-colors">
              SB
            </span>
          </div>
        </button>

        {/* Center Frosted Capsule Pill Menu */}
        <div
          className={`flex items-center gap-1 p-1.5 rounded-full tk-surface backdrop-blur-2xl border transition-all duration-300 shadow-[0_12px_40px_rgba(0,0,0,0.35)] ${
            scrolled ? 'border-amber-500/50 shadow-[0_0_30px_rgba(245,158,11,0.2)]' : 'border-[var(--border-subtle)]'
          }`}
        >
          {navItems.map((item) => {
            const Icon = item.icon;
            return (
              <button
                key={item.id}
                onClick={item.action}
                className={`group relative flex items-center gap-1.5 px-3.5 py-1.5 rounded-full text-xs font-grotesk font-medium tracking-wide transition-all duration-300 cursor-pointer ${
                  item.isActive
                    ? 'tk-badge-amber shadow-[0_0_15px_rgba(245,158,11,0.25)]'
                    : item.isSpecial
                    ? 'tk-badge-amber hover:brightness-110'
                    : 'tk-text-2 hover:tk-text hover:bg-[var(--bg-pill)] border border-transparent'
                }`}
              >
                <Icon
                  className={`w-3.5 h-3.5 transition-transform duration-300 group-hover:scale-110 ${
                    item.isSpecial ? 'tk-amber animate-pulse' : item.isActive ? 'tk-amber' : 'tk-muted group-hover:tk-amber'
                  }`}
                />
                <span>
                  <RollingText text={item.label} charClassName="font-medium" />
                </span>
                {item.isSpecial && (
                  <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-ping inline-block" aria-hidden="true" />
                )}
              </button>
            );
          })}

          {/* Software Suite Dropdown Trigger */}
          <div className="relative" ref={dropdownRef}>
            <button
              onClick={() => setSuiteDropdownOpen(!suiteDropdownOpen)}
              className={`flex items-center gap-1.5 px-3.5 py-1.5 rounded-full text-xs font-grotesk font-semibold transition-all duration-200 cursor-pointer ${
                suiteDropdownOpen
                  ? 'tk-badge-amber'
                  : 'tk-pill hover:tk-text border border-[var(--border-subtle)]'
              }`}
            >
              <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse shrink-0" aria-hidden="true" />
              <span>Software Suite</span>
              <ChevronDown
                className={`w-3.5 h-3.5 tk-muted transition-transform duration-200 ${
                  suiteDropdownOpen ? 'rotate-180 tk-amber' : ''
                }`}
              />
            </button>

            {suiteDropdownOpen && (
              <div className="absolute right-0 top-full mt-2.5 w-[22rem] rounded-2xl tk-popover border border-amber-500/45 shadow-[0_24px_60px_rgba(0,0,0,0.45),0_0_30px_rgba(245,158,11,0.18)] p-2.5 z-50">
                <div className="px-2.5 py-2 border-b border-[var(--border-subtle)] flex items-center justify-between">
                  <span className="text-[11px] font-mono tracking-wider uppercase tk-amber font-bold">
                    STOMS Software Suite
                  </span>
                  <span className="text-[11px] font-mono font-semibold px-2 py-0.5 rounded-full tk-badge-green">
                    {softwareProducts.length} Active Apps
                  </span>
                </div>

                <div className="space-y-1 pt-2">
                  {softwareProducts.map((p) => (
                    <div
                      key={p.id}
                      onClick={p.action}
                      className="flex items-center justify-between p-2.5 rounded-xl hover:bg-[var(--bg-pill)] border border-transparent hover:border-amber-500/40 cursor-pointer transition-all group"
                    >
                      <div className="flex items-center gap-3 min-w-0">
                        <span className="text-xl shrink-0 p-1.5 rounded-lg tk-pill border border-[var(--border-subtle)] group-hover:scale-110 transition-transform">
                          {p.icon}
                        </span>
                        <div className="min-w-0">
                          <div className="text-xs font-bold tk-text group-hover:tk-amber transition-colors flex items-center gap-1.5">
                            <span className="truncate">{p.title}</span>
                            <span className={`text-[11px] font-mono font-semibold px-1.5 py-0.5 rounded whitespace-nowrap shrink-0 ${p.tagColor}`}>
                              {p.tag}
                            </span>
                          </div>
                          <div className="text-xs tk-muted font-medium">{p.subtitle}</div>
                        </div>
                      </div>
                      <ArrowRight className="w-3.5 h-3.5 tk-muted group-hover:tk-amber group-hover:translate-x-0.5 transition-all shrink-0" />
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>
        </div>

        {/* Right Launch Simulator CTA Button */}
        <button
          onClick={() => {
            if (onLaunchDemo) onLaunchDemo();
            else navigateAndScroll('/demo');
          }}
          className="group relative overflow-hidden flex items-center gap-2 px-5 py-2.5 rounded-full tk-btn-gold font-grotesk font-extrabold text-xs tracking-wider uppercase shadow-[0_0_30px_rgba(245,158,11,0.45)] hover:shadow-[0_0_45px_rgba(245,158,11,0.8)] hover:scale-105 active:scale-95 transition-all duration-300 cursor-pointer border border-amber-300 shrink-0"
        >
          <div className="absolute inset-0 opacity-20 pointer-events-none bg-[radial-gradient(#000_1.5px,transparent_1.5px)] [background-size:6px_6px] animate-halftone" />
          <Zap className="w-3.5 h-3.5 fill-current animate-pulse" />
          <RollingText text="Live Demo" charClassName="font-extrabold" />
          <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-0.5 transition-transform" />
        </button>

        {/* Day / Night Global Theme Toggle */}
        {onToggleHeroTheme && (
          <button
            onClick={onToggleHeroTheme}
            title={heroTheme === 'day' ? 'Switch Theme to Night Mode' : 'Switch Theme to Day Mode'}
            aria-label={heroTheme === 'day' ? 'Switch to Night Mode' : 'Switch to Day Mode'}
            className={`h-10 px-3.5 rounded-full backdrop-blur-2xl border flex items-center gap-2 transition-all duration-300 cursor-pointer shrink-0 active:scale-95 ${
              heroTheme === 'day'
                ? 'tk-badge-amber shadow-[0_6px_18px_rgba(245,158,11,0.18)]'
                : 'tk-surface border-indigo-400/40 tk-indigo shadow-[0_0_20px_rgba(99,102,241,0.2)] hover:border-amber-400/50'
            }`}
          >
            {heroTheme === 'day' ? (
              <>
                <Sun className="w-4 h-4 tk-amber" />
                <span className="text-[11px] font-grotesk font-bold uppercase tracking-wider">Day</span>
              </>
            ) : (
              <>
                <Moon className="w-4 h-4 tk-indigo" />
                <span className="text-[11px] font-grotesk font-bold uppercase tracking-wider">Night</span>
              </>
            )}
          </button>
        )}

        {/* Far Right Download Button */}
        <button
          onClick={() => navigateAndScroll('/download')}
          title="Download Windows Desktop Setup (.exe)"
          aria-label="Download Windows Desktop Setup"
          className={`w-10 h-10 rounded-full backdrop-blur-2xl border flex items-center justify-center transition-all cursor-pointer group shrink-0 ${
            currentPath === '/download'
              ? 'tk-badge-amber'
              : 'tk-surface border-[var(--border-subtle)] tk-text-2 hover:tk-text hover:border-amber-400/50'
          }`}
        >
          <Download className="w-4 h-4 group-hover:scale-110 transition-transform" />
        </button>
      </nav>

      {/* 2. MOBILE & TABLET FLOATING NAVIGATION BAR (< 1024px) */}
      <nav className="flex lg:hidden fixed top-3 left-3 right-3 z-50 items-center justify-between p-2 rounded-2xl tk-surface backdrop-blur-2xl border border-amber-500/40 shadow-[0_12px_35px_rgba(0,0,0,0.35)] select-none">
        <button
          onClick={() => navigateAndScroll('/')}
          className="flex items-center gap-2.5 text-left cursor-pointer group min-w-0"
        >
          <div className="w-9 h-9 rounded-xl tk-badge-amber flex items-center justify-center shadow-sm shrink-0">
            <span className="font-grotesk font-black text-xs tk-amber">SB</span>
          </div>
          <div className="min-w-0">
            <div className="font-grotesk font-extrabold text-xs tk-text leading-tight flex items-center gap-1.5 truncate">
              <span className="truncate">{siteConfig.brand.productName}</span>
            </div>
            <div className="text-[11px] tk-muted font-mono leading-tight truncate">
              By {siteConfig.company.masterName}
            </div>
          </div>
        </button>

        <div className="flex items-center gap-1.5 shrink-0">
          {onToggleHeroTheme && (
            <button
              onClick={onToggleHeroTheme}
              title={heroTheme === 'day' ? 'Switch Theme to Night Mode' : 'Switch Theme to Day Mode'}
              aria-label={heroTheme === 'day' ? 'Switch to Night Mode' : 'Switch to Day Mode'}
              className={`h-9 px-2.5 rounded-xl border flex items-center gap-1.5 transition-all active:scale-95 cursor-pointer ${
                heroTheme === 'day'
                  ? 'tk-badge-amber'
                  : 'tk-pill border-indigo-400/40 tk-indigo'
              }`}
            >
              {heroTheme === 'day' ? (
                <>
                  <Sun className="w-3.5 h-3.5 tk-amber" />
                  <span className="text-[11px] font-grotesk font-bold uppercase">Day</span>
                </>
              ) : (
                <>
                  <Moon className="w-3.5 h-3.5 tk-indigo" />
                  <span className="text-[11px] font-grotesk font-bold uppercase">Night</span>
                </>
              )}
            </button>
          )}

          <button
            onClick={() => {
              if (onLaunchDemo) onLaunchDemo();
              else navigateAndScroll('/demo');
            }}
            className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl tk-btn-gold font-grotesk font-black text-[11px] uppercase tracking-wider shadow-[0_0_15px_rgba(245,158,11,0.4)] active:scale-95 cursor-pointer"
          >
            <Zap className="w-3 h-3 fill-current" />
            <span>Demo</span>
          </button>

          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="w-9 h-9 rounded-xl tk-pill border border-[var(--border-subtle)] flex items-center justify-center tk-text hover:border-[var(--border-strong)] active:scale-95 transition-all cursor-pointer"
            aria-label="Toggle Navigation Drawer"
          >
            {mobileMenuOpen ? <X className="w-5 h-5 tk-amber" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </nav>

      {/* 3. MOBILE & TABLET SLIDING GLASSMORPHIC DRAWER */}
      {mobileMenuOpen && (
        <div className="fixed inset-0 z-50 lg:hidden flex flex-col select-none">
          <div className="fixed inset-0 bg-black/75 backdrop-blur-xl" onClick={() => setMobileMenuOpen(false)} />

          <div className="relative z-10 w-full max-h-[90vh] mt-auto rounded-t-3xl tk-surface border-t border-amber-500/40 p-5 shadow-[0_-20px_60px_rgba(0,0,0,0.45)] overflow-y-auto space-y-5 flex flex-col">
            <div className="flex items-center justify-between pb-3 border-b border-[var(--border-subtle)]">
              <div className="flex items-center gap-2.5">
                <div className="w-8 h-8 rounded-lg tk-badge-amber flex items-center justify-center font-black text-xs">
                  SB
                </div>
                <div>
                  <div className="font-grotesk font-black text-sm tk-text">S TOM'S — Navigation Hub</div>
                  <div className="text-[11px] font-mono tk-green flex items-center gap-1">
                    <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" aria-hidden="true" />
                    <span>0ms Offline SQLite Architecture</span>
                  </div>
                </div>
              </div>

              <button
                onClick={() => setMobileMenuOpen(false)}
                aria-label="Close Navigation Drawer"
                className="w-8 h-8 rounded-full tk-pill border border-[var(--border-subtle)] flex items-center justify-center tk-text-2 hover:tk-text cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="grid grid-cols-2 gap-2.5">
              <button
                onClick={() => {
                  setMobileMenuOpen(false);
                  if (onLaunchDemo) onLaunchDemo();
                  else navigateAndScroll('/demo');
                }}
                className="flex items-center justify-center gap-2 p-3 rounded-2xl tk-btn-gold font-grotesk font-black text-xs uppercase tracking-wider shadow-[0_0_20px_rgba(245,158,11,0.4)] cursor-pointer"
              >
                <Zap className="w-4 h-4 fill-current" />
                <span>Launch Demo</span>
              </button>

              <button
                onClick={() => navigateAndScroll('/download')}
                className="flex items-center justify-center gap-2 p-3 rounded-2xl tk-btn-secondary font-grotesk font-bold text-xs uppercase tracking-wider cursor-pointer"
              >
                <Download className="w-4 h-4 tk-amber" />
                <span>Download .exe</span>
              </button>
            </div>

            <div className="space-y-2">
              <div className="text-[11px] font-mono font-bold uppercase tracking-wider tk-amber px-1">
                Commercial Software Suite
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                {softwareProducts.map((p) => (
                  <button
                    key={p.id}
                    onClick={p.action}
                    className="flex items-center justify-between p-3 rounded-2xl tk-pill hover:border-amber-500/40 border border-[var(--border-subtle)] text-left transition-all cursor-pointer"
                  >
                    <div className="flex items-center gap-2.5">
                      <span className="text-2xl shrink-0">{p.icon}</span>
                      <div>
                        <div className="text-xs font-bold tk-text flex items-center gap-1.5">
                          <span>{p.title}</span>
                          <span className={`text-[11px] font-mono px-1.5 py-0.5 rounded ${p.tagColor}`}>
                            {p.tag}
                          </span>
                        </div>
                        <div className="text-xs tk-muted">{p.subtitle}</div>
                      </div>
                    </div>
                    <ArrowRight className="w-4 h-4 tk-muted shrink-0" />
                  </button>
                ))}
              </div>
            </div>

            <div className="space-y-2">
              <div className="text-[11px] font-mono font-bold uppercase tracking-wider tk-muted px-1">
                Website Pages &amp; Showroom
              </div>
              <div className="grid grid-cols-2 gap-2">
                {[
                  { label: 'Home Studio', path: '/', icon: Home },
                  { label: 'ERP Features', path: '/product', icon: Box },
                  { label: 'Pricing Plans', path: '/pricing', icon: CreditCard },
                  { label: 'Download App', path: '/download', icon: Download },
                  { label: "About S TOM'S", path: '/about', icon: ShieldCheck },
                  { label: 'Support & Help', path: '/support', icon: MessageSquare },
                ].map((item) => {
                  const Icon = item.icon;
                  const active = currentPath === item.path;
                  return (
                    <button
                      key={item.path}
                      onClick={() => navigateAndScroll(item.path)}
                      className={`flex items-center gap-2 p-2.5 rounded-xl border text-xs font-grotesk font-medium transition-colors cursor-pointer ${
                        active
                          ? 'tk-badge-amber font-bold'
                          : 'tk-pill border-[var(--border-subtle)] tk-text-2 hover:tk-text'
                      }`}
                    >
                      <Icon className="w-3.5 h-3.5 tk-amber shrink-0" />
                      <span>{item.label}</span>
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="p-3.5 rounded-2xl tk-pill border border-amber-500/30 flex items-center justify-between text-xs">
              <div className="flex items-center gap-2.5">
                <div className="w-8 h-8 rounded-xl tk-badge-green flex items-center justify-center shrink-0">
                  <Phone className="w-4 h-4" />
                </div>
                <div>
                  <div className="font-bold tk-text text-xs">Direct WhatsApp Helpdesk</div>
                  <div className="text-[11px] font-mono tk-muted">{siteConfig.contact.phone}</div>
                </div>
              </div>
              <a
                href={`https://wa.me/${siteConfig.contact.whatsappPhone.replace(/[^0-9]/g, '')}`}
                target="_blank"
                rel="noopener noreferrer"
                className="px-3 py-1.5 rounded-xl tk-btn-emerald font-bold text-xs flex items-center gap-1 shadow-sm shrink-0"
              >
                <span>Chat</span>
                <ExternalLink className="w-3 h-3" />
              </a>
            </div>
          </div>
        </div>
      )}
    </>
  );
};
