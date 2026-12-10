import React, { useEffect, useMemo, useRef, useState } from 'react';
import {
  ArrowRight,
  Zap,
  CheckCircle2,
  Monitor,
  Download,
  ShieldCheck,
  Sparkles,
  Play,
  Database,
} from 'lucide-react';
import { RollingText } from '../ui/RollingText';
import { Spatial3DCard } from '../ui/Spatial3DCard';
import { ClientLogoMarquee } from './ClientLogoMarquee';
import { FestivalManager, type FestivalSnapshot } from '../../festival/FestivalManager';
import { FestivalGreetingChip } from '../../festival/FestivalGreetingChip';
import { FestivalDevPanel } from '../../festival/FestivalDevPanel';

interface ComponineHeroProps {
  onNavigate?: (path: string) => void;
  onLaunchDemo?: () => void;
  onExploreClick?: () => void;
  heroTheme?: 'day' | 'night';
  onSetHeroTheme?: (theme: 'day' | 'night') => void;
}

const AmbientSparksCanvas: React.FC = () => {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let animationId: number;
    let width = (canvas.width = window.innerWidth);
    let height = (canvas.height = window.innerHeight);

    const handleResize = () => {
      if (!canvas) return;
      width = canvas.width = window.innerWidth;
      height = canvas.height = window.innerHeight;
    };
    window.addEventListener('resize', handleResize);

    interface Spark {
      x: number;
      y: number;
      vx: number;
      vy: number;
      radius: number;
      alpha: number;
      maxAlpha: number;
      color: string;
      speed: number;
    }

    const sparks: Spark[] = [];
    const colors = ['#F59E0B', '#38BDF8', '#10B981', '#FCD34D'];

    for (let i = 0; i < 36; i++) {
      sparks.push({
        x: Math.random() * width,
        y: Math.random() * height,
        vx: (Math.random() - 0.5) * 0.35,
        vy: -0.15 - Math.random() * 0.35,
        radius: 1 + Math.random() * 1.4,
        alpha: Math.random() * 0.5,
        maxAlpha: 0.25 + Math.random() * 0.4,
        color: colors[Math.floor(Math.random() * colors.length)],
        speed: 0.004 + Math.random() * 0.008,
      });
    }

    const render = () => {
      ctx.clearRect(0, 0, width, height);

      for (const s of sparks) {
        s.x += s.vx;
        s.y += s.vy;
        s.alpha += s.speed;

        if (s.alpha > s.maxAlpha || s.alpha < 0.05) {
          s.speed = -s.speed;
        }
        if (s.y < 0) {
          s.y = height + 10;
          s.x = Math.random() * width;
        }

        ctx.beginPath();
        ctx.arc(s.x, s.y, s.radius * 2.4, 0, Math.PI * 2);
        ctx.fillStyle = s.color;
        ctx.globalAlpha = Math.max(0, Math.min(1, s.alpha * 0.22));
        ctx.fill();

        ctx.beginPath();
        ctx.arc(s.x, s.y, s.radius, 0, Math.PI * 2);
        ctx.fillStyle = s.color;
        ctx.globalAlpha = Math.max(0, Math.min(1, s.alpha));
        ctx.fill();
      }

      ctx.globalAlpha = 1;
      animationId = requestAnimationFrame(render);
    };

    animationId = requestAnimationFrame(render);

    return () => {
      cancelAnimationFrame(animationId);
      window.removeEventListener('resize', handleResize);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      className="absolute inset-0 w-full h-full pointer-events-none z-10 opacity-65"
      aria-hidden="true"
    />
  );
};

