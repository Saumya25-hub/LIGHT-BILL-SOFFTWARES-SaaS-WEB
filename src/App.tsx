import { useState, useEffect } from 'react';
import { Layout } from './components/layout/Layout';
import { HomePage } from './pages/HomePage';
import { ProductPage } from './pages/ProductPage';
import { PricingPage } from './pages/PricingPage';
import { DemoPage } from './pages/DemoPage';
import { DownloadPage } from './pages/DownloadPage';
import { AboutPage } from './pages/AboutPage';
import { SupportPage } from './pages/SupportPage';
import { PrivacyPage } from './pages/PrivacyPage';
import { EightPmPoolPage } from './pages/EightPmPoolPage';
import { OnyxGymPage } from './pages/OnyxGymPage';
import { DeveloperPolicyPage } from './pages/DeveloperPolicyPage';
import { DeveloperRegistrationPage } from './pages/DeveloperRegistrationPage';
import { MultiCounterPage } from './pages/MultiCounterPage';
import { RestaurantHotelPage } from './pages/RestaurantHotelPage';
import { InventoryProPage } from './pages/InventoryProPage';
import { PharmaPage } from './pages/PharmaPage';
import { UpdatesPage } from './pages/UpdatesPage';
import { CosmicWarpSplash } from './components/cinema/CosmicWarpSplash';
import { LuxuryCustomCursor } from './components/ui/LuxuryCustomCursor';
import { siteConfig } from './config/siteConfig';

export type SiteTheme = 'day' | 'night';

function getInitialSiteTheme(): SiteTheme {
  try {
    const param = new URLSearchParams(window.location.search).get('theme')?.toLowerCase();
    if (param === 'day' || param === 'night') return param;
    const saved = localStorage.getItem('sb-theme') ?? localStorage.getItem('signatures_hero_theme');
    return saved === 'day' ? 'day' : 'night';
  } catch {
    return 'night';
  }
}

