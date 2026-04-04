import { useState, useRef, useEffect } from 'react';
import { Search, Filter, Calendar, Check, ChevronDown } from 'lucide-react';
import { useApp } from '../context/AppContext';
import { ALL_CATEGORIES } from '../data/mockData';
import { formatDateShort } from '../utils/helpers';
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
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const handlePresetSelect = (preset: typeof filters.datePreset) => {
    dispatch({ type: 'SET_FILTER', payload: { datePreset: preset } });
  };

  const isCustomActive = filters.datePreset === 'specific' || filters.datePreset === 'range';
  
  const handleCustomModeChange = (mode: 'single-day' | 'date-range') => {
    dispatch({ type: 'SET_FILTER', payload: { datePreset: mode === 'single-day' ? 'specific' : 'range' } });
  };

  return (
    <div className="flex flex-wrap items-center gap-4 bg-root-card/30 p-4 rounded-2xl border border-root-border">


      <div className="relative min-w-[150px]" ref={categoryRef}>
        <button
          onClick={() => setIsCategoryOpen(!isCategoryOpen)}
          className={`w-full h-10 px-4 flex items-center justify-between gap-3 bg-root-card hover:bg-root-input border border-root-border rounded-xl transition-all ${isCategoryOpen ? 'border-brand ring-2 ring-emerald-500/20' : ''}`}
        >
          <span className="font-semibold text-content text-sm truncate">
            {filters.category === 'all' ? 'Categories' : filters.category}
          </span>
          <ChevronDown 
            className="text-zinc-500 w-4 h-4 shrink-0 transition-transform duration-200" 
            style={{ transform: isCategoryOpen ? 'rotate(180deg)' : 'rotate(0deg)' }} 
          />
        </button>

        {isCategoryOpen && (
          <div className="absolute left-0 top-[calc(100%+8px)] w-full min-w-[160px] max-h-[300px] overflow-y-auto bg-root-surface border border-root-border rounded-xl shadow-xl z-50 p-1.5 animate-in fade-in zoom-in-95 duration-200">
            <button
              onClick={() => {
                dispatch({ type: 'SET_FILTER', payload: { category: 'all' } });
                setIsCategoryOpen(false);
              }}
              className={`w-full text-left px-3 py-2 rounded-lg text-sm font-semibold transition-all flex items-center justify-between mb-1 ${
                filters.category === 'all'
                  ? 'bg-emerald-500/10 text-emerald-600 dark:text-emerald-400'
                  : 'text-zinc-800 dark:text-zinc-300 hover:bg-root-input hover:text-content'
              }`}
            >
              All Categories
              {filters.category === 'all' && <Check className="w-4 h-4 shrink-0" />}
            </button>
            {ALL_CATEGORIES.map((category) => (
              <button
                key={category}
                onClick={() => {
                  dispatch({ type: 'SET_FILTER', payload: { category } });
                  setIsCategoryOpen(false);
                }}
                className={`w-full text-left px-3 py-2 rounded-lg text-sm font-semibold transition-all flex items-center justify-between ${
                  filters.category === category
                    ? 'bg-emerald-500/10 text-emerald-600 dark:text-emerald-400'
                    : 'text-zinc-800 dark:text-zinc-300 hover:bg-root-input hover:text-content'
                }`}
              >
                {category}
                {filters.category === category && <Check className="w-4 h-4 shrink-0" />}
              </button>
            ))}
          </div>
        )}
      </div>

      <div className="relative min-w-[140px]" ref={typeRef}>
        <button
          onClick={() => setIsTypeOpen(!isTypeOpen)}
          className={`w-full h-10 px-4 flex items-center justify-between gap-3 bg-root-card hover:bg-root-input border border-root-border rounded-xl transition-all ${isTypeOpen ? 'border-brand ring-2 ring-emerald-500/20' : ''}`}
        >
          <span className="font-semibold text-content text-sm">
            {filters.type === 'income' ? 'Income' : filters.type === 'expense' ? 'Expense' : 'All Types'}
          </span>
          <ChevronDown 
            className="text-zinc-500 w-4 h-4 shrink-0 transition-transform duration-200" 
            style={{ transform: isTypeOpen ? 'rotate(180deg)' : 'rotate(0deg)' }} 
          />
        </button>

        {isTypeOpen && (
          <div className="absolute left-0 top-[calc(100%+8px)] w-full min-w-[160px] bg-root-surface border border-root-border rounded-xl shadow-xl z-50 p-1.5 animate-in fade-in zoom-in-95 duration-200">
            {[
              { value: 'all', label: 'All Types' },
              { value: 'income', label: 'Income' },
              { value: 'expense', label: 'Expense' }
            ].map((option) => (
              <button
                key={option.value}
                onClick={() => {
                  dispatch({ type: 'SET_FILTER', payload: { type: option.value } });
                  setIsTypeOpen(false);
                }}
                className={`w-full text-left px-3 py-2 rounded-lg text-sm font-semibold transition-all flex items-center justify-between ${
                  filters.type === option.value
                    ? 'bg-emerald-500/10 text-emerald-600 dark:text-emerald-400'
                    : 'text-zinc-800 dark:text-zinc-300 hover:bg-root-input hover:text-content'
                }`}
              >
                {option.label}
                {filters.type === option.value && <Check className="w-4 h-4 shrink-0" />}
              </button>
            ))}
          </div>
        )}
      </div>

      <div className="flex items-center gap-3">
         <div className="hidden sm:flex items-center justify-center w-10 h-10 rounded-xl bg-root-input border border-root-border text-zinc-500 shrink-0 shadow-inner">
           <Calendar className="w-4 h-4 text-emerald-500" />
         </div>
         <div className="flex flex-wrap bg-root-input border border-root-border p-1 rounded-xl shadow-inner max-w-full">
            {DATE_PRESETS.map((preset) => (
              <button
                key={preset.value}
                onClick={() => handlePresetSelect(preset.value as typeof filters.datePreset)}
                className={`px-3 sm:px-4 py-1.5 text-xs sm:text-sm font-bold rounded-lg transition-all duration-200 whitespace-nowrap ${
                  filters.datePreset === preset.value
                    ? 'bg-root-surface text-emerald-500 shadow-md ring-1 ring-emerald-500/20 scale-100'
                    : 'text-zinc-500 hover:text-content hover:bg-root-surface/40 active:scale-95'
                }`}
              >
                {preset.label}
              </button>
            ))}
            <div className="relative isolate" ref={popoverRef}>
              <button
                onClick={() => {
                   setIsPopoverOpen(!isPopoverOpen);
                   if (!isCustomActive && !isPopoverOpen) {
                     dispatch({ type: 'SET_FILTER', payload: { datePreset: 'range' } });
                   }
                }}
                className={`px-3 sm:px-4 py-1.5 text-xs sm:text-sm font-bold rounded-lg transition-all duration-200 flex items-center gap-2 ${
                  isCustomActive
                    ? 'bg-root-surface text-emerald-500 shadow-md ring-1 ring-emerald-500/20 scale-100'
                    : 'text-zinc-500 hover:text-content hover:bg-root-surface/40 active:scale-95'
                }`}
              >
                Custom <ChevronDown className="w-3.5 h-3.5 shrink-0 transition-transform duration-200" style={{ transform: isPopoverOpen ? 'rotate(180deg)' : 'rotate(0deg)' }}/>
              </button>
              
              {isPopoverOpen && (
                <div className="absolute right-0 sm:left-1/2 sm:-translate-x-1/2 top-[calc(100%+12px)] w-[max-content] bg-root-surface border border-root-border rounded-2xl shadow-xl z-[60] p-4 animate-in fade-in zoom-in-95 duration-200">
                   <div className="flex flex-col gap-3">
                     <div className="flex items-center justify-between mb-1 text-zinc-400">
                        <span className="text-xs font-bold uppercase tracking-wider">Custom Selection</span>
                        <button 
                          onClick={() => dispatch({ type: 'SET_FILTER', payload: { datePreset: 'range', dateFrom: '', dateTo: '' } })} 
                          className="text-xs font-semibold text-emerald-500 hover:text-emerald-400 transition-colors"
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
                     />
                   </div>
                </div>
              )}
            </div>
         </div>
      </div>

      <button 
        className="btn btn-secondary h-10 shrink-0 ml-auto"
        onClick={() => dispatch({ type: 'RESET_FILTERS' })}
      >
        Reset
      </button>
    </div>
  );
}