export const ComponineHero: React.FC<ComponineHeroProps> = ({
  onNavigate,
  onLaunchDemo,
  onExploreClick,
  heroTheme = 'day',
  onSetHeroTheme,
}) => {
  const isDay = heroTheme === 'day';
  const heroStageRef = useRef<HTMLDivElement | null>(null);
  const initialThemeRef = useRef(heroTheme);
  const festivalManager = useMemo(() => new FestivalManager({ leadDays: 5 }), []);
  const [festivalSnapshot, setFestivalSnapshot] = useState<FestivalSnapshot>(() =>
    festivalManager.getSnapshot()
  );

  useEffect(() => {
    return festivalManager.subscribe(setFestivalSnapshot);
  }, [festivalManager]);

  useEffect(() => {
    const stageEl = heroStageRef.current;
    if (!stageEl) return;
    festivalManager.mount(stageEl, {
      theme: initialThemeRef.current,
      soundEnabled: false,
    });
    return () => {
      festivalManager.unmount();
    };
  }, [festivalManager]);

  useEffect(() => {
    festivalManager.setTheme(heroTheme);
  }, [festivalManager, heroTheme]);

  return (
    <section
      className="theme-surface-root relative w-full min-h-screen flex flex-col justify-between overflow-hidden tk-text select-none"
    >
      {/* 0. Home Hero Section Background Images (Anchored to Top so Indian Flag is never cut, Brightened for Day & Night) */}
      <div className="theme-preserve-dark absolute inset-0 w-full h-full pointer-events-none z-0 overflow-hidden">
        {/* Day Image */}
        <img
          src="/assets/home_hero_surat_day.jpg"
          alt="Surat Day Highway Skyline & Indian Flag"
          className={`absolute inset-0 w-full h-full object-cover object-[65%_top] sm:object-top brightness-[1.14] contrast-[1.06] saturate-[1.08] transition-opacity duration-700 ease-out ${isDay ? 'opacity-100' : 'opacity-0'
            }`}
        />
        {/* Night Image */}
        <img
          src="/assets/home_hero_surat_night.jpg"
          alt="Surat Night Highway Skyline & Indian Flag"
          className={`absolute inset-0 w-full h-full object-cover object-[65%_top] sm:object-top brightness-[1.22] contrast-[1.06] saturate-[1.12] transition-opacity duration-700 ease-out ${isDay ? 'opacity-0' : 'opacity-100'
            }`}
        />
        {/* Balanced Directional Overlays: Strong dark scrim behind left copy for >= 8:1 contrast while keeping sky & Indian flag bright */}
        <div
          className="absolute inset-0 pointer-events-none transition-all duration-700 bg-gradient-to-r from-[#07080B]/92 via-[#07080B]/74 to-transparent lg:w-[68%]"
        />
        <div
          className="absolute inset-0 pointer-events-none transition-all duration-700 bg-gradient-to-b from-transparent via-transparent to-[#07080B]/95"
        />
      </div>

      {/* Clipped Hero Stage (strictly bounds all festival canvases above the bottom ticker & below navbar) */}
      <div
        ref={heroStageRef}
        className="relative w-full flex-1 flex flex-col justify-center overflow-hidden pt-24 sm:pt-28 lg:pt-32"
      >
        {/* Subtle Ambient Sparks */}
        <AmbientSparksCanvas />

        {/* Main Balanced 3D Hero Stage */}
        <div className="relative z-20 w-full max-w-7xl mx-auto px-4 sm:px-8 lg:px-10 flex-1 flex items-center py-6 sm:py-10 lg:py-12">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center w-full">
            {/* LEFT COLUMN: Crisp Aligned Copy & CTAs (always over dark directional scrim) */}
            <div data-surface="dark" className="theme-preserve-dark lg:col-span-7 space-y-6 text-center lg:text-left flex flex-col items-center lg:items-start hero-headline-avoid">
              {/* Status Pill Row */}
              <div className="flex flex-wrap items-center justify-center lg:justify-start gap-2.5">
                <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#07080B]/88 border border-amber-500/40 shadow-[0_0_20px_rgba(245,158,11,0.18)] backdrop-blur-xl">
                  <span className="relative flex h-2 w-2" aria-hidden="true">
                    <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-amber-400 opacity-75" />
                    <span className="relative inline-flex rounded-full h-2 w-2 bg-amber-500" />
                  </span>
                  <span className="font-mono font-bold text-[11px] sm:text-xs tracking-wider tk-amber uppercase flex items-center gap-1.5">
                    <Sparkles className="w-3.5 h-3.5 tk-amber" />
                    <span>STOMS SBV1 // v2.2.9</span>
                  </span>
                </div>

                <button
                  onClick={() => onNavigate && onNavigate('/multi-counter')}
                  className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-[#07080B]/88 hover:bg-sky-900/80 border border-sky-400/45 tk-sky text-[11px] sm:text-xs font-semibold transition-all cursor-pointer shadow-[0_0_15px_rgba(14,165,233,0.2)] hover:scale-105 active:scale-95"
                >
                  <Monitor className="w-3.5 h-3.5 tk-sky" />
                  <span>2-Counter LAN Sync</span>
                  <ArrowRight className="w-3 h-3 tk-sky" />
                </button>
              </div>

              {/* Clean Typography Headline */}
              <div className="space-y-4">
                <h1 className="font-grotesk font-black text-3xl sm:text-5xl lg:text-[3.4rem] xl:text-[3.85rem] leading-[1.08] tracking-tight uppercase tk-text text-balance drop-shadow-[0_6px_28px_rgba(0,0,0,0.95)]">
                  High-Speed Offline ERP. <br className="hidden sm:inline" />
                  <span className="tk-gold-grad">
                    0ms Speed. Zero Lag.
                  </span>
                </h1>

                <p className="font-sans text-sm sm:text-base lg:text-[17px] tk-text-2 max-w-2xl mx-auto lg:mx-0 leading-relaxed font-normal drop-shadow-[0_2px_12px_rgba(0,0,0,0.95)]">
                  Air-gapped desktop accounting, dual-counter LAN synchronization, 1-click CA GST returns (GSTR-1/2B/3B), and weaving mill automation. Built for Indian businesses who demand 100% data ownership.
                </p>
              </div>

              {/* Action CTAs */}
              <div className="flex flex-col sm:flex-row flex-wrap items-center justify-center lg:justify-start gap-3 pt-1 w-full sm:w-auto">
                <button
                  onClick={() => {
                    festivalManager.finale();
                    if (onLaunchDemo) onLaunchDemo();
                    else if (onNavigate) onNavigate('/demo');
                  }}
                  className="w-full sm:w-auto group relative inline-flex items-center justify-center gap-2.5 px-7 py-3.5 rounded-full tk-btn-gold font-grotesk font-black text-xs sm:text-sm tracking-wider uppercase shadow-[0_0_30px_rgba(245,158,11,0.45)] hover:shadow-[0_0_50px_rgba(245,158,11,0.8)] hover:scale-[1.03] active:scale-95 transition-all duration-300 cursor-pointer overflow-hidden border border-amber-200"
                >
                  <div className="absolute inset-0 opacity-20 pointer-events-none bg-[radial-gradient(#000_1.5px,transparent_1.5px)] [background-size:6px_6px] animate-halftone" />
                  <Zap className="w-4 h-4 fill-current animate-pulse" />
                  <RollingText text="Launch Live Demo" charClassName="font-extrabold" />
                  <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                </button>

                <button
                  onClick={() => onNavigate && onNavigate('/download')}
                  className="w-full sm:w-auto group inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-full bg-[#0B0D13]/90 hover:bg-[#141824] border border-white/25 hover:border-amber-400/60 tk-text transition-all cursor-pointer backdrop-blur-xl shadow-md hover:scale-[1.02] active:scale-95 text-xs sm:text-sm font-grotesk font-bold"
                >
                  <Download className="w-4 h-4 tk-amber group-hover:translate-y-0.5 transition-transform" />
                  <span>Download .exe</span>
                </button>

                <button
                  onClick={() => {
                    if (onExploreClick) onExploreClick();
                    else {
                      const el = document.getElementById('software-suite');
                      if (el) el.scrollIntoView({ behavior: 'smooth' });
                      else if (onNavigate) onNavigate('/product');
                    }
                  }}
                  className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-5 py-3.5 rounded-full bg-[#0B0D13]/88 hover:bg-[#141824] border border-white/20 hover:border-white/35 tk-text-2 hover:tk-text transition-all cursor-pointer text-xs sm:text-sm font-grotesk font-semibold"
                >
                  <span>5 Industry Apps ➜</span>
                </button>
              </div>

              {/* Compact Aligned Architectural Metrics Strip */}
              <div className="pt-2 w-full max-w-xl">
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5 text-left">
                  {[
                    { icon: CheckCircle2, color: 'tk-green', title: '0ms Query', sub: 'Local SQLite' },
                    { icon: Monitor, color: 'tk-sky', title: '2 Counters', sub: '1 Shop LAN Sync' },
                    { icon: Zap, color: 'tk-amber', title: '1-Click CA', sub: 'GSTR-1 / 2B / 3B' },
                    { icon: ShieldCheck, color: 'tk-indigo', title: '35-Day Trial', sub: 'Zero Card Needed' },
                  ].map((stat, i) => {
                    const Icon = stat.icon;
                    return (
                      <div
                        key={i}
                        className="p-2.5 rounded-xl bg-[#07080B]/90 border border-white/18 backdrop-blur-xl flex items-center gap-2 shadow-lg"
                      >
                        <Icon className={`w-4 h-4 ${stat.color} shrink-0`} />
                        <div className="min-w-0">
                          <div className="text-xs font-grotesk font-bold tk-text truncate">{stat.title}</div>
                          <div className="text-[11px] font-mono tk-muted truncate">{stat.sub}</div>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>
            </div>

            {/* RIGHT COLUMN: Interactive 3D Floating Product Stage */}
            <div className="lg:col-span-5 relative perspective-1000 w-full max-w-lg mx-auto lg:max-w-none hero-dashboard-avoid">
              {/* Ambient 3D Floor Glow */}
              <div
                className={`absolute -inset-4 rounded-3xl blur-2xl opacity-75 pointer-events-none transition-all duration-500 ${isDay
                  ? 'bg-gradient-to-tr from-white/50 via-sky-300/30 to-amber-300/25'
                  : 'bg-gradient-to-tr from-amber-500/20 via-sky-500/15 to-emerald-500/15'
                  }`}
              />

              <Spatial3DCard
                accent="amber"
                tiltIntensity={7}
                data-no-fw="true"
                data-surface={isDay ? 'light' : 'dark'}
                className={`p-3 sm:p-4 transition-all duration-500 ${isDay
                  ? '!bg-white/[0.97] !border-slate-200 !shadow-[0_25px_70px_rgba(15,23,42,0.28)]'
                  : '!bg-[#0D1017]/[0.97] border-amber-500/30 shadow-[0_25px_70px_rgba(0,0,0,0.9)]'
                  }`}
              >
                {/* Window Top Bar */}
                <div className="flex items-center justify-between pb-3 mb-3 border-b border-[var(--border-subtle)] px-1 transition-colors duration-500">
                  <div className="flex items-center gap-1.5">
                    <span className="w-2.5 h-2.5 rounded-full bg-rose-500/85" aria-hidden="true" />
                    <span className="w-2.5 h-2.5 rounded-full bg-amber-400/85" aria-hidden="true" />
                    <span className="w-2.5 h-2.5 rounded-full bg-emerald-400/85" aria-hidden="true" />
                    <span className="ml-2 text-[11px] font-mono font-semibold uppercase tracking-wider tk-muted">
                      SBV1_DESKTOP_KERNEL.EXE
                    </span>
                  </div>
                  <span className="inline-flex items-center gap-1.5 text-[11px] font-mono font-semibold px-2.5 py-0.5 rounded-full tk-badge-green">
                    <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-ping" aria-hidden="true" />
                    <span>0ms LIVE</span>
                  </span>
                </div>

                {/* 3D Software Frame Preview */}
                <div
                  onClick={() => {
                    festivalManager.finale();
                    if (onLaunchDemo) onLaunchDemo();
                    else if (onNavigate) onNavigate('/demo');
                  }}
                  className="relative rounded-xl overflow-hidden border border-[var(--border-subtle)] cursor-pointer group transition-colors duration-500 tk-surface"
                >
                  <img
                    src={isDay ? '/assets/desktop-dashboard-light.png' : '/assets/desktop-dashboard-dark.png'}
                    alt="STOMS Signatures Light Bill ERP 3D Preview"
                    className="w-full h-auto object-cover group-hover:scale-[1.03] transition-transform duration-500"
                  />

                  {/* Hover Overlay Play Trigger */}
                  <div
                    className={`absolute inset-0 flex flex-col justify-between p-4 transition-colors duration-500 ${isDay
                      ? 'bg-gradient-to-t from-white/[0.97] via-white/65 to-transparent'
                      : 'bg-gradient-to-t from-[#090B10]/[0.96] via-[#090B10]/55 to-transparent'
                      }`}
                  >
                    <div className="flex justify-end">
                      <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg backdrop-blur-md text-[11px] font-mono font-semibold tk-badge-amber shadow-sm">
                        <Database className="w-3 h-3 tk-amber" />
                        <span>SQLite WAL Encrypted</span>
                      </span>
                    </div>

                    <div className="flex items-center justify-between gap-3">
                      <div>
                        <div className="font-grotesk font-bold text-sm sm:text-base tk-text">
                          Interactive Browser Sandbox
                        </div>
                        <div className="text-[11px] font-mono font-medium tk-text-2">
                          Test Billing, GST &amp; Thermal Print Now
                        </div>
                      </div>
                      <div className="w-10 h-10 rounded-full tk-btn-gold flex items-center justify-center shadow-[0_0_20px_rgba(245,158,11,0.6)] group-hover:scale-110 transition-transform shrink-0">
                        <Play className="w-4 h-4 fill-current ml-0.5" />
                      </div>
                    </div>
                  </div>
                </div>

                {/* Bottom Telemetry Strip */}
                <div className="grid grid-cols-3 gap-2 pt-3 mt-1 text-center font-mono text-[11px]">
                  <div className="p-2 rounded-lg border border-[var(--border-subtle)] tk-pill">
                    <div className="tk-muted">THERMAL PRINT</div>
                    <div className="tk-text font-bold">80mm / A4 PDF</div>
                  </div>
                  <div className="p-2 rounded-lg border border-[var(--border-subtle)] tk-pill">
                    <div className="tk-muted">ARCHITECTURE</div>
                    <div className="tk-sky font-bold">.NET 8 Native</div>
                  </div>
                  <div className="p-2 rounded-lg border border-[var(--border-subtle)] tk-pill">
                    <div className="tk-muted">OFFLINE VAULT</div>
                    <div className="tk-green font-bold">100% Local DB</div>
                  </div>
                </div>
              </Spatial3DCard>
            </div>
          </div>
        </div>

        {/* Dismissible Festival Greeting Chip (clipped strictly inside Hero stage) */}
        <FestivalGreetingChip activeFestival={festivalSnapshot.active} theme={heroTheme} />

        {/* Ctrl+Shift+F Festival Dev Panel (mounted only when Home Hero is active) */}
        <FestivalDevPanel
          snapshot={festivalSnapshot}
          heroTheme={heroTheme}
          onChangeTheme={(next) => onSetHeroTheme?.(next)}
          onChangeOverrides={(fest, dateStr) => festivalManager.setOverrides(fest, dateStr)}
        />
      </div>

      {/* Bottom Infinite Partner Marquee */}
      <div className="relative z-20 overflow-hidden w-full">
        <ClientLogoMarquee heroTheme={heroTheme} />
      </div>
    </section>
  );
};
