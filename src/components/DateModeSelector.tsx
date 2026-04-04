import { Calendar } from 'lucide-react';
import { CustomMode } from '../utils/helpers';

interface DateModeSelectorProps {
  mode: CustomMode;
  onModeChange: (mode: CustomMode) => void;
  startDate: string;
  onStartDateChange: (date: string) => void;
  endDate: string;
  onEndDateChange: (date: string) => void;
}

export default function DateModeSelector({
  mode, onModeChange, startDate, onStartDateChange, endDate, onEndDateChange
}: DateModeSelectorProps) {
  return (
    <div className="flex flex-wrap items-center gap-3">
      {/* Segmented Pill Switch */}
      <div className="flex bg-root-input border border-root-border p-1 rounded-xl shadow-inner">
        <button
          onClick={() => onModeChange('single-day')}
          className={`px-4 py-1.5 text-sm font-semibold rounded-lg transition-all duration-200 ${
            mode === 'single-day'
              ? 'bg-root-surface text-emerald-500 shadow-md ring-1 ring-emerald-500/20 scale-100'
              : 'text-zinc-500 hover:text-content hover:bg-root-surface/40 active:scale-95'
          }`}
        >
          Single day
        </button>
        <button
          onClick={() => onModeChange('date-range')}
          className={`px-4 py-1.5 text-sm font-semibold rounded-lg transition-all duration-200 ${
            mode === 'date-range'
              ? 'bg-root-surface text-emerald-500 shadow-md ring-1 ring-emerald-500/20 scale-100'
              : 'text-zinc-500 hover:text-content hover:bg-root-surface/40 active:scale-95'
          }`}
        >
          Date range
        </button>
      </div>

      {/* Date Inputs Container */}
      <div className="flex items-center gap-2">
        <div className="relative group cursor-pointer">
          <Calendar className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-emerald-500 pointer-events-none" />
          <input 
             type="date" 
             className="h-[38px] pl-9 pr-2 w-[135px] bg-root-input hover:bg-root-card border border-root-border rounded-xl text-[13px] font-bold text-content focus:outline-none focus:border-emerald-500 focus:ring-2 focus:ring-emerald-500/20 transition-all shadow-sm cursor-pointer accent-emerald-500 [&::-webkit-calendar-picker-indicator]:opacity-0 [&::-webkit-calendar-picker-indicator]:absolute [&::-webkit-calendar-picker-indicator]:w-full [&::-webkit-calendar-picker-indicator]:h-full dark:[color-scheme:dark]" 
             value={startDate} 
             onChange={e => onStartDateChange(e.target.value)} 
          />
        </div>
        {mode === 'date-range' && (
           <>
             <span className="text-zinc-600 dark:text-zinc-500 font-bold text-sm mx-0.5">—</span>
             <div className="relative group animate-in fade-in slide-in-from-left-2 duration-200 cursor-pointer">
               <Calendar className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-emerald-500 pointer-events-none" />
               <input 
                  type="date" 
                  className="h-[38px] pl-9 pr-2 w-[135px] bg-root-input hover:bg-root-card border border-root-border rounded-xl text-[13px] font-bold text-content focus:outline-none focus:border-emerald-500 focus:ring-2 focus:ring-emerald-500/20 transition-all shadow-sm cursor-pointer accent-emerald-500 [&::-webkit-calendar-picker-indicator]:opacity-0 [&::-webkit-calendar-picker-indicator]:absolute [&::-webkit-calendar-picker-indicator]:w-full [&::-webkit-calendar-picker-indicator]:h-full dark:[color-scheme:dark]" 
                  value={endDate} 
                  onChange={e => onEndDateChange(e.target.value)} 
               />
             </div>
           </>
        )}
      </div>
    </div>
  );
}
