import { useState, useMemo } from 'react';
import SummaryCards from '../components/SummaryCards';
import BalanceTrendChart from '../components/BalanceTrendChart';
import SpendingPieChart from '../components/SpendingPieChart';
import DateModeSelector from '../components/DateModeSelector';
import { useApp } from '../context/AppContext';
import { CATEGORY_ICONS } from '../data/mockData';
import { formatCurrency, formatDateShort, TimeRange, CustomMode, resolveDateRange, getActiveRangeLabel } from '../utils/helpers';
import { Calendar } from 'lucide-react';

export default function Dashboard() {
  const { state } = useApp();
  
  const [timeRange, setTimeRange] = useState<TimeRange>('1M');
  const [customMode, setCustomMode] = useState<CustomMode>('date-range');
  const [customStart, setCustomStart] = useState<string>('');
  const [customEnd, setCustomEnd] = useState<string>('');

  const { filteredTransactions, activeRangeLabel, bounds } = useMemo(() => {
    let earliest = undefined;
    if (state.transactions.length > 0) {
      const sorted = [...state.transactions].sort((a,b) => a.date.localeCompare(b.date));
      earliest = sorted[0].date;
    }
    
    const { startDate, endDate } = resolveDateRange(timeRange, customStart, customEnd, earliest);
    const startStr = startDate.toISOString().split('T')[0];
    const endStr = endDate.toISOString().split('T')[0];
    
    const filtered = state.transactions.filter(t => t.date >= startStr && t.date <= endStr);
    const label = getActiveRangeLabel(timeRange, customMode, customStart, customEnd);
    
    return { filteredTransactions: filtered, activeRangeLabel: label, bounds: { startDate, endDate } };
  }, [timeRange, customMode, customStart, customEnd, state.transactions]);

  const recentTransactions = [...filteredTransactions]
     .sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime())
     .slice(0, 5);

  const ranges: TimeRange[] = ['7D', '1M', '3M', '6M', '1Y', 'ALL', 'CUSTOM'];

  return (
    <div className="flex flex-col gap-6 animate-in slide-in-from-bottom-4 duration-500 fade-in">
      <SummaryCards transactions={filteredTransactions} label={activeRangeLabel} />

       {/* Filter Bar */}
       <div className="flex flex-col xl:flex-row xl:items-center justify-between gap-4 bg-root-card p-4 rounded-2xl border border-root-border shadow-sm">
          <div className="flex items-center gap-3 bg-brand/10 px-4 py-2 rounded-xl border border-brand/20">
            <Calendar className="w-5 h-5 text-brand" />
            <h2 className="text-sm font-bold text-brand tracking-wide">{activeRangeLabel}</h2>
          </div>
          <div className="flex flex-wrap items-center gap-3">
             {timeRange === 'CUSTOM' && (
                <div className="flex flex-wrap items-center gap-2 animate-in fade-in slide-in-from-right-4 duration-300">
                   <DateModeSelector 
                     mode={customMode} 
                     onModeChange={setCustomMode} 
                     startDate={customStart} 
                     onStartDateChange={setCustomStart} 
                     endDate={customEnd} 
                     onEndDateChange={setCustomEnd} 
                   />
                </div>
             )}
             <div className="flex bg-root-input border border-root-border p-1 rounded-xl shrink-0">
               {ranges.map(r => (
                 <button
                   key={r}
                   onClick={() => setTimeRange(r)}
                   className={`px-3 py-1.5 text-xs font-bold rounded-lg transition-all duration-200 ${
                     timeRange === r 
                       ? 'bg-root-surface text-emerald-500 shadow-md ring-1 ring-emerald-500/20 scale-100' 
                       : 'text-zinc-500 hover:text-content hover:bg-root-card/70 active:scale-95'
                   }`}
                 >
                   {r}
                 </button>
               ))}
             </div>
          </div>
       </div>
      
      <div className="grid grid-cols-1 lg:grid-cols-[1.6fr_1fr] gap-6">
        <BalanceTrendChart 
           transactions={filteredTransactions} 
           timeRange={timeRange} 
           startDate={bounds.startDate} 
           endDate={bounds.endDate} 
        />
        <SpendingPieChart transactions={filteredTransactions} />
      </div>

      <div className="bg-root-card border border-root-border rounded-2xl p-6 shadow-sm">
        <div className="flex items-center justify-between mb-5">
          <h3 className="text-lg font-semibold text-content tracking-tight">Recent Transactions</h3>
        </div>
        <div className="flex flex-col">
          {recentTransactions.map((tx, index) => (
            <div key={tx.id} className={`flex items-center py-4 ${index !== recentTransactions.length - 1 ? 'border-b border-root-border' : ''}`}>
              <div className="flex items-center justify-center w-10 h-10 rounded-xl bg-root-input text-lg shrink-0 shadow-inner">
                {CATEGORY_ICONS[tx.category] || '📦'}
              </div>
              <div className="flex-1 ml-4">
                <div className="font-medium text-content">{tx.description}</div>
                <div className="text-xs text-zinc-500 font-medium tracking-wide mt-0.5">{formatDateShort(tx.date)} &bull; {tx.category}</div>
              </div>
              <div className={`font-bold tabular-nums tracking-tight ${tx.type === 'income' ? 'text-finance-income' : 'text-finance-expense'}`}>
                {tx.type === 'income' ? '+' : '-'}{formatCurrency(tx.amount)}
              </div>
            </div>
          ))}
          {recentTransactions.length === 0 && (
            <p className="text-zinc-500 text-center py-6">No recent transactions.</p>
          )}
        </div>
      </div>
    </div>
  );
}
