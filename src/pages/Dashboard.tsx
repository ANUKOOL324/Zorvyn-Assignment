import { useState, useMemo } from 'react';
import { Calendar, TrendingUp } from 'lucide-react';
import SummaryCards from '../components/SummaryCards';
import BalanceTrendChart from '../components/BalanceTrendChart';
import SpendingPieChart from '../components/SpendingPieChart';
import DateModeSelector from '../components/DateModeSelector';
import { useApp } from '../context/AppContext';
import { CATEGORY_ICONS } from '../data/mockData';
import { formatCurrency, formatDateShort, TimeRange, CustomMode, resolveDateRange, getActiveRangeLabel } from '../utils/helpers';

export default function Dashboard() {
  const { state } = useApp();

  const [timeRange, setTimeRange] = useState<TimeRange>('1M');
  const [customMode, setCustomMode] = useState<CustomMode>('date-range');
  const [customStart, setCustomStart] = useState<string>('');
  const [customEnd, setCustomEnd] = useState<string>('');

  const { filteredTransactions, activeRangeLabel, bounds } = useMemo(() => {
    let earliest = undefined;
    if (state.transactions.length > 0) {
      const sorted = [...state.transactions].sort((a, b) => a.date.localeCompare(b.date));
      earliest = sorted[0].date;
    }

    const { startDate, endDate } = resolveDateRange(timeRange, customStart, customEnd, earliest);
    const startStr = startDate.toISOString().split('T')[0];
    const endStr = endDate.toISOString().split('T')[0];

    const filtered = state.transactions.filter((t) => t.date >= startStr && t.date <= endStr);
    const label = getActiveRangeLabel(timeRange, customMode, customStart, customEnd);

    return { filteredTransactions: filtered, activeRangeLabel: label, bounds: { startDate, endDate } };
  }, [timeRange, customMode, customStart, customEnd, state.transactions]);

  const recentTransactions = [...filteredTransactions]
    .sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime())
    .slice(0, 5);

  const rangeIncome = filteredTransactions
    .filter((tx) => tx.type === 'income')
    .reduce((sum, tx) => sum + tx.amount, 0);
  const rangeExpense = filteredTransactions
    .filter((tx) => tx.type === 'expense')
    .reduce((sum, tx) => sum + tx.amount, 0);
  const rangeNet = rangeIncome - rangeExpense;

  const ranges: TimeRange[] = ['7D', '1M', '3M', '6M', '1Y', 'ALL', 'CUSTOM'];

  return (
    <div className="flex w-full flex-col gap-5 sm:gap-6 animate-in slide-in-from-bottom-4 duration-500 fade-in">
      <section className="relative overflow-hidden rounded-2xl border border-root-border bg-root-card p-5 shadow-sm backdrop-blur-lg sm:p-6">
        <div className="relative z-10 flex flex-col gap-5 lg:flex-row lg:items-center lg:justify-between">
          <div className="max-w-2xl">
            <div className="mb-3 inline-flex items-center gap-2 rounded-full border border-brand/20 bg-brand/10 px-3 py-1 text-xs font-bold uppercase tracking-[0.18em] text-brand">
              Live overview
            </div>
            <h2 className="text-2xl font-black tracking-tight text-content sm:text-3xl">Cash flow, without the clutter.</h2>
            <p className="mt-2 max-w-xl text-sm font-medium leading-6 text-zinc-500">
              {filteredTransactions.length} transactions in {activeRangeLabel.toLowerCase()} with a net movement of{' '}
              <span className={rangeNet >= 0 ? 'font-black text-emerald-500' : 'font-black text-brand'}>
                {rangeNet >= 0 ? '+' : '-'}{formatCurrency(Math.abs(rangeNet))}
              </span>.
            </p>
          </div>
          <div className="grid w-full grid-cols-2 gap-3 sm:w-auto sm:min-w-[320px]">
            <div className="flex min-w-0 flex-col gap-1.5 rounded-xl border border-[var(--border-color)] bg-root-input p-3.5 shadow-[inset_0_1px_0_rgba(255,255,255,0.04)]">
              <span>Income</span>
              <strong className="text-emerald-500">{formatCurrency(rangeIncome)}</strong>
            </div>
            <div className="flex min-w-0 flex-col gap-1.5 rounded-xl border border-[var(--border-color)] bg-root-input p-3.5 shadow-[inset_0_1px_0_rgba(255,255,255,0.04)]">
              <span>Expenses</span>
              <strong className="text-finance-expense">{formatCurrency(rangeExpense)}</strong>
            </div>
          </div>
        </div>
      </section>

      <SummaryCards transactions={filteredTransactions} label={activeRangeLabel} />

      <div className="flex flex-col justify-between gap-4 rounded-2xl border border-root-border bg-root-card p-4 shadow-sm backdrop-blur-lg animate-in fade-in slide-in-from-bottom-4 xl:flex-row xl:items-center">
        <div className="flex items-center gap-3 rounded-xl border border-brand/20 bg-brand/10 px-4 py-2">
          <Calendar className="h-5 w-5 text-brand" />
          <h2 className="text-sm font-bold tracking-wide text-brand">{activeRangeLabel}</h2>
        </div>
        <div className="flex min-w-0 flex-col items-stretch gap-3 sm:flex-row sm:flex-wrap sm:items-center">
          {timeRange === 'CUSTOM' && (
            <div className="w-full min-w-0 animate-in fade-in slide-in-from-right-4 duration-300 sm:w-auto">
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
          <div className="flex max-w-full shrink-0 overflow-x-auto rounded-xl border border-root-border bg-root-input p-1 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
            {ranges.map((range) => (
              <button
                key={range}
                onClick={() => setTimeRange(range)}
                className={`rounded-lg px-3 py-1.5 text-xs font-bold transition-all duration-200 ${
                  timeRange === range
                    ? 'bg-root-surface text-emerald-500 shadow-md ring-1 ring-emerald-500/20'
                    : 'text-zinc-500 hover:bg-root-card/70 hover:text-content active:scale-95'
                }`}
              >
                {range}
              </button>
            ))}
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 gap-5 sm:gap-6 xl:grid-cols-[1.55fr_1fr]">
        <BalanceTrendChart
          transactions={filteredTransactions}
          timeRange={timeRange}
          startDate={bounds.startDate}
          endDate={bounds.endDate}
        />
        <SpendingPieChart transactions={filteredTransactions} />
      </div>

      <div className="rounded-2xl border border-root-border bg-root-card p-4 shadow-sm backdrop-blur-lg animate-in fade-in slide-in-from-bottom-4 sm:p-6">
        <div className="mb-5 flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <h3 className="text-lg font-bold tracking-tight text-content">Recent Transactions</h3>
            <p className="text-sm font-medium text-zinc-500">Latest activity inside this range</p>
          </div>
          <div className="hidden items-center gap-2 rounded-full bg-emerald-500/10 px-3 py-1 text-xs font-bold text-emerald-500 sm:flex">
            <TrendingUp className="h-3.5 w-3.5" />
            {recentTransactions.length} shown
          </div>
        </div>
        <div className="flex flex-col gap-2 sm:gap-0">
          {recentTransactions.map((tx, index) => (
            <div
              key={tx.id}
              className={`flex items-center rounded-xl px-3 py-3 transition duration-200 hover:-translate-y-px hover:bg-root-input sm:rounded-none sm:px-0 sm:py-4 ${
                index !== recentTransactions.length - 1 ? 'sm:border-b sm:border-root-border' : ''
              }`}
            >
              <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-root-input text-lg shadow-inner">
                {CATEGORY_ICONS[tx.category] || 'Box'}
              </div>
              <div className="ml-4 min-w-0 flex-1">
                <div className="truncate font-semibold text-content">{tx.description}</div>
                <div className="mt-0.5 text-xs font-medium tracking-wide text-zinc-500">
                  {formatDateShort(tx.date)} &bull; {tx.category}
                </div>
              </div>
              <div className={`ml-3 shrink-0 text-right font-bold tabular-nums tracking-tight ${tx.type === 'income' ? 'text-finance-income' : 'text-finance-expense'}`}>
                {tx.type === 'income' ? '+' : '-'}{formatCurrency(tx.amount)}
              </div>
            </div>
          ))}
          {recentTransactions.length === 0 && (
            <p className="py-6 text-center text-zinc-500">No recent transactions.</p>
          )}
        </div>
      </div>
    </div>
  );
}
