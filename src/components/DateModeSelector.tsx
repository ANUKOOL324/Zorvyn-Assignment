import { Calendar } from 'lucide-react';
import { CustomMode } from '../utils/helpers';

interface DateModeSelectorProps {
  mode: CustomMode;
  onModeChange: (mode: CustomMode) => void;
  startDate: string;
  onStartDateChange: (date: string) => void;
  endDate: string;
  onEndDateChange: (date: string) => void;
  premium?: boolean;
}

export default function DateModeSelector({
  mode,
  onModeChange,
  startDate,
  onStartDateChange,
  endDate,
  onEndDateChange,
  premium = false,
}: DateModeSelectorProps) {
  const activeModeClass = premium
    ? 'bg-rose-50 text-brand shadow-sm ring-1 ring-brand/15 dark:bg-brand/10 dark:text-brand dark:ring-brand/20'
    : 'bg-root-surface text-emerald-500 shadow-md ring-1 ring-emerald-500/20 scale-100';
  const idleModeClass = premium
    ? 'text-slate-500 hover:text-slate-950 hover:bg-slate-50 active:scale-95 dark:text-zinc-400 dark:hover:bg-zinc-900 dark:hover:text-white'
    : 'text-zinc-500 hover:text-content hover:bg-root-surface/40 active:scale-95';
  const inputClass = premium
    ? 'h-[38px] w-full min-w-0 px-2 min-[380px]:px-3 bg-white hover:bg-slate-50 border border-slate-200 rounded-xl text-[11px] min-[380px]:text-[13px] font-bold text-slate-800 focus:outline-none focus:border-brand focus:ring-2 focus:ring-brand/15 transition-all shadow-sm cursor-text accent-brand dark:bg-zinc-950 dark:hover:bg-zinc-900 dark:border-white/10 dark:text-white dark:[color-scheme:dark] sm:w-[135px]'
    : 'h-[38px] w-full min-w-0 pl-8 pr-1.5 min-[380px]:pl-9 min-[380px]:pr-2 sm:w-[135px] bg-root-input hover:bg-root-card border border-root-border rounded-xl text-[11px] min-[380px]:text-[13px] font-bold text-content focus:outline-none focus:border-emerald-500 focus:ring-2 focus:ring-emerald-500/20 transition-all shadow-sm cursor-text accent-emerald-500 [&::-webkit-calendar-picker-indicator]:opacity-0 [&::-webkit-calendar-picker-indicator]:absolute [&::-webkit-calendar-picker-indicator]:w-full [&::-webkit-calendar-picker-indicator]:h-full dark:[color-scheme:dark]';

  return (
    <div className="flex w-full min-w-0 flex-wrap items-center gap-3">
      <div className={`grid w-full min-w-0 grid-cols-2 rounded-xl border p-1 shadow-inner sm:flex sm:w-auto ${premium ? 'border-slate-200 bg-white dark:border-white/10 dark:bg-zinc-950' : 'border-root-border bg-root-input'}`}>
        <button
          onClick={() => onModeChange('single-day')}
          className={`min-w-0 truncate rounded-lg px-2 py-2 text-xs font-semibold leading-tight transition-all duration-200 sm:flex-none sm:px-4 sm:py-1.5 sm:text-sm ${
            mode === 'single-day' ? activeModeClass : idleModeClass
          }`}
        >
          <span className="sm:hidden">Single</span>
          <span className="hidden sm:inline">Single day</span>
        </button>
        <button
          onClick={() => onModeChange('date-range')}
          className={`min-w-0 truncate rounded-lg px-2 py-2 text-xs font-semibold leading-tight transition-all duration-200 sm:flex-none sm:px-4 sm:py-1.5 sm:text-sm ${
            mode === 'date-range' ? activeModeClass : idleModeClass
          }`}
        >
          <span className="sm:hidden">Range</span>
          <span className="hidden sm:inline">Date range</span>
        </button>
      </div>

      <div
        className={`grid w-full min-w-0 items-center gap-2 ${
          mode === 'date-range'
            ? 'grid-cols-[minmax(0,1fr)_0.5rem_minmax(0,1fr)] gap-1 min-[380px]:gap-2'
            : 'grid-cols-1 sm:w-auto'
        } sm:flex sm:items-center`}
      >
        <div className="relative w-full min-w-0 cursor-pointer sm:w-auto">
          {!premium && <Calendar className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-emerald-500" />}
          <input
            type="date"
            className={inputClass}
            value={startDate}
            onChange={(e) => onStartDateChange(e.target.value)}
          />
        </div>
        {mode === 'date-range' && (
          <>
            <span className={`flex h-[38px] w-2 shrink-0 items-center justify-center justify-self-center px-0 text-sm font-bold leading-none ${premium ? 'text-slate-300 dark:text-zinc-700' : 'text-zinc-600 dark:text-zinc-500'}`}>-</span>
            <div className="relative w-full min-w-0 cursor-pointer animate-in fade-in slide-in-from-left-2 duration-200 sm:w-auto">
              {!premium && <Calendar className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-emerald-500" />}
              <input
                type="date"
                className={inputClass}
                value={endDate}
                onChange={(e) => onEndDateChange(e.target.value)}
              />
            </div>
          </>
        )}
      </div>
    </div>
  );
}
