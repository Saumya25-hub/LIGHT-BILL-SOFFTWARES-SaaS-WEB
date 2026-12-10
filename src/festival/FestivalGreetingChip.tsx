import React, { useEffect, useState } from 'react';
import { Sparkles, X } from 'lucide-react';
import { getGreetingText } from './dateLogic';
import type { ActiveFestivalInfo, HeroTheme } from './types';

interface FestivalGreetingChipProps {
  activeFestival: ActiveFestivalInfo | null;
  theme: HeroTheme;
}

export const FestivalGreetingChip: React.FC<FestivalGreetingChipProps> = ({
  activeFestival,
  theme,
}) => {
  const isBlockedByMode = Boolean(activeFestival && !activeFestival.allowedModes.includes(theme));
  const sessionKey = activeFestival
    ? `sb_festive_greet_${activeFestival.id}_${activeFestival.today}_${isBlockedByMode ? `hint_${theme}` : 'on'}`
    : null;
  const [activeKey, setActiveKey] = useState<string | null>(null);
  const [hiddenKey, setHiddenKey] = useState<string | null>(null);

  useEffect(() => {
    if (!sessionKey) return;

    try {
      if (sessionStorage.getItem(sessionKey) === '1') return;
    } catch {
      // Ignore storage errors
    }

    const showTimer = window.setTimeout(() => {
      try {
        sessionStorage.setItem(sessionKey, '1');
      } catch {
        // Ignore storage errors
      }
      setActiveKey(sessionKey);
    }, 0);

    const hideTimer = window.setTimeout(() => {
      setHiddenKey(sessionKey);
    }, 6500);

    return () => {
      clearTimeout(showTimer);
      clearTimeout(hideTimer);
    };
  }, [sessionKey]);

  if (!activeFestival || !sessionKey || activeKey !== sessionKey || hiddenKey === sessionKey) {
    return null;
  }

  const message = getGreetingText(activeFestival, theme);

  return (
    <div
      data-no-fw="true"
      className="absolute bottom-4 left-4 sm:bottom-6 sm:left-6 z-40 max-w-xs sm:max-w-md rounded-2xl tk-popover border border-[var(--accent-border)] px-4 py-2.5 shadow-[0_12px_35px_rgba(0,0,0,0.35),0_0_20px_rgba(245,158,11,0.18)] flex items-center gap-2.5 tk-text select-none animate-in fade-in slide-in-from-bottom-2 duration-300"
    >
      <span aria-hidden="true" className="text-base shrink-0">
        {activeFestival.icon}
      </span>
      <div className="flex items-center gap-1.5 text-xs font-grotesk font-bold tracking-wide leading-snug">
        <Sparkles className="w-3.5 h-3.5 tk-amber shrink-0" />
        <span>{message}</span>
      </div>
      <button
        type="button"
        onClick={() => setHiddenKey(sessionKey)}
        aria-label="Dismiss festival greeting"
        className="ml-1 p-1 rounded-full tk-muted hover:text-[var(--text-primary)] hover:bg-[var(--bg-pill)] transition-colors cursor-pointer shrink-0"
      >
        <X className="w-3.5 h-3.5" />
      </button>
    </div>
  );
};
