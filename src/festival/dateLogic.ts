import type {
  ActiveFestivalInfo,
  FestivalId,
  FestivalsTable,
  FestivalWindowEntry,
  FixedFestivalRule,
  HeroTheme,
} from './types';

export const FESTIVAL_MODES: Record<FestivalId, ReadonlyArray<HeroTheme>> = {
  newyear: ['day', 'night'],
  uttarayan: ['day'],
  republic: ['day', 'night'],
  mahashivratri: ['day', 'night'],
  holi: ['day'],
  independence: ['day', 'night'],
  rakhi: ['day', 'night'],
  janmashtami: ['day', 'night'],
  ganesh: ['day', 'night'],
  navratri: ['night'],
  dussehra: ['day', 'night'],
  diwali: ['night'],
  gurpurab: ['day', 'night'],
  christmas: ['day', 'night'],
};

export const FESTIVAL_MODE_HINTS: Partial<Record<FestivalId, string>> = {
  diwali: 'Switch to Night mode to see the crackers',
  uttarayan: 'Switch to Day mode to see the kites',
  holi: 'Switch to Day mode to see the colours',
  navratri: 'Switch to Night mode to see the dandiya',
};

export const FESTIVAL_META: Record<
  FestivalId,
  { displayName: string; icon: string; peakGreeting: string }
> = {
  newyear: {
    displayName: 'New Year',
    icon: '🎆',
    peakGreeting: 'Happy New Year from SBV1!',
  },
  republic: {
    displayName: 'Republic Day',
    icon: '🇮🇳',
    peakGreeting: 'Happy Republic Day!',
  },
  mahashivratri: {
    displayName: 'Maha Shivaratri',
    icon: '🔱',
    peakGreeting: 'Har Har Mahadev — Happy Maha Shivaratri!',
  },
  independence: {
    displayName: 'Independence Day',
    icon: '🇮🇳',
    peakGreeting: 'Happy Independence Day!',
  },
  rakhi: {
    displayName: 'Raksha Bandhan',
    icon: '🧵',
    peakGreeting: 'Happy Raksha Bandhan!',
  },
  dussehra: {
    displayName: 'Dussehra',
    icon: '🏹',
    peakGreeting: 'Happy Vijayadashami / Dussehra!',
  },
  gurpurab: {
    displayName: 'Guru Nanak Jayanti',
    icon: '✨',
    peakGreeting: 'Happy Gurpurab from SBV1!',
  },
  diwali: {
    displayName: 'Diwali',
    icon: '🪔',
    peakGreeting: 'Happy Diwali from SBV1',
  },
  uttarayan: {
    displayName: 'Uttarayan',
    icon: '🪁',
    peakGreeting: 'Happy Uttarayan - Kai Po Che!',
  },
  holi: {
    displayName: 'Holi',
    icon: '🎨',
    peakGreeting: 'Happy Holi!',
  },
  janmashtami: {
    displayName: 'Janmashtami',
    icon: '🏺',
    peakGreeting: 'Happy Janmashtami!',
  },
  ganesh: {
    displayName: 'Ganesh Chaturthi',
    icon: '🙏',
    peakGreeting: 'Ganpati Bappa Morya!',
  },
  navratri: {
    displayName: 'Navratri',
    icon: '🥢',
    peakGreeting: 'Happy Navratri!',
  },
  christmas: {
    displayName: 'Christmas',
    icon: '🎄',
    peakGreeting: 'Merry Christmas from SBV1!',
  },
};

export interface NavratriDayColour {
  name: string;
  hex: string;
  rgbBase: string;
}

// Traditional Navratri colour of the day keyed by IST weekday (0=Sun .. 6=Sat)
const NAVRATRI_WEEKDAY_COLOURS: Record<number, NavratriDayColour> = {
  0: { name: 'Orange', hex: '#F97316', rgbBase: 'rgba(249, 115, 22,' },
  1: { name: 'White', hex: '#F8FAFC', rgbBase: 'rgba(248, 250, 252,' },
  2: { name: 'Red', hex: '#EF4444', rgbBase: 'rgba(239, 68, 68,' },
  3: { name: 'Royal Blue', hex: '#2563EB', rgbBase: 'rgba(37, 99, 235,' },
  4: { name: 'Yellow', hex: '#FACC15', rgbBase: 'rgba(250, 204, 21,' },
  5: { name: 'Green', hex: '#22C55E', rgbBase: 'rgba(34, 197, 94,' },
  6: { name: 'Grey / Silver', hex: '#CBD5E1', rgbBase: 'rgba(203, 213, 225,' },
};

