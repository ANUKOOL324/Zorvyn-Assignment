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
  const datePanelRef = useRef<HTMLDivElement>(null);
  const [isMobileView, setIsMobileView] = useState(false);

  const [isTypeOpen, setIsTypeOpen] = useState(false);
  const typeRef = useRef<HTMLDivElement>(null);
  const typePanelRef = useRef<HTMLDivElement>(null);

  const [isCategoryOpen, setIsCategoryOpen] = useState(false);
  const categoryRef = useRef<HTMLDivElement>(null);
  const categoryPanelRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const media = window.matchMedia('(max-width: 639px)');
    const updateMobileView = () => setIsMobileView(media.matches);
    updateMobileView();
    media.addEventListener('change', updateMobileView);
    return () => media.removeEventListener('change', updateMobileView);
  }, []);

  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      const target = event.target as Node;
      if (
        popoverRef.current &&
        !popoverRef.current.contains(target) &&
        (!datePanelRef.current || !datePanelRef.current.contains(target))
      ) {
        setIsPopoverOpen(false);
      }
      if (
        typeRef.current &&
        !typeRef.current.contains(target) &&
        (!typePanelRef.current || !typePanelRef.current.contains(target))
      ) {
        setIsTypeOpen(false);
      }
      if (
        categoryRef.current &&
        !categoryRef.current.contains(target) &&
        (!categoryPanelRef.current || !categoryPanelRef.current.contains(target))
      ) {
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

  const categoryDropdown = (
    <div
      ref={categoryPanelRef}
      className="absolute left-0 top-[calc(100%+8px)] z-[160] max-h-[min(340px,56dvh)] w-full min-w-[240px] overflow-y-auto rounded-2xl border border-root-border bg-root-dropdown p-2 text-content shadow-[0_24px_70px_rgba(0,0,0,0.28)] ring-1 ring-root-border/60 animate-in fade-in zoom-in-95 slide-in-from-top-1 duration-200 max-sm:min-w-0 max-sm:w-full [scrollbar-width:thin] [scrollbar-color:rgba(244,63,94,0.45)_transparent]"
    >
      <div className="px-3 pb-2 pt-1 text-[10px] font-black uppercase tracking-[0.18em] text-zinc-500">Choose category</div>
      <button
        onClick={() => {
          dispatch({ type: 'SET_FILTER', payload: { category: 'all' } });
          setIsCategoryOpen(false);
        }}
        className={`mb-1 flex w-full items-center justify-between rounded-xl px-3 py-2.5 text-left text-sm font-semibold transition-all ${
          filters.category === 'all'
            ? 'bg-brand/10 text-brand ring-1 ring-brand/20'
            : 'text-zinc-500 hover:bg-root-input hover:text-content'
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
          className={`flex w-full items-center justify-between rounded-xl px-3 py-2.5 text-left text-sm font-semibold transition-all ${
            filters.category === category
              ? 'bg-brand/10 text-brand ring-1 ring-brand/20'
              : 'text-zinc-500 hover:bg-root-input hover:text-content'
          }`}
        >
          <span className="truncate">{category}</span>
        </button>
      ))}
    </div>
  );

  const typeDropdown = (
    <div
      ref={typePanelRef}
      className="absolute left-0 top-[calc(100%+8px)] z-[160] max-h-[min(260px,48dvh)] w-full min-w-[190px] overflow-y-auto rounded-2xl border border-root-border bg-root-dropdown p-2 text-content shadow-[0_24px_70px_rgba(0,0,0,0.28)] ring-1 ring-root-border/60 animate-in fade-in zoom-in-95 slide-in-from-top-1 duration-200 max-sm:min-w-0 max-sm:w-full [scrollbar-width:thin] [scrollbar-color:rgba(244,63,94,0.45)_transparent]"
    >
      <div className="px-3 pb-2 pt-1 text-[10px] font-black uppercase tracking-[0.18em] text-zinc-500">Transaction type</div>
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
          className={`flex w-full items-center justify-between rounded-xl px-3 py-2.5 text-left text-sm font-semibold transition-all ${
            filters.type === option.value
              ? 'bg-brand/10 text-brand ring-1 ring-brand/20'
              : 'text-zinc-500 hover:bg-root-input hover:text-content'
          }`}
        >
          <span className="flex flex-col leading-tight">
            <span>{option.label}</span>
            <span className="text-[11px] font-semibold text-zinc-500">{option.hint}</span>
          </span>
        </button>
      ))}
    </div>
  );

  const dateDropdown = (
    <div
      ref={datePanelRef}
      className={`z-[170] max-h-[calc(100dvh-2rem)] overflow-y-auto rounded-2xl border border-root-border bg-root-dropdown p-3 text-content shadow-[0_24px_70px_rgba(0,0,0,0.28)] ring-1 ring-root-border/60 backdrop-blur-xl animate-in fade-in zoom-in-95 slide-in-from-top-1 duration-200 sm:p-4 [scrollbar-width:thin] [scrollbar-color:rgba(244,63,94,0.45)_transparent] ${
        isMobileView
          ? 'absolute left-0 right-0 top-[calc(100%+8px)]'
          : 'absolute right-0 top-[calc(100%+8px)] w-[min(420px,calc(100vw-1.5rem))] min-w-[320px]'
      }`}
    >
      <div className="flex flex-col gap-3">
        <div className="mb-1 flex items-center justify-between text-zinc-500">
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
  );

  return (
    <div className="relative z-[40] isolate flex w-full min-w-0 flex-col items-stretch gap-3 overflow-visible rounded-2xl border border-root-border bg-root-card/70 p-4 shadow-sm backdrop-blur-lg sm:flex-row sm:flex-wrap sm:items-center sm:gap-4">


      <div className={`relative w-full sm:min-w-[170px] sm:w-auto ${isCategoryOpen ? 'z-[150]' : 'z-[50]'}`} ref={categoryRef}>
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
            className={`text-zinc-500 w-4 h-4 shrink-0 transition-transform duration-200 ${isCategoryOpen ? 'rotate-180' : ''}`}
          />
        </button>

        {isCategoryOpen && categoryDropdown}
      </div>

      <div className={`relative w-full sm:min-w-[150px] sm:w-auto ${isTypeOpen ? 'z-[150]' : 'z-[50]'}`} ref={typeRef}>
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
            className={`text-zinc-500 w-4 h-4 shrink-0 transition-transform duration-200 ${isTypeOpen ? 'rotate-180' : ''}`}
          />
        </button>

        {isTypeOpen && typeDropdown}
      </div>

      <div className="relative z-[50] flex min-w-0 w-full flex-1 items-center gap-3 overflow-visible" ref={popoverRef}>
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
                Custom <ChevronDown className={`w-3.5 h-3.5 shrink-0 transition-transform duration-200 ${isPopoverOpen ? 'rotate-180' : ''}`}/>
              </button>
            </div>
         </div>
         {isPopoverOpen && dateDropdown}
      </div>

      <button
        className="flex h-10 shrink-0 items-center justify-center gap-2 rounded-xl border border-root-border bg-root-card px-5 text-sm font-semibold text-zinc-500 transition-all hover:-translate-y-px hover:border-root-border-hover hover:bg-root-input hover:text-content active:scale-95 sm:ml-auto"
        onClick={() => dispatch({ type: 'RESET_FILTERS' })}
      >
        Reset
      </button>
    </div>
  );
}
