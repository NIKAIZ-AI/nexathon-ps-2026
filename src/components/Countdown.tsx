import { useEffect, useState } from 'react';
import { siteConfig } from '../config/siteConfig';
import { getCountdownState, type CountdownState } from '../utils/portalLogic';

function padTwo(value: number): string {
  return String(value).padStart(2, '0');
}

export function Countdown({ compact = false }: { compact?: boolean }) {
  const [state, setState] = useState<CountdownState>(() =>
    getCountdownState(Date.now()),
  );

  useEffect(() => {
    const id = window.setInterval(() => {
      setState(getCountdownState(Date.now()));
    }, 1000);
    return () => window.clearInterval(id);
  }, []);

  if (state.phase !== 'before') {
    return (
      <div
        className="inline-flex flex-wrap items-center gap-3 rounded-xl border border-white/15 bg-[#0D0B14]/95 px-4 py-3"
        role="status"
        aria-live="polite"
      >
        <span className="font-mono-tech text-xs uppercase tracking-wider text-[#8B5CF6]">
          IST Status
        </span>
        <span className="text-sm font-semibold text-[#FFFFFF]">
          {state.label}
        </span>
        <span className="text-xs text-[#A1A1AA]">
          {siteConfig.finaleDateLabel} · {siteConfig.finaleTimeLabel}
        </span>
      </div>
    );
  }

  const units = [
    { label: 'Days', value: padTwo(state.days) },
    { label: 'Hrs', value: padTwo(state.hours) },
    { label: 'Min', value: padTwo(state.minutes) },
    { label: 'Sec', value: padTwo(state.seconds) },
  ];

  return (
    <div
      className={`rounded-2xl border border-white/10 bg-[#0D0B14]/95 ${
        compact ? 'p-3.5 sm:inline-block' : 'p-4 sm:p-5'
      }`}
      aria-label="Countdown to Grand Finale on 24 December 2026 at 8:30 AM IST"
    >
      <div className="mb-2.5 flex items-center justify-between gap-4 text-xs text-[#A1A1AA]">
        <span className="font-medium">{state.label}</span>
        <span className="font-mono-tech font-medium text-[#B794F6]">
          UTC+05:30
        </span>
      </div>
      <div className="grid grid-cols-4 gap-2 sm:flex sm:items-center sm:gap-3">
        {units.map((unit) => (
          <div
            key={unit.label}
            className="flex flex-col items-center rounded-xl border border-white/10 bg-[#050507] px-3 py-2"
          >
            <span className="font-mono-tech text-xl font-bold text-[#FFFFFF] sm:text-2xl">
              {unit.value}
            </span>
            <span className="text-[11px] font-medium text-[#A1A1AA]">
              {unit.label}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}