export function getNavratriColourOfDay(istIsoDate: string): NavratriDayColour {
  const day = new Date(`${istIsoDate}T00:00:00Z`).getUTCDay();
  return NAVRATRI_WEEKDAY_COLOURS[day] ?? NAVRATRI_WEEKDAY_COLOURS[5];
}

export const VALID_FESTIVAL_IDS: FestivalId[] = [
  'newyear',
  'uttarayan',
  'republic',
  'mahashivratri',
  'holi',
  'independence',
  'rakhi',
  'janmashtami',
  'ganesh',
  'navratri',
  'dussehra',
  'diwali',
  'gurpurab',
  'christmas',
];

const warnedMissingYears = new Set<string>();

/** Returns today's YYYY-MM-DD strictly in Asia/Kolkata (IST). */
export function getTodayIST(now: Date = new Date()): string {
  return new Intl.DateTimeFormat('en-CA', { timeZone: 'Asia/Kolkata' }).format(now);
}

/** Milliseconds until next 00:00:02 IST so midnight rolls over reliably. */
export function getMsUntilNextMidnightIST(now: Date = new Date()): number {
  const parts = new Intl.DateTimeFormat('en-GB', {
    timeZone: 'Asia/Kolkata',
    hour12: false,
    hour: '2-digit',
    minute: '2-digit',
    second: '2-digit',
  }).formatToParts(now);

  const getPart = (t: string) => Number(parts.find((p) => p.type === t)?.value ?? '0');
  const h = getPart('hour') % 24;
  const m = getPart('minute');
  const s = getPart('second');
  const elapsedSec = h * 3600 + m * 60 + s;
  const remainingSec = Math.max(2, 86400 - elapsedSec + 2);
  return remainingSec * 1000;
}

function parseISODateUTC(iso: string): number {
  const [y, m, d] = iso.split('-').map(Number);
  return Date.UTC(y, m - 1, d);
}

function formatUTCDateISO(ms: number): string {
  const dt = new Date(ms);
  const y = dt.getUTCFullYear();
  const m = String(dt.getUTCMonth() + 1).padStart(2, '0');
  const d = String(dt.getUTCDate()).padStart(2, '0');
  return `${y}-${m}-${d}`;
}

export function subtractDaysISO(iso: string, days: number): string {
  return formatUTCDateISO(parseISODateUTC(iso) - days * 86400000);
}

export function diffDaysISO(targetIso: string, baseIso: string): number {
  return Math.round((parseISODateUTC(targetIso) - parseISODateUTC(baseIso)) / 86400000);
}

export function computeIntensityRamp(daysUntilFirstPeak: number, isPeak: boolean): number {
  if (isPeak) return 1.0;
  if (daysUntilFirstPeak < 0) return 0.7;
  if (daysUntilFirstPeak >= 4) return 0.25;
  if (daysUntilFirstPeak >= 2) return 0.45;
  if (daysUntilFirstPeak === 1) return 0.65;
  return 1.0;
}

interface CandidateWindow {
  id: FestivalId;
  priority: number;
  effectiveStart: string;
  end: string;
  peakDates: string[];
  firstPeak: string;
}