export function App() {
  const getInitialPath = () => {
    const path = window.location.pathname;
    if (path.startsWith('/')) {
      return path === '' ? '/' : path;
    }
    return '/';
  };

  const [currentPath, setCurrentPath] = useState<string>(getInitialPath);
  const [isWarping, setIsWarping] = useState(false);
  const [warpTarget, setWarpTarget] = useState<string>('/demo');
  const [heroTheme, setHeroTheme] = useState<SiteTheme>(getInitialSiteTheme);

  const setHeroThemeMode = (next: SiteTheme) => {
    setHeroTheme(next);
    try {
      localStorage.setItem('sb-theme', next);
    } catch {
      // Ignore storage errors
    }
  };

  const toggleHeroTheme = () => {
    setHeroTheme((prev) => {
      const next: SiteTheme = prev === 'day' ? 'night' : 'day';
      try {
        localStorage.setItem('sb-theme', next);
      } catch {
        // Ignore storage errors
      }
      return next;
    });
  };

  // Global Day / Night theme synchronization across html, body, and meta theme-color
  useEffect(() => {
    const root = document.documentElement;
    root.dataset.theme = heroTheme;
    root.classList.toggle('theme-day', heroTheme === 'day');
    root.classList.toggle('theme-night', heroTheme === 'night');
    root.style.colorScheme = heroTheme === 'day' ? 'light' : 'dark';

    document.body.dataset.theme = heroTheme;
    document.body.classList.toggle('theme-day', heroTheme === 'day');
    document.body.classList.toggle('theme-night', heroTheme === 'night');

    const metaTheme = document.querySelector('meta[name="theme-color"]');
    if (metaTheme) {
      metaTheme.setAttribute('content', heroTheme === 'day' ? '#F8FAFC' : '#07080B');
    }
  }, [heroTheme]);

  const triggerWarpToDemo = (target = '/demo') => {
    setWarpTarget(target);
    setIsWarping(true);
  };

  useEffect(() => {
    const handlePopState = () => {
      setCurrentPath(window.location.pathname || '/');
    };

    window.addEventListener('popstate', handlePopState);
    return () => window.removeEventListener('popstate', handlePopState);
  }, []);

  const handleNavigate = (path: string) => {
    setCurrentPath(path);
    window.history.pushState({}, '', path);
  };

  // SEO Page Title & Canonical synchronization
  useEffect(() => {
    const pageTitles: Record<string, string> = {
      '/': `SBV1 ERP STOMS — Billing & ERP Software | ${siteConfig.company.masterName}`,
      '/product': `SBV1 ERP STOMS Features & Capabilities — ${siteConfig.brand.productName}`,
      '/pricing': `SBV1 ERP STOMS Pricing (₹3,299/yr — 21% OFF) & 35-Day Free Trial`,
      '/demo': `SBV1 ERP STOMS Interactive Demo Simulator — ${siteConfig.brand.productName}`,
      '/download': `Download SBV1 ERP STOMS Windows (.exe) — ${siteConfig.brand.productName}`,
      '/about': `About S TOM’S Enterprises & Signatures IT Groups — SBV1 ERP STOMS`,
      '/support': `Support & Rapid Helpdesk — SBV1 ERP STOMS`,
      '/privacy': `Privacy Policy & Local Data Guarantee — SBV1 ERP STOMS`,
      '/multi-counter': `1 Shop 2 Counter PCs — Real-Time Local LAN Sync | SBV1 ERP STOMS`,
      '/dual-counter': `1 Shop 2 Counter PCs — Real-Time Local LAN Sync | SBV1 ERP STOMS`,
      '/multi-pc': `1 Shop 2 Counter PCs — Real-Time Local LAN Sync | SBV1 ERP STOMS`,
      '/restaurant': 'Restaurant & Hotel OS — Real-Time 3-Device Sync: POS + Mobile + KDS | SBV1 ERP STOMS',
      '/hotel': 'Restaurant & Hotel OS — Real-Time 3-Device Sync: POS + Mobile + KDS | SBV1 ERP STOMS',
      '/restaurant-pos': 'Restaurant & Hotel OS — Real-Time 3-Device Sync: POS + Mobile + KDS | SBV1 ERP STOMS',
      '/hotel-restaurant': 'Restaurant & Hotel OS — Real-Time 3-Device Sync: POS + Mobile + KDS | SBV1 ERP STOMS',
      '/8pm': '8 PM — Elite Pool & Snooker Club Management | By STOMS',
      '/onyx-gym': 'ONYX GYM — Elite Fitness & Athletic Club OS | STOMS',
      '/gym': 'ONYX GYM — Elite Fitness & Athletic Club OS | STOMS',
      '/onyx': 'ONYX GYM — Elite Fitness & Athletic Club OS | STOMS',
      '/inventory-pro': 'Inventory Pro — Warehouse, Barcode & Multi-Godown ERP | STOMS',
      '/inventory': 'Inventory Pro — Warehouse, Barcode & Multi-Godown ERP | STOMS',
      '/warehouse': 'Inventory Pro — Warehouse, Barcode & Multi-Godown ERP | STOMS',
      '/pharma': 'Pharma & Medical Store ERP (Batch FEFO, DL 20B/21B & ATMS) | SBV1 ERP STOMS',
      '/medical': 'Pharma & Medical Store ERP (Batch FEFO, DL 20B/21B & ATMS) | SBV1 ERP STOMS',
      '/pharmacy': 'Pharma & Medical Store ERP (Batch FEFO, DL 20B/21B & ATMS) | SBV1 ERP STOMS',
      '/pharma-erp': 'Pharma & Medical Store ERP (Batch FEFO, DL 20B/21B & ATMS) | SBV1 ERP STOMS',
      '/updates': 'Patch List & Updates (ENGINE, GEAR & CHAINS) — SBV1 ERP STOMS',
      '/changelog': 'Patch List & Updates (ENGINE, GEAR & CHAINS) — SBV1 ERP STOMS',
      '/patches': 'Patch List & Updates (ENGINE, GEAR & CHAINS) — SBV1 ERP STOMS',
      '/developer-policy': 'Developer Policy & Engineering Standards — STOMS',
      '/policy': 'Company Engineering & Code Policy — STOMS',
      '/engineering-policy': 'Engineering Standards & IP Protection — STOMS',
      '/developer-registration': 'Developer Registration & Work Inquiries — STOMS',
      '/join-team': 'Work with STOMS Engineering — Developer Registration',
      '/apply': 'Developer Intake & Work Inquiry — STOMS',
    };

    document.title = pageTitles[currentPath] || `SBV1 ERP STOMS — ${siteConfig.brand.productName}`;

    const canonical = document.querySelector('link[rel="canonical"]');
    if (canonical) {
      const cleanPath = currentPath === '/' ? '/' : currentPath;
      canonical.setAttribute('href', `https://sbv1-sofftwares-saa-s-web.vercel.app${cleanPath}`);
    }
  }, [currentPath]);

  const renderCurrentPage = () => {
    switch (currentPath) {
      case '/':
        return (
          <HomePage
            onNavigate={handleNavigate}
            onLaunchDemo={() => triggerWarpToDemo('/demo')}
            heroTheme={heroTheme}
            onToggleHeroTheme={toggleHeroTheme}
            onSetHeroTheme={setHeroThemeMode}
          />
        );
      case '/product':
        return (
          <ProductPage
            onNavigate={handleNavigate}
            onLaunchDemo={() => triggerWarpToDemo('/demo')}
            heroTheme={heroTheme}
          />
        );
      case '/pricing':
        return <PricingPage onNavigate={handleNavigate} heroTheme={heroTheme} />;
      case '/demo':
        return <DemoPage onNavigate={handleNavigate} heroTheme={heroTheme} />;
      case '/download':
        return <DownloadPage onNavigate={handleNavigate} heroTheme={heroTheme} />;
      case '/about':
        return <AboutPage onNavigate={handleNavigate} heroTheme={heroTheme} />;
      case '/support':
        return <SupportPage onNavigate={handleNavigate} heroTheme={heroTheme} />;
      case '/multi-counter':
      case '/dual-counter':
      case '/multi-pc':
        return (
          <MultiCounterPage
            onNavigate={handleNavigate}
            onLaunchDemo={() => triggerWarpToDemo('/demo')}
          />
        );
      case '/restaurant':
      case '/hotel':
      case '/restaurant-pos':
      case '/hotel-restaurant':
        return (
          <RestaurantHotelPage
            onNavigate={handleNavigate}
            onLaunchDemo={() => triggerWarpToDemo('/demo')}
          />
        );
      case '/privacy':
        return <PrivacyPage onNavigate={handleNavigate} heroTheme={heroTheme} />;
      case '/8pm':
        return (
          <EightPmPoolPage
            onNavigate={handleNavigate}
            heroTheme={heroTheme}
            onToggleHeroTheme={toggleHeroTheme}
          />
        );
      case '/onyx-gym':
      case '/gym':
      case '/onyx':
        return (
          <OnyxGymPage
            onNavigate={handleNavigate}
            heroTheme={heroTheme}
            onToggleHeroTheme={toggleHeroTheme}
          />
        );
      case '/inventory-pro':
      case '/inventory':
      case '/warehouse':
        return (
          <InventoryProPage
            onNavigate={handleNavigate}
            onLaunchDemo={() => triggerWarpToDemo('/demo')}
            heroTheme={heroTheme}
          />
        );
      case '/pharma':
      case '/medical':
      case '/pharmacy':
      case '/pharma-erp':
        return (
          <PharmaPage
            onNavigate={handleNavigate}
            onLaunchDemo={() => triggerWarpToDemo('/demo')}
          />
        );
      case '/updates':
      case '/changelog':
      case '/patches':
        return <UpdatesPage onNavigate={handleNavigate} heroTheme={heroTheme} />;
      case '/developer-policy':
      case '/policy':
      case '/engineering-policy':
      case '/company-policy':
        return <DeveloperPolicyPage onNavigate={handleNavigate} heroTheme={heroTheme} />;
      case '/developer-registration':
      case '/join-team':
      case '/apply':
      case '/careers':
        return <DeveloperRegistrationPage onNavigate={handleNavigate} heroTheme={heroTheme} />;
      default:
        return (
          <HomePage
            onNavigate={handleNavigate}
            onLaunchDemo={() => triggerWarpToDemo('/demo')}
            heroTheme={heroTheme}
            onToggleHeroTheme={toggleHeroTheme}
            onSetHeroTheme={setHeroThemeMode}
          />
        );
    }
  };

  return (
    <>
      {/* Awwwards-grade Luxury Fluid Magnetic Custom Cursor */}
      <LuxuryCustomCursor />

      <Layout
        currentPath={currentPath}
        onNavigate={handleNavigate}
        onLaunchDemo={() => triggerWarpToDemo('/demo')}
        heroTheme={heroTheme}
        onToggleHeroTheme={toggleHeroTheme}
      >
        {renderCurrentPage()}
      </Layout>

      {/* Ultra-Cinematic Cosmic Hyperspace Warp Loading Splash ("Paisa Vasool Animation") */}
      <CosmicWarpSplash
        isOpen={isWarping}
        targetPath={warpTarget}
        onComplete={() => {
          handleNavigate(warpTarget);
          setIsWarping(false);
          window.scrollTo({ top: 0, behavior: 'instant' });
        }}
        onCancel={() => {
          handleNavigate(warpTarget);
          setIsWarping(false);
        }}
      />
    </>
  );
}

export default App;
