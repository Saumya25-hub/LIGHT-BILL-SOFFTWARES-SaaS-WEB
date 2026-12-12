export type FestivalId =
  | 'newyear'
  | 'uttarayan'
  | 'republic'
  | 'mahashivratri'
  | 'holi'
  | 'independence'
  | 'rakhi'
  | 'janmashtami'
  | 'ganesh'
  | 'navratri'
  | 'dussehra'
  | 'diwali'
  | 'gurpurab'
  | 'christmas';

export type HeroTheme = 'night' | 'day';

export interface FestivalWindowEntry {
  start: string;
  end: string;
  peak: string[];
  priority?: number;
}

export interface FixedFestivalRule {
  priority?: number;
  rule: 'fixed';
  start: string;
  end: string;
  peak: string[];
}

export interface FestivalsTable {
  uttarayan?: FixedFestivalRule;
  christmas?: FixedFestivalRule;
  years: Record<string, Partial<Record<Exclude<FestivalId, 'uttarayan' | 'christmas'>, FestivalWindowEntry>>>;
  [fixedId: string]: unknown;
}

export interface ActiveFestivalInfo {
  id: FestivalId;
  displayName: string;
  icon: string;
  allowedModes: ReadonlyArray<HeroTheme>;
  today: string;
  effectiveStart: string;
  end: string;
  firstPeak: string;
  peakDates: string[];
  daysUntilPeak: number;
  isPeak: boolean;
  isFirstOrLastPeakDay: boolean;
  intensity: number;
}

export interface FestivalEffectOptions {
  intensity: number;
  theme: HeroTheme;
  effectiveDate: string;
  isPeak?: boolean;
  isFirstOrLastDay?: boolean;
  soundEnabled?: boolean;
}

export interface FestivalEffect {
  id: FestivalId;
  start: (container: HTMLElement, opts: FestivalEffectOptions) => void;
  setIntensity: (v: number) => void;
  stop: () => void;
  finale?: () => void;
  setTheme?: (theme: HeroTheme) => void;
  setSound?: (on: boolean) => void;
}
