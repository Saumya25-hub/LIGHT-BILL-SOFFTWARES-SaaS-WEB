import defaultFestivalsTable from './festivals.json';
import {
  getActiveFestival,
  getMsUntilNextMidnightIST,
  getTodayIST,
  VALID_FESTIVAL_IDS,
} from './dateLogic';
import type { ActiveFestivalInfo, FestivalEffect, FestivalId, FestivalsTable, HeroTheme } from './types';
import { createDiwaliEffect } from './effects/diwali';
import { createUttarayanEffect } from './effects/uttarayan';
import { createHoliEffect } from './effects/holi';
import { createJanmashtamiEffect } from './effects/janmashtami';
import { createGaneshEffect } from './effects/ganesh';
import { createNavratriEffect } from './effects/navratri';
import { createChristmasEffect } from './effects/christmas';
import { createIndianFestivalEffect } from './effects/indianFestivals';

export interface FestivalManagerConfig {
  leadDays?: number;
  festivalsUrl?: string | null;
}

export type FestivalOverrideValue = FestivalId | 'off' | null;

export interface FestivalSnapshot {
  active: ActiveFestivalInfo | null;
  effectiveDate: string;
  theme: HeroTheme;
  effectActive: boolean;
  overrideFestival: FestivalOverrideValue;
  overrideDate: string | null;
}

const EFFECT_FACTORIES: Record<FestivalId, () => FestivalEffect> = {
  newyear: () => createIndianFestivalEffect('newyear'),
  uttarayan: createUttarayanEffect,
  republic: () => createIndianFestivalEffect('republic'),
  mahashivratri: () => createIndianFestivalEffect('mahashivratri'),
  holi: createHoliEffect,
  independence: () => createIndianFestivalEffect('independence'),
  rakhi: () => createIndianFestivalEffect('rakhi'),
  janmashtami: createJanmashtamiEffect,
  ganesh: createGaneshEffect,
  navratri: createNavratriEffect,
  dussehra: () => createIndianFestivalEffect('dussehra'),
  diwali: createDiwaliEffect,
  gurpurab: () => createIndianFestivalEffect('gurpurab'),
  christmas: createChristmasEffect,
};

function mergeTables(base: FestivalsTable, patch: Partial<FestivalsTable>): FestivalsTable {
  const mergedYears: FestivalsTable['years'] = { ...base.years };
  if (patch.years) {
    for (const yr of Object.keys(patch.years)) {
      mergedYears[yr] = {
        ...(mergedYears[yr] || {}),
        ...(patch.years[yr] || {}),
      };
    }
  }
  const merged: FestivalsTable = { ...base, years: mergedYears };
  for (const key of Object.keys(patch)) {
    if (key !== 'years' && patch[key]) {
      const baseEntry = base[key] as Record<string, unknown> | undefined;
      const patchEntry = patch[key] as Record<string, unknown>;
      merged[key] = { ...(baseEntry || {}), ...patchEntry };
    }
  }
  return merged;
}

export class FestivalManager {
  private leadDays: number;
  private festivalsUrl: string | null;
  private table: FestivalsTable = defaultFestivalsTable as FestivalsTable;
  private container: HTMLElement | null = null;
  private activeEffect: FestivalEffect | null = null;
  private activeInfo: ActiveFestivalInfo | null = null;
  private theme: HeroTheme = 'night';
  private soundEnabled = false;

  private overrideFestival: FestivalOverrideValue = null;
  private overrideDate: string | null = null;

  private midnightTimer: number | null = null;
  private pollInterval: number | null = null;
  private switchToken = 0;
  private listeners = new Set<(snapshot: FestivalSnapshot) => void>();

  constructor(config: FestivalManagerConfig = {}) {
    this.leadDays = config.leadDays ?? 5;
    this.festivalsUrl = config.festivalsUrl ?? null;

    if (typeof window !== 'undefined') {
      const params = new URLSearchParams(window.location.search);
      const festParam = params.get('festival')?.toLowerCase();
      if (festParam === 'off') {
        this.overrideFestival = 'off';
      } else if (festParam && VALID_FESTIVAL_IDS.includes(festParam as FestivalId)) {
        this.overrideFestival = festParam as FestivalId;
      }

      const dateParam = params.get('festivalDate');
      if (dateParam && /^\d{4}-\d{2}-\d{2}$/.test(dateParam)) {
        this.overrideDate = dateParam;
      }
    }
  }

  public getEffectiveDate(): string {
    return this.overrideDate || getTodayIST();
  }

  public getSnapshot(): FestivalSnapshot {
    const effectiveDate = this.getEffectiveDate();
    const effectActive = Boolean(this.activeInfo && this.activeInfo.allowedModes.includes(this.theme));
    return {
      active: this.activeInfo,
      effectiveDate,
      theme: this.theme,
      effectActive,
      overrideFestival: this.overrideFestival,
      overrideDate: this.overrideDate,
    };
  }

  public subscribe(cb: (snapshot: FestivalSnapshot) => void): () => void {
    this.listeners.add(cb);
    cb(this.getSnapshot());
    return () => {
      this.listeners.delete(cb);
    };
  }

  private notify() {
    const snap = this.getSnapshot();
    this.listeners.forEach((cb) => cb(snap));
  }

