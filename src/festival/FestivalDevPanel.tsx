import React, { useEffect, useState } from 'react';
import { Calendar, Sparkles, X, RotateCcw, Sun, Moon } from 'lucide-react';
import { FESTIVAL_META, VALID_FESTIVAL_IDS } from './dateLogic';
import type { HeroTheme } from './types';
import type { FestivalOverrideValue, FestivalSnapshot } from './FestivalManager';

interface FestivalDevPanelProps {
  snapshot: FestivalSnapshot;
  heroTheme: HeroTheme;
  onChangeTheme: (theme: HeroTheme) => void;
  onChangeOverrides: (festival: FestivalOverrideValue, dateStr: string | null) => void;
}

export const FestivalDevPanel: React.FC<FestivalDevPanelProps> = ({
  snapshot,
  heroTheme,
  onChangeTheme,
  onChangeOverrides,
}) => {
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if ((e.ctrlKey || e.metaKey) && e.shiftKey && e.key.toLowerCase() === 'f') {
        e.preventDefault();
        setOpen((prev) => !prev);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  if (!open) return null;

  return (
    <div
      data-no-fw="true"
      className="fixed top-20 right-4 z-[9999] w-80 rounded-2xl bg-[#0B0D13]/95 backdrop-blur-2xl border border-amber-400/50 p-4 shadow-[0_20px_60px_rgba(0,0,0,0.9)] text-white font-sans space-y-3"
    >
      <div className="flex items-center justify-between border-b border-white/10 pb-2.5">
        <div className="flex items-center gap-2 text-xs font-mono font-bold text-amber-300 uppercase tracking-wider">
          <Sparkles className="w-3.5 h-3.5 text-amber-400" />
          <span>Festival Dev Panel</span>
        </div>
        <button
          type="button"
          onClick={() => setOpen(false)}
          aria-label="Close Festival Dev Panel"
          className="p-1 rounded-lg text-slate-400 hover:text-white hover:bg-white/10 cursor-pointer"
        >
          <X className="w-4 h-4" />
        </button>
      </div>

      <div className="space-y-1.5">
        <label className="block text-[11px] font-mono text-slate-400 uppercase">
          Day / Night Theme
        </label>
        <div className="grid grid-cols-2 gap-1.5">
          <button
            type="button"
            onClick={() => onChangeTheme('day')}
            className={`py-2 px-3 rounded-xl border text-xs font-grotesk font-bold flex items-center justify-center gap-1.5 cursor-pointer transition-colors ${
              heroTheme === 'day'
                ? 'bg-amber-400/20 border-amber-400 text-amber-200'
                : 'bg-black/60 border-white/15 text-slate-400 hover:text-white'
            }`}
          >
            <Sun className="w-3.5 h-3.5" />
            <span>Day</span>
          </button>
          <button
            type="button"
            onClick={() => onChangeTheme('night')}
            className={`py-2 px-3 rounded-xl border text-xs font-grotesk font-bold flex items-center justify-center gap-1.5 cursor-pointer transition-colors ${
              heroTheme === 'night'
                ? 'bg-indigo-500/25 border-indigo-400 text-indigo-200'
                : 'bg-black/60 border-white/15 text-slate-400 hover:text-white'
            }`}
          >
            <Moon className="w-3.5 h-3.5" />
            <span>Night</span>
          </button>
        </div>
      </div>

      <div className="space-y-1.5">
        <label className="block text-[11px] font-mono text-slate-400 uppercase">
          Festival Override
        </label>
        <select
          value={snapshot.overrideFestival ?? 'auto'}
          onChange={(e) => {
            const val = e.target.value;
            onChangeOverrides(
              val === 'auto' ? null : (val as FestivalOverrideValue),
              snapshot.overrideDate
            );
          }}
          className="w-full rounded-xl bg-black/70 border border-white/15 px-3 py-2 text-xs text-white focus:border-amber-400 outline-none"
        >
          <option value="auto">Auto (Real / Simulated Date)</option>
          <option value="off">Off (Disable All Effects)</option>
          {VALID_FESTIVAL_IDS.map((id) => (
            <option key={id} value={id}>
              {FESTIVAL_META[id].icon} {FESTIVAL_META[id].displayName} (100%)
            </option>
          ))}
        </select>
      </div>

      <div className="space-y-1.5">
        <label className="flex items-center gap-1.5 text-[11px] font-mono text-slate-400 uppercase">
          <Calendar className="w-3 h-3 text-amber-400" />
          <span>Simulate Date (IST)</span>
        </label>
        <input
          type="date"
          value={snapshot.overrideDate ?? snapshot.effectiveDate}
          onChange={(e) => {
            const nextDate = e.target.value || null;
            onChangeOverrides(snapshot.overrideFestival, nextDate);
          }}
          className="w-full rounded-xl bg-black/70 border border-white/15 px-3 py-2 text-xs text-white focus:border-amber-400 outline-none"
        />
      </div>

      <div className="rounded-xl bg-white/[0.04] border border-white/10 p-2.5 text-[11px] font-mono space-y-1">
        <div className="flex justify-between">
          <span className="text-slate-400">IST Date:</span>
          <span className="text-white">{snapshot.effectiveDate}</span>
        </div>
        <div className="flex justify-between">
          <span className="text-slate-400">Active:</span>
          <span className="text-amber-300 font-bold">
            {snapshot.active
              ? `${snapshot.active.displayName} (${Math.round(snapshot.active.intensity * 100)}%)`
              : snapshot.overrideFestival === 'off'
              ? 'Disabled (off)'
              : 'None'}
          </span>
        </div>
        <div className="flex justify-between">
          <span className="text-slate-400">Render Mode:</span>
          <span className={snapshot.effectActive ? 'text-emerald-300' : 'text-slate-400'}>
            {snapshot.active
              ? snapshot.effectActive
                ? `Active (${heroTheme})`
                : `Paused (${snapshot.active.allowedModes.join('/')} only)`
              : 'Idle'}
          </span>
        </div>
        {snapshot.active && (
          <div className="flex justify-between">
            <span className="text-slate-400">Window:</span>
            <span className="text-slate-300">
              {snapshot.active.effectiveStart} → {snapshot.active.end}
            </span>
          </div>
        )}
      </div>

      <button
        type="button"
        onClick={() => onChangeOverrides(null, null)}
        className="w-full py-2 rounded-xl bg-white/10 hover:bg-white/15 border border-white/15 text-xs font-grotesk font-bold text-slate-200 flex items-center justify-center gap-1.5 cursor-pointer transition-colors"
      >
        <RotateCcw className="w-3.5 h-3.5" />
        <span>Reset to Auto IST</span>
      </button>
    </div>
  );
};
