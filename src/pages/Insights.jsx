import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';
import { Target, TrendingUp, AlertTriangle } from 'lucide-react';
import { useApp } from '../context/AppContext';
import { getCategoryTotals, formatCurrency, getLastNMonths, getMonthStats, getMonthLabel } from '../utils/helpers';
import { CATEGORY_ICONS } from '../data/mockData';

export default function Insights() {
  const { state } = useApp();
  
  // 1. Highest Spending Category
  const categoryTotals = getCategoryTotals(state.transactions);
  const highestCategory = categoryTotals.length > 0 ? categoryTotals[0] : null;

  // 2. Month-over-Month Comparison
  const months = getLastNMonths(3);
  const momData = months.map(m => {
    const [y, mm] = m.split('-');
    const stats = getMonthStats(state.transactions, m);
    return {
      name: getMonthLabel(Number(y), Number(mm)),
      income: stats.income,
      expense: stats.expenses
    };
  });

  // 3. Top 3 Categories List
  const top3 = categoryTotals.slice(0, 3);
  const maxCatVal = top3.length > 0 ? top3[0][1] : 1;

  // 4. Average Daily Spend (Current Month)
  const currentMonth = months[2];
  const currentMonthStats = getMonthStats(state.transactions, currentMonth);
  const [, m] = currentMonth.split('-');
  const daysInMonth = new Date(2026, Number(m), 0).getDate();
  const avgDailySpend = currentMonthStats.expenses / daysInMonth;

  const CustomTooltip = ({ active, payload, label }) => {
    if (!active || !payload?.length) return null;
    return (
      <div className="bg-root-surface border border-root-border rounded-xl p-3 shadow-xl">
        <p className="font-semibold mb-2 text-white">{label}</p>
        {payload.map((p, i) => (
          <p key={i} className="text-sm font-medium mb-0.5" style={{ color: p.color }}>
            {p.name}: {formatCurrency(p.value)}
          </p>
        ))}
      </div>
    );
  };

  return (
    <div className="animate-in slide-in-from-bottom-4 duration-500 fade-in py-2">
      <div className="mb-6">
        <h2 className="text-2xl font-bold tracking-tight text-white mb-1">Insights</h2>
        <p className="text-sm text-zinc-500 font-medium">Dive deeper into your spending habits over time.</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-6">
        {/* Highest Category Card */}
        <div className="bg-root-card border border-root-border rounded-2xl p-6 shadow-sm">
          <div className="flex items-center gap-3 mb-6">
            <div className="flex items-center justify-center w-10 h-10 rounded-xl bg-finance-expense/10 text-finance-expense shadow-inner">
              <AlertTriangle size={20} />
            </div>
            <span className="text-sm font-semibold uppercase tracking-wider text-zinc-500">Highest Spending</span>
          </div>
          {highestCategory ? (
            <>
              <div className="text-3xl font-extrabold tracking-tighter text-white mb-1">{highestCategory[0]}</div>
              <div className="text-sm text-zinc-500 font-medium">
                {formatCurrency(highestCategory[1])} total expense output
              </div>
            </>
          ) : (
            <div className="text-sm text-zinc-500 font-medium">No data available</div>
          )}
        </div>

        {/* Average Daily Spend */}
        <div className="bg-root-card border border-root-border rounded-2xl p-6 shadow-sm">
          <div className="flex items-center gap-3 mb-6">
            <div className="flex items-center justify-center w-10 h-10 rounded-xl bg-brand/10 text-brand shadow-inner">
              <Target size={20} />
            </div>
            <span className="text-sm font-semibold uppercase tracking-wider text-zinc-500">Avg Daily Spend</span>
          </div>
          <div className="text-3xl font-extrabold tracking-tighter text-white mb-1">{formatCurrency(avgDailySpend)}</div>
          <div className="text-sm text-zinc-500 font-medium">Current month estimation</div>
        </div>

        {/* Top 3 List */}
        <div className="bg-root-card border border-root-border rounded-2xl p-6 shadow-sm">
          <div className="flex items-center gap-3 mb-5">
            <div className="flex items-center justify-center w-10 h-10 rounded-xl bg-finance-warning/10 text-finance-warning shadow-inner">
              <TrendingUp size={20} />
            </div>
            <span className="text-sm font-semibold uppercase tracking-wider text-zinc-500">Top Categories</span>
          </div>
          <div className="flex flex-col gap-3">
            {top3.map(([name, val], idx) => (
              <div key={name} className="flex items-center gap-3">
                <div className={`flex items-center justify-center w-6 h-6 rounded-md text-xs font-bold ${idx === 0 ? 'bg-finance-expense/20 text-finance-expense' : 'bg-root-input text-zinc-400 border border-root-border'}`}>
                  {idx + 1}
                </div>
                <div className="flex-1 min-w-0">
                  <div className="flex justify-between items-center mb-1 text-sm font-medium">
                    <span className="text-white truncate pr-2">{CATEGORY_ICONS[name] || '📦'} {name}</span>
                    <span className="text-zinc-400 tabular-nums">{formatCurrency(val)}</span>
                  </div>
                  <div className="w-full bg-root-input border border-root-border h-1.5 rounded-full overflow-hidden">
                    <div 
                      className={`h-full rounded-full ${idx === 0 ? 'bg-finance-expense' : 'bg-zinc-600'}`} 
                      style={{ width: `${(val / maxCatVal) * 100}%` }}
                    />
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* MoM Comparison Chart */}
      <div className="bg-root-card border border-root-border rounded-2xl p-6 shadow-sm">
        <div className="flex flex-col mb-6">
          <h3 className="text-lg font-semibold text-white tracking-tight">Month-over-Month Spread</h3>
          <span className="text-xs text-zinc-500 font-medium mt-0.5">Income vs Expense trends</span>
        </div>
        <div className="h-[300px]">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={momData} margin={{ top: 10, right: 10, left: 0, bottom: 5 }} barSize={34}>
              <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#27272a" />
              <XAxis dataKey="name" axisLine={false} tickLine={false} dy={10} tick={{fill: '#71717a', fontSize: 12}} />
              <YAxis axisLine={false} tickLine={false} dx={-5} tickFormatter={(v) => `$${(v/1000).toFixed(0)}k`} tick={{fill: '#71717a', fontSize: 12}} />
              <Tooltip content={<CustomTooltip />} cursor={{ fill: '#1c1c1c' }} />
              <Bar dataKey="income" name="Income" fill="#34d399" radius={[4, 4, 0, 0]} />
              <Bar dataKey="expense" name="Expense" fill="#fb923c" radius={[4, 4, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>
    </div>
  );
}