  public mount(
    container: HTMLElement,
    opts: { theme: HeroTheme; soundEnabled: boolean }
  ) {
    this.container = container;
    this.theme = opts.theme;
    this.soundEnabled = opts.soundEnabled;

    if (this.festivalsUrl) {
      void this.loadRemoteTable(this.festivalsUrl);
    }

    this.evaluateAndSync(false);
    this.scheduleMidnightRecheck();
    document.addEventListener('visibilitychange', this.onVisibilityChange);
    this.pollInterval = window.setInterval(() => this.evaluateAndSync(true), 10 * 60 * 1000);
  }

  private async loadRemoteTable(url: string) {
    try {
      const res = await fetch(url, { cache: 'no-store' });
      if (!res.ok) return;
      const remote = (await res.json()) as Partial<FestivalsTable>;
      this.table = mergeTables(this.table, remote);
      this.evaluateAndSync(true);
    } catch {
      // Ignore remote fetch failures and keep bundled festivals.json
    }
  }

  private onVisibilityChange = () => {
    if (!document.hidden) {
      this.evaluateAndSync(true);
      this.scheduleMidnightRecheck();
    }
  };

  private scheduleMidnightRecheck() {
    if (this.midnightTimer !== null) clearTimeout(this.midnightTimer);
    const delay = getMsUntilNextMidnightIST();
    this.midnightTimer = window.setTimeout(() => {
      this.evaluateAndSync(true);
      this.scheduleMidnightRecheck();
    }, delay);
  }

  public setTheme(nextTheme: HeroTheme) {
    if (this.theme === nextTheme) return;
    this.theme = nextTheme;
    this.evaluateAndSync(true);
  }

  public setSound(on: boolean) {
    this.soundEnabled = on;
    this.activeEffect?.setSound?.(on);
  }

  public finale() {
    this.activeEffect?.finale?.();
  }

  public setOverrides(festival: FestivalOverrideValue, dateStr: string | null) {
    this.overrideFestival = festival;
    this.overrideDate = dateStr && /^\d{4}-\d{2}-\d{2}$/.test(dateStr) ? dateStr : null;
    this.evaluateAndSync(true);
  }

  private stopActiveImmediately() {
    this.switchToken++;
    if (this.activeEffect) {
      this.activeEffect.stop();
      this.activeEffect = null;
    }
  }

  private async crossFadeStop(): Promise<void> {
    const token = ++this.switchToken;
    const oldEffect = this.activeEffect;
    if (!oldEffect) return;

    if (this.container) {
      const layers = this.container.querySelectorAll<HTMLElement>(
        '.sb-festival-layer, .sb-skyshots, .sb-ganesh-frame-wrap'
      );
      layers.forEach((el) => {
        el.style.transition = 'opacity 0.6s ease';
        el.style.opacity = '0';
      });
      await new Promise((r) => setTimeout(r, 600));
    }

    if (token !== this.switchToken) return;
    if (this.activeEffect === oldEffect) {
      oldEffect.stop();
      this.activeEffect = null;
    }
  }

  private startEffect(info: ActiveFestivalInfo) {
    if (!this.container || !info.allowedModes.includes(this.theme)) return;
    // Enforce strictly one active effect at any instant
    if (this.activeEffect) {
      this.activeEffect.stop();
      this.activeEffect = null;
    }

    const factory = EFFECT_FACTORIES[info.id];
    const effect = factory();
    this.activeEffect = effect;
    effect.start(this.container, {
      intensity: info.intensity,
      theme: this.theme,
      effectiveDate: info.today,
      isPeak: info.isPeak,
      isFirstOrLastDay: info.isFirstOrLastPeakDay,
      soundEnabled: this.soundEnabled,
    });
  }

  public evaluateAndSync(crossFadeOnSwitch: boolean) {
    const today = this.getEffectiveDate();
    const nextInfo = getActiveFestival(this.table, today, this.leadDays, this.overrideFestival);
    const prevInfo = this.activeInfo;
    this.activeInfo = nextInfo;

    const changedFestival = prevInfo?.id !== nextInfo?.id;
    const changedIntensity = prevInfo?.intensity !== nextInfo?.intensity;
    const allowedInCurrentTheme = Boolean(nextInfo && nextInfo.allowedModes.includes(this.theme));

    if (!nextInfo || !allowedInCurrentTheme) {
      if (crossFadeOnSwitch && this.activeEffect) {
        void this.crossFadeStop();
      } else {
        this.stopActiveImmediately();
      }
      this.notify();
      return;
    }

    if (this.container) {
      if (changedFestival || !this.activeEffect) {
        if (crossFadeOnSwitch && this.activeEffect) {
          const captured = nextInfo;
          const expectedToken = this.switchToken + 1;
          void this.crossFadeStop().then(() => {
            if (
              this.switchToken === expectedToken &&
              this.activeInfo?.id === captured.id &&
              this.activeInfo.allowedModes.includes(this.theme)
            ) {
              this.startEffect(this.activeInfo);
            }
          });
        } else {
          this.startEffect(nextInfo);
        }
      } else {
        // Same multi-mode effect stays active: adapt theme & intensity live
        this.activeEffect.setTheme?.(this.theme);
        if (changedIntensity) {
          this.activeEffect.setIntensity(nextInfo.intensity);
        }
      }
    }

    this.notify();
  }

  public unmount() {
    document.removeEventListener('visibilitychange', this.onVisibilityChange);
    if (this.midnightTimer !== null) clearTimeout(this.midnightTimer);
    if (this.pollInterval !== null) clearInterval(this.pollInterval);
    this.stopActiveImmediately();
    this.container = null;
  }
}