export function getActiveFestival(
  table: FestivalsTable,
  today: string,
  leadDays = 5,
  forcedFestival?: FestivalId | 'off' | null
): ActiveFestivalInfo | null {
  if (forcedFestival === 'off') {
    return null;
  }

  if (forcedFestival && VALID_FESTIVAL_IDS.includes(forcedFestival)) {
    const meta = FESTIVAL_META[forcedFestival];
    return {
      id: forcedFestival,
      displayName: meta.displayName,
      icon: meta.icon,
      allowedModes: FESTIVAL_MODES[forcedFestival],
      today,
      effectiveStart: today,
      end: today,
      firstPeak: today,
      peakDates: [today],
      daysUntilPeak: 0,
      isPeak: true,
      isFirstOrLastPeakDay: true,
      intensity: 1.0,
    };
  }

  const yearStr = today.slice(0, 4);
  const candidates: CandidateWindow[] = [];

  // 1. Generalised fixed yearly rules (e.g. Uttarayan, Christmas) apply automatically for every year
  for (const key of Object.keys(table)) {
    if (key === 'years' || !VALID_FESTIVAL_IDS.includes(key as FestivalId)) continue;
    const ruleObj = table[key] as Partial<FixedFestivalRule> | undefined;
    if (!ruleObj || ruleObj.rule !== 'fixed' || !ruleObj.peak?.length || !ruleObj.start || !ruleObj.end) {
      continue;
    }
    const ruleStart = ruleObj.start;
    const ruleEnd = ruleObj.end;
    let fStart = `${yearStr}-${ruleStart}`;
    let fEnd = `${yearStr}-${ruleEnd}`;
    let fPeak = ruleObj.peak.map((mmdd) => `${yearStr}-${mmdd}`);
    // Handle year-boundary wrap (e.g. New Year 12-31 .. 01-02)
    if (ruleStart > ruleEnd) {
      const yr = Number(yearStr);
      const todayMmDd = today.slice(5);
      if (todayMmDd <= ruleEnd) {
        fStart = `${yr - 1}-${ruleStart}`;
      } else {
        fEnd = `${yr + 1}-${ruleEnd}`;
        fPeak = ruleObj.peak.map((mmdd) => (mmdd <= ruleEnd ? `${yr + 1}-${mmdd}` : `${yearStr}-${mmdd}`));
      }
    }
    const firstPeak = fPeak[0];
    const leadStart = subtractDaysISO(firstPeak, leadDays);
    const effectiveStart = fStart < leadStart ? fStart : leadStart;
    candidates.push({
      id: key as FestivalId,
      priority: ruleObj.priority ?? 1,
      effectiveStart,
      end: fEnd,
      peakDates: fPeak,
      firstPeak,
    });
  }

  // 2. Year-specific festival entries
  const yearEntries = table.years?.[yearStr];
  if (!yearEntries) {
    if (!warnedMissingYears.has(yearStr)) {
      warnedMissingYears.add(yearStr);
      console.warn(
        `[FestivalManager] Year "${yearStr}" missing from festivals.json; applying fixed yearly rules only.`
      );
    }
  } else {
    const keys = Object.keys(yearEntries) as Array<Exclude<FestivalId, 'uttarayan' | 'christmas'>>;
    for (const id of keys) {
      const entry: FestivalWindowEntry | undefined = yearEntries[id];
      if (!entry || !entry.peak?.length) continue;
      const firstPeak = entry.peak[0];
      const leadStart = subtractDaysISO(firstPeak, leadDays);
      const effectiveStart = entry.start && entry.start < leadStart ? entry.start : leadStart;
      candidates.push({
        id,
        priority: entry.priority ?? 0,
        effectiveStart,
        end: entry.end,
        peakDates: entry.peak,
        firstPeak,
      });
    }
  }

  const matching = candidates.filter((c) => today >= c.effectiveStart && today <= c.end);
  if (matching.length === 0) return null;

  matching.sort((a, b) => {
    if (b.priority !== a.priority) return b.priority - a.priority;
    return a.effectiveStart.localeCompare(b.effectiveStart);
  });

  const winner = matching[0];
  const meta = FESTIVAL_META[winner.id];
  const daysUntilPeak = diffDaysISO(winner.firstPeak, today);
  const isPeak = winner.peakDates.includes(today);
  const intensity = Math.max(0.25, computeIntensityRamp(daysUntilPeak, isPeak));
  const isFirstOrLastPeakDay =
    today === winner.peakDates[0] ||
    today === winner.peakDates[winner.peakDates.length - 1] ||
    today === winner.end;

  return {
    id: winner.id,
    displayName: meta.displayName,
    icon: meta.icon,
    allowedModes: FESTIVAL_MODES[winner.id],
    today,
    effectiveStart: winner.effectiveStart,
    end: winner.end,
    firstPeak: winner.firstPeak,
    peakDates: winner.peakDates,
    daysUntilPeak,
    isPeak,
    isFirstOrLastPeakDay,
    intensity,
  };
}

export function getGreetingText(info: ActiveFestivalInfo, theme: HeroTheme = 'night'): string {
  const meta = FESTIVAL_META[info.id];
  let base: string;

  if (info.id === 'navratri') {
    const dayColour = getNavratriColourOfDay(info.today);
    if (info.isPeak || info.daysUntilPeak <= 0) {
      base = `Navratri - colour of the day: ${dayColour.name}`;
    } else {
      const unit = info.daysUntilPeak === 1 ? 'day' : 'days';
      base = `Navratri is coming in ${info.daysUntilPeak} ${unit} · Colour of the day: ${dayColour.name}`;
    }
  } else if (info.isPeak || info.daysUntilPeak <= 0) {
    base = meta.peakGreeting;
  } else {
    const unit = info.daysUntilPeak === 1 ? 'day' : 'days';
    base = `${meta.displayName} is coming in ${info.daysUntilPeak} ${unit}`;
  }

  if (!info.allowedModes.includes(theme)) {
    const hint = FESTIVAL_MODE_HINTS[info.id];
    if (hint) {
      return `${base} — ${hint}`;
    }
  }

  return base;
}
