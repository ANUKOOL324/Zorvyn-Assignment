import { useState, useRef, useEffect } from 'react';
import { Calendar, ChevronDown } from 'lucide-react';
import { useApp } from '../context/AppContext';
import { ALL_CATEGORIES } from '../data/mockData';
import DateModeSelector from './DateModeSelector';

const DATE_PRESETS = [
  { value: 'today', label: 'Today' },
  { value: 'last7', label: 'Last 7 Days' },
  { value: 'thisMonth', label: 'This Month' },
  { value: 'lastMonth', label: 'Last Month' },
  { value: 'all', label: 'All Time' }
] as const;

export default function TransactionFilters() {
  const { state, dispatch } = useApp();
  const { filters } = state;
  const [isPopoverOpen, setIsPopoverOpen] = useState(false);
  const popoverRef = useRef<HTMLDivElement>(null);

  const [isTypeOpen, setIsTypeOpen] = useState(false);
  const typeRef = useRef<HTMLDivElement>(null);

  const [isCategoryOpen, setIsCategoryOpen] = useState(false);
  const categoryRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (popoverRef.current && !popoverRef.current.contains(event.target as Node)) {
        setIsPopoverOpen(false);
      }
      if (typeRef.current && !typeRef.current.contains(event.target as Node)) {
        setIsTypeOpen(false);
      }
      if (categoryRef.current && !categoryRef.current.contains(event.target as Node)) {
        setIsCategoryOpen(false);
      }
    }
    function handleEscape(event: KeyboardEvent) {
      if (event.key === 'Escape') {
        setIsPopoverOpen(false);
        setIsTypeOpen(false);
        setIsCategoryOpen(false);
      }
    }
    document.addEventListener("mousedown", handleClickOutside);
    document.addEventListener("keydown", handleEscape);
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
      document.removeEventListener("keydown", handleEscape);
    };
  }, []);

  const handlePresetSelect = (preset: typeof filters.datePreset) => {
    dispatch({ type: 'SET_FILTER', payload: { datePreset: preset } });
    setIsPopoverOpen(false);
  };

  const isCustomActive = filters.datePreset === 'specific' || filters.datePreset === 'range';

  const handleCustomModeChange = (mode: 'single-day' | 'date-range') => {
    dispatch({ type: 'SET_FILTER', payload: { datePreset: mode === 'single-day' ? 'specific' : 'range' } });
  };

  return (
    <div className="surface-card relative z-[80] flex w-full min-w-0 flex-wrap items-center gap-3 overflow-visible rounded-2xl border border-root-border bg-root-card/50 p-4 shadow-sm sm:gap-4">


      <div className="relative z-[90] min-w-[170px] max-sm:w-full" ref={categoryRef}>
        <button
          onClick={() => {
            setIsCategoryOpen(!isCategoryOpen);
            setIsTypeOpen(false);
            setIsPopoverOpen(false);
          }}
          className={`w-full h-11 px-4 flex items-center justify-between gap-3 bg-root-card hover:bg-root-input border border-root-border rounded-xl transition-all shadow-sm ${isCategoryOpen ? 'border-brand ring-2 ring-brand/20 bg-root-input' : ''}`}
        >
          <span className="flex min-w-0 flex-col items-start leading-none">
            <span className="text-[10px] font-black uppercase tracking-[0.14em] text-zinc-500">Category</span>
            <span className="mt-1 max-w-[130px] truncate text-sm font-bold text-content">{filters.category === 'all' ? 'All Categories' : filters.category}</span>
          </span>
          <ChevronDown
            className="text-zinc-500 w-4 h-4 shrink-0 transition-transform duration-200"
            style={{ transform: isCategoryOpen ? 'rotate(180deg)' : 'rotate(0deg)' }}
          />
        </button>

        {isCategoryOpen && (
          <div className="dropdown-panel absolute left-0 top-[calc(100%+10px)] z-[999] w-full min-w-[240px] max-h-[340px] overflow-y-auto rounded-2xl border border-white/80 bg-white p-2 shadow-[0_24px_70px_rgba(15,23,42,0.18)] ring-1 ring-slate-900/5 animate-in fade-in zoom-in-95 slide-in-from-top-1 duration-200 max-sm:min-w-0 max-sm:w-full dark:border-white/10 dark:bg-zinc-950 dark:shadow-[0_24px_70px_rgba(0,0,0,0.65)] dark:ring-white/10">
            <div className="px-3 pb-2 pt-1 text-[10px] font-black uppercase tracking-[0.18em] text-slate-400 dark:text-zinc-500">Choose category</div>
            <button
              onClick={() => {
                dispatch({ type: 'SET_FILTER', payload: { category: 'all' } });
                setIsCategoryOpen(false);
              }}
              className={`w-full text-left px-3 py-2.5 rounded-xl text-sm font-semibold transition-all flex items-center justify-between mb-1 ${
                filters.category === 'all'
                  ? 'bg-rose-50 text-brand ring-1 ring-brand/15 dark:bg-brand/10 dark:text-brand dark:ring-brand/20'
                  : 'text-slate-700 hover:bg-slate-50 hover:text-slate-950 dark:text-zinc-300 dark:hover:bg-zinc-900 dark:hover:text-white'
              }`}
            >
              <span>All Categories</span>
            </button>
            {ALL_CATEGORIES.map((category) => (
              <button
                key={category}
                onClick={() => {
                  dispatch({ type: 'SET_FILTER', payload: { category } });
                  setIsCategoryOpen(false);
                }}
                className={`w-full text-left px-3 py-2.5 rounded-xl text-sm font-semibold transition-all flex items-center justify-between ${
                  filters.category === category
                    ? 'bg-rose-50 text-brand ring-1 ring-brand/15 dark:bg-brand/10 dark:text-brand dark:ring-brand/20'
                    : 'text-slate-700 hover:bg-slate-50 hover:text-slate-950 dark:text-zinc-300 dark:hover:bg-zinc-900 dark:hover:text-white'
                }`}
              >
                <span className="truncate">{category}</span>
              </button>
            ))}
          </div>
        )}
      </div>

      <div className="relative z-[90] min-w-[150px] max-sm:w-full" ref={typeRef}>
        <button
          onClick={() => {
            setIsTypeOpen(!isTypeOpen);
            setIsCategoryOpen(false);
            setIsPopoverOpen(false);
          }}
          className={`w-full h-11 px-4 flex items-center justify-between gap-3 bg-root-card hover:bg-root-input border border-root-border rounded-xl transition-all shadow-sm ${isTypeOpen ? 'border-brand ring-2 ring-brand/20 bg-root-input' : ''}`}
        >
          <span className="flex flex-col items-start leading-none">
            <span className="text-[10px] font-black uppercase tracking-[0.14em] text-zinc-500">Type</span>
            <span className="mt-1 text-sm font-bold text-content">
              {filters.type === 'income' ? 'Income' : filters.type === 'expense' ? 'Expense' : 'All Types'}
            </span>
          </span>
          <ChevronDown
            className="text-zinc-500 w-4 h-4 shrink-0 transition-transform duration-200"
            style={{ transform: isTypeOpen ? 'rotate(180deg)' : 'rotate(0deg)' }}
          />
        </button>

        {isTypeOpen && (
          <div className="dropdown-panel absolute left-0 top-[calc(100%+10px)] z-[999] w-full min-w-[190px] rounded-2xl border border-white/80 bg-white p-2 shadow-[0_24px_70px_rgba(15,23,42,0.18)] ring-1 ring-slate-900/5 animate-in fade-in zoom-in-95 slide-in-from-top-1 duration-200 max-sm:min-w-0 max-sm:w-full dark:border-white/10 dark:bg-zinc-950 dark:shadow-[0_24px_70px_rgba(0,0,0,0.65)] dark:ring-white/10">
            <div className="px-3 pb-2 pt-1 text-[10px] font-black uppercase tracking-[0.18em] text-slate-400 dark:text-zinc-500">Transaction type</div>
            {[
              { value: 'all', label: 'All Types', hint: 'Everything' },
              { value: 'income', label: 'Income', hint: 'Money in' },
              { value: 'expense', label: 'Expense', hint: 'Money out' }
            ].map((option) => (
              <button
                key={option.value}
                onClick={() => {
                  dispatch({ type: 'SET_FILTER', payload: { type: option.value } });
                  setIsTypeOpen(false);
                }}
                className={`w-full text-left px-3 py-2.5 rounded-xl text-sm font-semibold transition-all flex items-center justify-between ${
                  filters.type === option.value
                    ? 'bg-rose-50 text-brand ring-1 ring-brand/15 dark:bg-brand/10 dark:text-brand dark:ring-brand/20'
                    : 'text-slate-700 hover:bg-slate-50 hover:text-slate-950 dark:text-zinc-300 dark:hover:bg-zinc-900 dark:hover:text-white'
                }`}
              >
                <span className="flex flex-col leading-tight">
                  <span>{option.label}</span>
                  <span className="text-[11px] font-semibold text-slate-400 dark:text-zinc-500">{option.hint}</span>
                </span>
              </button>
            ))}
          </div>
        )}
      </div>

      <div className="relative z-[90] flex min-w-0 flex-1 items-center gap-3 overflow-visible max-sm:w-full" ref={popoverRef}>
         <div className="hidden sm:flex items-center justify-center w-10 h-10 rounded-xl bg-root-input border border-root-border text-zinc-500 shrink-0 shadow-inner">
           <Calendar className="w-4 h-4 text-emerald-500" />
         </div>
         <div className="grid w-full min-w-0 grid-cols-2 gap-1 overflow-visible rounded-xl border border-root-border bg-root-input p-1 shadow-inner min-[420px]:grid-cols-3 sm:flex sm:w-auto sm:max-w-full sm:flex-wrap">
            {DATE_PRESETS.map((preset) => (
              <button
                key={preset.value}
                onClick={() => handlePresetSelect(preset.value as typeof filters.datePreset)}
                className={`min-w-0 truncate px-2 py-2 text-center text-[11px] font-bold rounded-lg transition-all duration-200 sm:px-4 sm:py-1.5 sm:text-sm ${
                  filters.datePreset === preset.value
                    ? 'bg-root-surface text-brand shadow-md ring-1 ring-brand/20 scale-100'
                    : 'text-zinc-500 hover:text-content hover:bg-root-surface/40 active:scale-95'
                }`}
              >
                {preset.label}
              </button>
            ))}
            <div className="contents sm:relative sm:isolate">
              <button
                onClick={() => {
                   setIsPopoverOpen(!isPopoverOpen);
                   setIsCategoryOpen(false);
                   setIsTypeOpen(false);
                   if (!isCustomActive && !isPopoverOpen) {
                     dispatch({ type: 'SET_FILTER', payload: { datePreset: 'range' } });
                   }
                }}
                className={`min-w-0 justify-center truncate px-2 py-2 text-[11px] sm:px-4 sm:py-1.5 sm:text-sm font-bold rounded-lg transition-all duration-200 flex items-center gap-2 ${
                  isCustomActive
                    ? 'bg-root-surface text-brand shadow-md ring-1 ring-brand/20 scale-100'
                    : 'text-zinc-500 hover:text-content hover:bg-root-surface/40 active:scale-95'
                }`}
              >
                Custom <ChevronDown className="w-3.5 h-3.5 shrink-0 transition-transform duration-200" style={{ transform: isPopoverOpen ? 'rotate(180deg)' : 'rotate(0deg)' }}/>
              </button>
            </div>
         </div>
         {isPopoverOpen && (
           <div className="dropdown-panel absolute left-0 right-0 top-[calc(100%+12px)] z-[1000] rounded-2xl border border-white/80 bg-white p-3 shadow-[0_24px_70px_rgba(15,23,42,0.18)] ring-1 ring-slate-900/5 animate-in fade-in zoom-in-95 slide-in-from-top-1 duration-200 sm:left-auto sm:right-0 sm:w-[420px] sm:p-4 dark:border-white/10 dark:bg-zinc-950 dark:shadow-[0_24px_70px_rgba(0,0,0,0.65)] dark:ring-white/10">
              <div className="flex flex-col gap-3">
                <div className="flex items-center justify-between mb-1 text-slate-400 dark:text-zinc-500">
                   <span className="text-xs font-bold uppercase tracking-wider">Custom Selection</span>
                   <button
                     onClick={() => dispatch({ type: 'SET_FILTER', payload: { datePreset: 'range', dateFrom: '', dateTo: '' } })}
                     className="text-xs font-semibold text-brand hover:text-rose-400 transition-colors"
                   >
                     Clear
                   </button>
                </div>
                <DateModeSelector
                  mode={filters.datePreset === 'specific' ? 'single-day' : 'date-range'}
                  onModeChange={handleCustomModeChange}
                  startDate={filters.dateFrom}
                  onStartDateChange={(val) => dispatch({ type: 'SET_FILTER', payload: { dateFrom: val }})}
                  endDate={filters.dateTo}
                  onEndDateChange={(val) => dispatch({ type: 'SET_FILTER', payload: { dateTo: val }})}
                  premium
                />
              </div>
           </div>
         )}
      </div>

      <button
        className="btn btn-secondary h-10 shrink-0 ml-auto max-sm:ml-0 max-sm:w-full"
        onClick={() => dispatch({ type: 'RESET_FILTERS' })}
      >
        Reset
      </button>
    </div>
  );
}
