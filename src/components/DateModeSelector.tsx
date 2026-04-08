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
    ? 'bg-brand/10 text-brand shadow-sm ring-1 ring-brand/20'
    : 'bg-root-surface text-emerald-500 shadow-md ring-1 ring-emerald-500/20 scale-100';
  const idleModeClass = premium
    ? 'text-zinc-500 hover:bg-root-input hover:text-content active:scale-95'
    : 'text-zinc-500 hover:text-content hover:bg-root-surface/40 active:scale-95';
  const inputClass = premium
    ? 'h-[38px] w-full min-w-0 px-3 bg-root-input hover:bg-root-card border border-root-border rounded-xl text-[13px] font-bold text-content focus:outline-none focus:border-brand focus:ring-2 focus:ring-brand/15 transition-all shadow-sm cursor-text accent-brand sm:w-[135px] dark:[color-scheme:dark]'
    : 'h-[38px] w-[135px] min-w-0 px-3 bg-root-input hover:bg-root-card border border-root-border rounded-xl text-[13px] font-bold text-content focus:outline-none focus:border-emerald-500 focus:ring-2 focus:ring-emerald-500/20 transition-all shadow-sm cursor-text accent-emerald-500 dark:[color-scheme:dark]';

  return (
    <div className="flex w-full min-w-0 flex-col items-stretch gap-3 overflow-hidden sm:flex-row sm:flex-wrap sm:items-center">
      <div className={`grid w-full min-w-0 grid-cols-2 rounded-xl border p-1 shadow-inner sm:flex sm:w-auto ${premium ? 'border-root-border bg-root-input' : 'border-root-border bg-root-input'}`}>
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
        className={`grid min-w-0 items-center gap-2 ${
          mode === 'date-range'
            ? 'grid-cols-1 sm:grid-cols-[minmax(0,135px)_auto_minmax(0,135px)]'
            : 'grid-cols-1 sm:w-auto'
        }`}
      >
        <div className="relative min-w-0 flex-1 cursor-text">
          <input
            type="date"
            className={inputClass}
            value={startDate}
            onChange={(e) => onStartDateChange(e.target.value)}
          />
        </div>
        {mode === 'date-range' && (
          <>
            <span className="hidden h-[38px] shrink-0 items-center justify-center px-0.5 text-sm font-bold text-zinc-500 sm:flex">-</span>
            <div className="relative min-w-0 flex-1 cursor-text animate-in fade-in slide-in-from-left-2 duration-200">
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
