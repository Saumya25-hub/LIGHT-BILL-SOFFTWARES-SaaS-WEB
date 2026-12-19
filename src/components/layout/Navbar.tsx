import React, { useState, useEffect, useRef } from 'react';
import { Menu, X, ArrowRight, ShieldCheck, Sparkles, ChevronDown, Sun, Moon } from 'lucide-react';
import { siteConfig } from '../../config/siteConfig';
import { Badge } from '../ui/Badge';

export interface NavbarProps {
  currentPath: string;
  onNavigate: (path: string) => void;
  heroTheme?: 'day' | 'night';
  onToggleHeroTheme?: () => void;
}

export const Navbar: React.FC<NavbarProps> = ({
  currentPath,
  onNavigate,
  heroTheme = 'night',
  onToggleHeroTheme,
}) => {
  const isDay = heroTheme === 'day';
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [softwareDropdownOpen, setSoftwareDropdownOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Close dropdown on outside click
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
        setSoftwareDropdownOpen(false);
      }
    };
    if (softwareDropdownOpen) {
      document.addEventListener('mousedown', handleClickOutside);
    }
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, [softwareDropdownOpen]);

  const navItems = [
    { label: 'Home', path: '/' },
    { label: 'Product', path: '/product' },
    { label: 'Pharma & Medical', path: '/pharma' },
    { label: 'Restaurant & Hotel', path: '/restaurant' },
    { label: '2-Counter Sync', path: '/multi-counter' },
    { label: 'Pricing', path: '/pricing' },
    { label: 'Demo', path: '/demo' },
    { label: 'Download', path: '/download' },
    { label: 'Updates', path: '/updates' },
    { label: 'About', path: '/about' },
    { label: 'Support', path: '/support' },
  ];

  const handleLinkClick = (path: string) => {
    onNavigate(path);
    setMobileMenuOpen(false);
    setSoftwareDropdownOpen(false);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <header className="fixed top-0 left-0 right-0 z-50 px-3 sm:px-6 lg:px-8 pt-2.5 sm:pt-3 pointer-events-none transition-all duration-300">
      <div
        className={`pointer-events-auto max-w-7xl mx-auto rounded-2xl sm:rounded-full transition-all duration-300 tk-surface backdrop-blur-2xl border border-[var(--border-strong)] ${isScrolled
          ? 'shadow-[0_16px_36px_rgba(0,0,0,0.12)] py-2 sm:py-2.5 px-3.5 sm:px-6'
          : 'shadow-[0_10px_30px_rgba(0,0,0,0.08)] py-2.5 sm:py-3 px-4 sm:px-6'
          }`}
      >
        <div className="flex items-center justify-between gap-2 sm:gap-4">
          {/* Brand Identity */}
          <div
            onClick={() => handleLinkClick('/')}
            className="flex items-center gap-2.5 sm:gap-3 cursor-pointer group select-none shrink-0"
          >
            <div className="relative w-9 h-9 sm:w-10 sm:h-10 rounded-xl overflow-hidden tk-pill border border-[var(--border-subtle)] p-1.5 shadow-xs group-hover:border-[var(--accent-amber)] group-hover:scale-105 transition-all">
              <img
                src="/assets/cube_s_master.png"
                alt="SIGNATURES Logo"
                className="w-full h-full object-contain"
              />
            </div>
            <div className="flex flex-col">
              <div className="flex items-center gap-1.5 sm:gap-2">
                <span className="font-display font-extrabold tk-text text-sm sm:text-base tracking-tight group-hover:text-[var(--accent-amber)] transition-colors">
                  {siteConfig.brand.productName}
                </span>
                <span className="hidden xl:inline-block">
                  <Badge variant="brand" size="sm">ERP</Badge>
                </span>
              </div>
              <div className="flex items-center gap-1 text-[11px] tk-muted font-medium">
                <span>By {siteConfig.company.masterName}</span>
                <span className="opacity-50">•</span>
                <span className="tk-sky font-semibold">Desktop + Android</span>
              </div>
            </div>
          </div>

          {/* Desktop Navigation Links */}
          <nav className="hidden lg:flex items-center gap-1 xl:gap-1.5">
            {navItems.map((item) => {
              const isActive = currentPath === item.path;
              return (
                <button
                  key={item.path}
                  onClick={() => handleLinkClick(item.path)}
                  className={`px-3.5 py-1.5 rounded-full text-xs xl:text-[13px] font-semibold transition-all duration-200 select-none cursor-pointer ${isActive
                    ? 'tk-btn-primary shadow-xs'
                    : 'tk-text-2 hover:text-[var(--text-primary)] hover:bg-[var(--bg-pill)]'
                    }`}
                >
                  {item.label}
                </button>
              );
            })}
          </nav>

          {/* Action CTAs & Software Suite List Box (Desktop lg+) */}
          <div className="hidden lg:flex items-center gap-2 xl:gap-2.5 shrink-0">
            {/* Software Types List Box */}
            <div className="relative shrink-0" ref={dropdownRef}>
              <button
                onClick={() => setSoftwareDropdownOpen(!softwareDropdownOpen)}
                className="flex items-center gap-2 px-3 py-1.5 rounded-xl text-xs font-bold tk-pill hover:border-[var(--accent-amber)] border border-[var(--border-subtle)] tk-text shadow-sm transition-all cursor-pointer select-none whitespace-nowrap shrink-0 group"
                aria-label="Software Suite Selector"
              >
                <span className="flex h-2 w-2 relative shrink-0">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
                  <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500"></span>
                </span>
                <span className="tk-muted font-medium">Software:</span>
                <span className="tk-sky font-extrabold flex items-center gap-1">
                  <span>
                    {currentPath === '/8pm'
                      ? '🎱'
                      : currentPath === '/restaurant' || currentPath === '/hotel' || currentPath === '/restaurant-pos' || currentPath === '/hotel-restaurant'
                        ? '🍽️'
                        : currentPath === '/pharma' || currentPath === '/medical' || currentPath === '/pharmacy' || currentPath === '/pharma-erp'
                          ? '💊'
                          : currentPath === '/onyx-gym' || currentPath === '/gym' || currentPath === '/onyx'
                            ? '🏋️‍♂️'
                            : '🧾'}
                  </span>
                  <span>
                    {currentPath === '/8pm'
                      ? '8PM Pool'
                      : currentPath === '/restaurant' || currentPath === '/hotel' || currentPath === '/restaurant-pos' || currentPath === '/hotel-restaurant'
                        ? 'Restaurant OS'
                        : currentPath === '/pharma' || currentPath === '/medical' || currentPath === '/pharmacy' || currentPath === '/pharma-erp'
                          ? 'Pharma ERP'
                          : currentPath === '/onyx-gym' || currentPath === '/gym' || currentPath === '/onyx'
                            ? 'ONYX Gym'
                            : 'Full ERP'}
                  </span>
                </span>
                <ChevronDown className={`w-3.5 h-3.5 tk-muted transition-transform duration-200 shrink-0 ${softwareDropdownOpen ? 'rotate-180' : ''}`} />
              </button>

              {softwareDropdownOpen && (
                <>
                  {/* Subtle backdrop scrim to dismiss on outside click */}
                  <div
                    className="fixed inset-0 z-40 bg-black/25 backdrop-blur-[0.5px]"
                    onClick={() => setSoftwareDropdownOpen(false)}
                  />

                  <div
                    className="absolute right-0 mt-2 w-80 rounded-2xl tk-surface border border-[var(--border-strong)] shadow-[0_20px_50px_rgba(0,0,0,0.22)] p-3 z-50 animate-fade-in divide-y divide-[var(--border-subtle)]"
                  >
                    <div className="px-2 pb-2.5">
                      <div className="flex items-center justify-between">
                        <span className="text-[11px] font-black tracking-wider tk-muted uppercase">
                          STOMS Software Suite
                        </span>
                        <span className="text-[11px] font-bold px-2 py-0.5 rounded-full tk-badge-emerald">
                          5 Active Apps
                        </span>
                      </div>
                    </div>

                    <div className="space-y-2 pt-2.5">
                      {/* 1. Full ERP */}
                      <div
                        onClick={() => handleLinkClick('/')}
                        className={`flex items-center justify-between p-2.5 rounded-xl cursor-pointer transition-all ${currentPath === '/' || currentPath === '/product'
                          ? 'bg-[var(--accent-soft)] border border-[var(--accent-border)] shadow-xs'
                          : 'hover:bg-[var(--bg-pill)] border border-transparent'
                          }`}
                      >
                        <div className="flex items-center gap-2.5">
                          <div className="w-8 h-8 rounded-lg tk-badge-sky flex items-center justify-center text-base shrink-0">
                            🧾
                          </div>
                          <div>
                            <div className="text-xs font-bold tk-text flex items-center gap-1.5">
                              <span>1. Full ERP</span>
                              <span className="text-[11px] font-bold px-1.5 py-0.2 rounded tk-badge-sky">Active</span>
                            </div>
                            <div className="text-[11px] tk-muted font-medium">Signatures Light Bill ERP</div>
                          </div>
                        </div>
                        <ArrowRight className="w-4 h-4 tk-sky shrink-0" />
                      </div>

                      {/* 2. 8PM Pool Software */}
                      <div
                        onClick={() => handleLinkClick('/8pm')}
                        className={`flex items-center justify-between p-2.5 rounded-xl cursor-pointer transition-all ${currentPath === '/8pm'
                          ? 'bg-[var(--badge-emerald-bg)] border border-[var(--badge-emerald-border)] shadow-xs'
                          : 'hover:bg-[var(--bg-pill)] border border-transparent hover:border-[var(--badge-emerald-border)]'
                          }`}
                      >
                        <div className="flex items-center gap-2.5">
                          <div className="w-8 h-8 rounded-lg tk-badge-emerald flex items-center justify-center text-base shrink-0">
                            🎱
                          </div>
                          <div>
                            <div className="text-xs font-bold tk-green flex items-center gap-1.5">
                              <span>2. 8PM Pool Software</span>
                              <span className="text-[11px] font-extrabold px-1.5 py-0.2 rounded tk-badge-emerald">v2.3 Pro</span>
                            </div>
                            <div className="text-[11px] tk-muted font-medium">Pool &amp; Snooker Club Suite</div>
                          </div>
                        </div>
                        <span className="text-[11px] font-bold tk-badge-emerald px-2 py-0.5 rounded-md shrink-0">
                          Open ➜
                        </span>
                      </div>

                      {/* 3. Restaurant & Hotel OS */}
                      <div
                        onClick={() => handleLinkClick('/restaurant')}
                        className={`flex items-center justify-between p-2.5 rounded-xl cursor-pointer transition-all ${currentPath === '/restaurant' || currentPath === '/hotel' || currentPath === '/restaurant-pos' || currentPath === '/hotel-restaurant'
                          ? 'bg-[var(--badge-sky-bg)] border border-[var(--badge-sky-border)] shadow-xs'
                          : 'hover:bg-[var(--bg-pill)] border border-transparent hover:border-[var(--badge-sky-border)]'
                          }`}
                      >
                        <div className="flex items-center gap-2.5">
                          <div className="w-8 h-8 rounded-lg tk-badge-sky flex items-center justify-center text-base shrink-0">
                            🍽️
                          </div>
                          <div>
                            <div className="text-xs font-bold tk-sky flex items-center gap-1.5">
                              <span>3. Restaurant &amp; Hotel OS</span>
                              <span className="text-[11px] font-extrabold px-1.5 py-0.2 rounded tk-badge-sky">3-Screen</span>
                            </div>
                            <div className="text-[11px] tk-muted font-medium">POS + Mobile + KDS Sync</div>
                          </div>
                        </div>
                        <span className="text-[11px] font-bold tk-badge-sky px-2 py-0.5 rounded-md shrink-0">
                          Open ➜
                        </span>
                      </div>

                      {/* 4. ONYX Gym App */}
                      <div
                        onClick={() => handleLinkClick('/onyx-gym')}
                        className={`flex items-center justify-between p-2.5 rounded-xl cursor-pointer transition-all ${currentPath === '/onyx-gym' || currentPath === '/gym' || currentPath === '/onyx'
                          ? 'bg-[var(--accent-soft)] border border-[var(--accent-border)] shadow-xs'
                          : 'hover:bg-[var(--bg-pill)] border border-transparent hover:border-[var(--accent-border)]'
                          }`}
                      >
                        <div className="flex items-center gap-2.5">
                          <div className="w-8 h-8 rounded-lg tk-badge-amber flex items-center justify-center text-base shrink-0">
                            🏋️‍♂️
                          </div>
                          <div>
                            <div className="text-xs font-bold tk-amber flex items-center gap-1.5">
                              <span>4. ONYX Gym App</span>
                              <span className="text-[11px] font-extrabold px-1.5 py-0.2 rounded tk-badge-amber">v1.0 Pro</span>
                            </div>
                            <div className="text-[11px] tk-muted font-medium">Diet Engine &amp; Athletic OS</div>
                          </div>
                        </div>
                        <span className="text-[11px] font-bold tk-badge-amber px-2 py-0.5 rounded-md shrink-0">
                          Open ➜
                        </span>
                      </div>

                      {/* 5. Inventory */}
                      <div
                        onClick={() => handleLinkClick('/inventory-pro')}
                        className={`flex items-center justify-between p-2.5 rounded-xl cursor-pointer transition-all ${currentPath === '/inventory-pro' || currentPath === '/inventory' || currentPath === '/warehouse'
                          ? 'bg-[var(--accent-soft)] border border-[var(--accent-border)] shadow-xs'
                          : 'hover:bg-[var(--bg-pill)] border border-transparent hover:border-[var(--accent-border)]'
                          }`}
                      >
                        <div className="flex items-center gap-2.5">
                          <div className="w-8 h-8 rounded-lg tk-badge-amber flex items-center justify-center text-base shrink-0">
                            📦
                          </div>
                          <div>
                            <div className="text-xs font-bold tk-amber flex items-center gap-1.5">
                              <span>5. Inventory Pro</span>
                              <span className="text-[11px] font-extrabold px-1.5 py-0.2 rounded tk-badge-amber">v2.3 Pro</span>
                            </div>
                            <div className="text-[11px] tk-muted font-medium">Warehouse Stock &amp; Barcode</div>
                          </div>
                        </div>
                        <span className="text-[11px] font-bold tk-badge-amber px-2 py-0.5 rounded-md shrink-0">
                          Go ➜
                        </span>
                      </div>
                      {/* 6. Pharma & Medical ERP */}
                      <div
                        onClick={() => handleLinkClick('/pharma')}
                        className={`flex items-center justify-between p-2.5 rounded-xl cursor-pointer transition-all ${currentPath === '/pharma' || currentPath === '/medical' || currentPath === '/pharmacy' || currentPath === '/pharma-erp'
                          ? 'bg-[var(--accent-soft)] border border-[var(--accent-border)] shadow-xs'
                          : 'hover:bg-[var(--bg-pill)] border border-transparent hover:border-[var(--accent-border)]'
                          }`}
                      >
                        <div className="flex items-center gap-2.5">
                          <div className="w-8 h-8 rounded-lg tk-badge-sky flex items-center justify-center text-base shrink-0">
                            💊
                          </div>
                          <div>
                            <div className="text-xs font-bold tk-sky flex items-center gap-1.5">
                              <span>6. Pharma &amp; Medical</span>
                              <span className="text-[11px] font-extrabold px-1.5 py-0.2 rounded tk-badge-sky">v8.8.8</span>
                            </div>
                            <div className="text-[11px] tk-muted font-medium">Batch FEFO, DL 20B/21B &amp; ATMS</div>
                          </div>
                        </div>
                        <span className="text-[11px] font-bold tk-badge-sky px-2 py-0.5 rounded-md shrink-0">
                          New ➜
                        </span>
                      </div>
                    </div>
                  </div>
                </>
              )}
            </div>

            <button
              onClick={() => handleLinkClick('/demo')}
              className="px-3.5 py-1.5 rounded-full text-xs font-semibold tk-text-2 hover:text-[var(--text-primary)] hover:bg-[var(--bg-pill)] transition-all cursor-pointer select-none"
            >
              Try Demo
            </button>
            {onToggleHeroTheme && (
              <button
                onClick={onToggleHeroTheme}
                title={isDay ? 'Switch Theme to Night Mode' : 'Switch Theme to Day Mode'}
                aria-label={isDay ? 'Switch to Night Mode' : 'Switch to Day Mode'}
                className="h-8 px-3 rounded-full border border-[var(--accent-border)] tk-pill tk-text flex items-center gap-1.5 text-xs font-bold transition-all cursor-pointer shrink-0 hover:border-[var(--accent-amber)]"
              >
                {isDay ? (
                  <>
                    <Sun className="w-3.5 h-3.5 tk-amber" />
                    <span>Day</span>
                  </>
                ) : (
                  <>
                    <Moon className="w-3.5 h-3.5 tk-indigo" />
                    <span>Night</span>
                  </>
                )}
              </button>
            )}
            <button
              onClick={() => handleLinkClick('/pricing')}
              className="group flex items-center gap-1.5 px-4 py-1.5 rounded-full text-xs font-bold tk-btn-primary shadow-[0_4px_14px_rgba(14,165,233,0.3)] hover:scale-[1.02] active:scale-95 transition-all cursor-pointer select-none shrink-0"
            >
              <span>Start Free Trial</span>
              <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-0.5 transition-transform" />
            </button>
          </div>

          {/* Mobile & Tablet Hamburger Controls (< lg) */}
          <div className="flex lg:hidden items-center gap-2">
            {onToggleHeroTheme && (
              <button
                onClick={onToggleHeroTheme}
                title={isDay ? 'Switch Theme to Night Mode' : 'Switch Theme to Day Mode'}
                aria-label={isDay ? 'Switch to Night Mode' : 'Switch to Day Mode'}
                className="h-8 px-2.5 rounded-full border border-[var(--accent-border)] tk-pill tk-text flex items-center gap-1 text-[11px] font-bold cursor-pointer"
              >
                {isDay ? <Sun className="w-3.5 h-3.5 tk-amber" /> : <Moon className="w-3.5 h-3.5 tk-indigo" />}
                <span>{isDay ? 'Day' : 'Night'}</span>
              </button>
            )}
            <button
              onClick={() => handleLinkClick('/demo')}
              className="px-3 py-1.5 rounded-full text-xs font-bold tk-badge-amber cursor-pointer transition-colors"
            >
              Demo
            </button>
            <button
              onClick={() => handleLinkClick('/pricing')}
              className="px-3 py-1.5 rounded-full text-xs font-bold tk-btn-primary shadow-xs cursor-pointer"
            >
              Trial
            </button>
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              aria-label="Toggle Navigation Menu"
              className="p-2 rounded-full tk-text-2 hover:text-[var(--text-primary)] hover:bg-[var(--bg-pill)] focus:outline-none transition-colors cursor-pointer"
            >
              {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile & Tablet Drawer */}
      {mobileMenuOpen && (
        <div className="pointer-events-auto lg:hidden max-w-7xl mx-auto mt-2 rounded-3xl tk-surface backdrop-blur-2xl border border-[var(--border-strong)] shadow-[0_20px_50px_rgba(0,0,0,0.22)] p-4 space-y-3 animate-fade-in max-h-[82vh] overflow-y-auto">
          {/* Software Ecosystem Mobile Selector */}
          <div className="p-2.5 rounded-2xl tk-pill border border-[var(--border-subtle)] tk-text space-y-2">
            <div className="text-[11px] font-bold tk-muted uppercase tracking-wider px-1">
              Select Software Product
            </div>
            <div className="grid grid-cols-2 gap-2">
              <button
                onClick={() => handleLinkClick('/')}
                className="flex items-center gap-2 p-2 rounded-xl tk-surface hover:border-[var(--accent-amber)] border border-[var(--border-subtle)] text-left cursor-pointer transition-colors"
              >
                <span className="text-base">🧾</span>
                <div>
                  <div className="text-xs font-bold tk-text">1. Full ERP</div>
                  <div className="text-[11px] tk-sky font-semibold">Light Bill ERP</div>
                </div>
              </button>

              <button
                onClick={() => handleLinkClick('/8pm')}
                className="flex items-center gap-2 p-2 rounded-xl tk-badge-emerald text-left cursor-pointer transition-colors"
              >
                <span className="text-base">🎱</span>
                <div>
                  <div className="text-xs font-bold tk-green">2. 8PM Pool</div>
                  <div className="text-[11px] tk-green font-semibold">v2.3 Pro Suite</div>
                </div>
              </button>

              <button
                onClick={() => handleLinkClick('/restaurant')}
                className="flex items-center gap-2 p-2 rounded-xl tk-badge-sky text-left cursor-pointer transition-colors"
              >
                <span className="text-base">🍽️</span>
                <div>
                  <div className="text-xs font-bold tk-sky">3. Restaurant OS</div>
                  <div className="text-[11px] tk-sky font-semibold">3-Screen Sync</div>
                </div>
              </button>

              <button
                onClick={() => handleLinkClick('/onyx-gym')}
                className="flex items-center gap-2 p-2 rounded-xl tk-badge-amber text-left cursor-pointer transition-colors"
              >
                <span className="text-base">🏋️</span>
                <div>
                  <div className="text-xs font-bold tk-amber">4. ONYX Gym</div>
                  <div className="text-[11px] tk-amber font-semibold">Athletic OS</div>
                </div>
              </button>

              <button
                onClick={() => handleLinkClick('/inventory-pro')}
                className="flex items-center gap-2 p-2 rounded-xl tk-badge-sky text-left cursor-pointer transition-colors"
              >
                <span className="text-base">📦</span>
                <div>
                  <div className="text-xs font-bold tk-sky">5. Inventory Pro</div>
                  <div className="text-[11px] tk-sky font-semibold">Warehouse &amp; Barcode</div>
                </div>
              </button>

              <button
                onClick={() => handleLinkClick('/pharma')}
                className="flex items-center gap-2 p-2 rounded-xl tk-badge-sky text-left cursor-pointer transition-colors"
              >
                <span className="text-base">💊</span>
                <div>
                  <div className="text-xs font-bold tk-sky">6. Pharma ERP</div>
                  <div className="text-[11px] tk-sky font-semibold">Batch FEFO &amp; ATMS</div>
                </div>
              </button>
            </div>
          </div>

          <div className="space-y-1">
            {navItems.map((item) => {
              const isActive = currentPath === item.path;
              return (
                <button
                  key={item.path}
                  onClick={() => handleLinkClick(item.path)}
                  className={`block w-full text-left px-4 py-2.5 rounded-xl text-sm font-semibold transition-colors cursor-pointer ${isActive
                    ? 'tk-btn-primary font-bold'
                    : 'tk-text-2 hover:bg-[var(--bg-pill)] hover:text-[var(--text-primary)]'
                    }`}
                >
                  {item.label}
                </button>
              );
            })}
          </div>

          <div className="pt-2 border-t border-[var(--border-subtle)] space-y-2">
            <div className="px-2 py-1 flex items-center justify-between text-xs tk-muted">
              <span className="flex items-center gap-1.5">
                <ShieldCheck className="w-4 h-4 tk-green" /> 35-Day Full Trial
              </span>
              <span className="flex items-center gap-1 tk-amber font-medium">
                <Sparkles className="w-3.5 h-3.5" /> ₹{siteConfig.pricing.annual.offerPrice.toLocaleString('en-IN')}/yr Offer
              </span>
            </div>
            <button
              onClick={() => handleLinkClick('/pricing')}
              className="w-full py-2.5 rounded-xl tk-btn-primary font-bold text-sm shadow-md cursor-pointer"
            >
              Start Free Trial ➜
            </button>
          </div>
        </div>
      )}
    </header>
  );
};
