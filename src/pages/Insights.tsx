import { useState, useMemo } from 'react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Cell } from 'recharts';
import { Target, TrendingUp, AlertTriangle, Calendar, Wallet, ArrowUpRight, ArrowDownRight, Minus } from 'lucide-react';
import { useApp } from '../context/AppContext';
import { getCategoryTotals, formatCurrency, TimeRange, CustomMode, resolveDateRange, getActiveRangeLabel } from '../utils/helpers';
import { CATEGORY_ICONS } from '../data/mockData';
import DateModeSelector from '../components/DateModeSelector';

const InsightCard = ({ title, icon, iconBg, iconColor, value, subtext, valueColor = "text-content" }: any) => (
  <div className="bg-root-card border border-root-border rounded-2xl p-5 shadow-sm backdrop-blur-lg flex flex-col gap-4 transition-all duration-300 hover:-translate-y-1 hover:shadow-xl animate-in fade-in slide-in-from-bottom-4">
    <div className="flex items-center justify-between">
      <span className="text-[11px] font-bold uppercase tracking-widest text-zinc-500">{title}</span>
      <div className={`flex items-center justify-center w-8 h-8 rounded-lg ${iconBg} ${iconColor} shadow-[inset_0_1px_2px_rgba(0,0,0,0.1)]`}>
        {icon}
      </div>
    </div>
    <div>
      <div className={`text-2xl font-extrabold tracking-tighter mb-0.5 break-all ${valueColor}`}>{value}</div>
      <div className="text-xs text-zinc-500 font-semibold">{subtext}</div>
    </div>
  </div>
);

const CustomTooltip = ({ active, payload, label }: any) => {
  if (!active || !payload?.length) return null;
  const inc = payload.find((p: any) => p.name === 'Income')?.value || 0;
  const exp = payload.find((p: any) => p.name === 'Expense')?.value || 0;
  const net = inc - exp;

  return (
    <div className="bg-root-surface border border-root-border rounded-xl p-3 shadow-xl space-y-2 z-50 min-w-[170px]">
      <p className="font-bold text-content text-sm border-b border-root-border pb-2 mb-1">{label}</p>
      {payload.map((p: any, i: number) => (
        <div key={i} className="flex items-center justify-between gap-4 text-sm font-semibold">
          <div className="flex items-center gap-2">
            <div className={`w-2 h-2 rounded-full ${p.name === 'Income' ? 'bg-emerald-500' : 'bg-rose-500'}`}></div>
            <span className="text-zinc-500">{p.name}</span>
          </div>
          <span className={p.name === 'Income' ? 'text-emerald-500' : 'text-rose-500'}>
            {formatCurrency(p.value)}
          </span>
        </div>
      ))}
      <div className="flex items-center justify-between gap-4 text-sm font-bold pt-1 border-t border-root-border mt-1">
         <span className="text-zinc-500">Net Flow</span>
         <span className={net >= 0 ? 'text-emerald-500' : 'text-rose-500'}>{net >= 0 ? '+' : '-'}{formatCurrency(Math.abs(net))}</span>
      </div>
    </div>
  );
};

const CustomBarBackground = (props: any) => {
  const { x, y, width, height, index } = props;
  const isTop = index === 0;
  const fill = isTop ? 'rgba(99, 102, 241, 0.15)' : 'rgba(113, 113, 122, 0.15)';
  const d = `M${x},${y} h${width - 4} a4,4 0 0 1 4,4 v${Math.max(0, height - 8)} a4,4 0 0 1 -4,4 h-${Math.max(0, width - 4)} Z`;
  return <path d={d} fill={fill} />;
};

export default function Insights() {
  const { state } = useApp();

  const [timeRange, setTimeRange] = useState<TimeRange>('1M');
  const [customMode, setCustomMode] = useState<CustomMode>('date-range');
  const [customStart, setCustomStart] = useState<string>('');
  const [customEnd, setCustomEnd] = useState<string>('');

  const ranges: TimeRange[] = ['7D', '1M', '3M', '6M', '1Y', 'ALL', 'CUSTOM'];

  const metrics = useMemo(() => {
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

    const income = filtered.filter(t => t.type === 'income').reduce((sum, t) => sum + t.amount, 0);
    const expense = filtered.filter(t => t.type === 'expense').reduce((sum, t) => sum + t.amount, 0);

    const diffDays = Math.max(1, Math.round((endDate.getTime() - startDate.getTime()) / (1000 * 3600 * 24)));
    const avgDailySpend = expense / diffDays;
    const savingsRate = income > 0 ? ((income - expense) / income) * 100 : expense > 0 ? -100 : 0;

    const priorEndDate = new Date(startDate);
    priorEndDate.setDate(priorEndDate.getDate() - 1);
    const priorStartDate = new Date(priorEndDate);
    priorStartDate.setDate(priorStartDate.getDate() - diffDays + 1);

    const priorStartStr = priorStartDate.toISOString().split('T')[0];
    const priorEndStr = priorEndDate.toISOString().split('T')[0];
    const priorFiltered = state.transactions.filter(t => t.date >= priorStartStr && t.date <= priorEndStr);
    const priorExpense = priorFiltered.filter(t => t.type === 'expense').reduce((sum, t) => sum + t.amount, 0);

    let popChange = 0;
    if (priorExpense > 0) popChange = ((expense - priorExpense) / priorExpense) * 100;
    else if (expense > 0) popChange = 100;

    const categoryTotals = getCategoryTotals(filtered);
    const highestCategory = categoryTotals.length > 0 ? categoryTotals[0] : null;
    const top5 = categoryTotals.slice(0, 5).map(([name, val], idx) => ({
       name,
       val,
       percentage: expense > 0 ? ((val / expense) * 100).toFixed(1) : '0.0',
       fill: idx === 0 ? 'url(#colorTop)' : 'url(#colorNeutral)'
    }));

    const observations = [];
    if (highestCategory && expense > 0) {
       observations.push(<span key="1"><strong>{highestCategory[0]}</strong> is your largest expense, making up <strong>{((highestCategory[1] / expense) * 100).toFixed(0)}%</strong> of your spending this period.</span>);
    }
    if (popChange > 5) {
       observations.push(<span key="2">Expenses <strong>increased by {popChange.toFixed(1)}%</strong> compared to the previous equivalent period.</span>);
    } else if (popChange < -5) {
       observations.push(<span key="2">Great job! Expenses <strong>dropped by {Math.abs(popChange).toFixed(1)}%</strong> compared to the previous period.</span>);
    } else {
       observations.push(<span key="2">Your spending remained roughly <strong>stable</strong> compared to the previous period.</span>);
    }

    if (income > 0) {
      if (savingsRate >= 20) {
         observations.push(<span key="3">You maintained a very healthy savings rate of <strong>{savingsRate.toFixed(1)}%</strong>.</span>);
      } else if (savingsRate >= 0) {
         observations.push(<span key="3">Your savings rate was <strong>{savingsRate.toFixed(1)}%</strong>, showing positive cash flow.</span>);
      } else {
         observations.push(<span key="3">You spent more than you earned, running a <strong>negative savings rate</strong>.</span>);
      }
    } else {
       observations.push(<span key="3">No income was recorded for this period.</span>);
    }

    const grouped: any = {};
    filtered.forEach(t => {
      const prefix = diffDays > 60 ? t.date.substring(0, 7) : t.date;
      if (!grouped[prefix]) grouped[prefix] = { income: 0, expense: 0, raw: prefix };
      if (t.type === 'income') grouped[prefix].income += t.amount;
      else grouped[prefix].expense += t.amount;
    });

    const chartData = Object.values(grouped).sort((a: any, b: any) => a.raw.localeCompare(b.raw)).map((d: any) => {
       const [y, m, dNum] = d.raw.split('-');
       let name = d.raw;
       if (!dNum) {
          const dateObj = new Date(Number(y), Number(m)-1);
          name = dateObj.toLocaleDateString('en-US', { month: 'short', year: 'numeric' });
       } else {
          name = `${m}/${dNum}`;
       }
       return { name, income: d.income, expense: d.expense };
    });

    const totalIncomeChart = chartData.reduce((acc, curr) => acc + curr.income, 0);
    const totalExpChart = chartData.reduce((acc, curr) => acc + curr.expense, 0);
    let chartInsightStr = "";
    if (totalIncomeChart > totalExpChart) chartInsightStr = "Income effectively outpaced expenses over this period.";
    else if (totalExpChart > totalIncomeChart) chartInsightStr = "Expenses surpassed income over this period.";
    else if (totalIncomeChart === 0 && totalExpChart === 0) chartInsightStr = "No activity logged for this period.";
    else chartInsightStr = "Income and expenses remained tightly locked over this period.";

    let categoryInsightStr = "";
    if (top5.length > 0) categoryInsightStr = `${top5[0].name} dominates spending, capturing ${top5[0].percentage}% of total expenses.`;
    else categoryInsightStr = "No spending categories recorded.";

    return {
       activeRangeLabel: label,
       income,
       expense,
       avgDailySpend,
       savingsRate,
       popChange,
       highestCategory,
       top5,
       observations,
       chartData,
       chartInsightStr,
       categoryInsightStr
    };
  }, [timeRange, customMode, customStart, customEnd, state.transactions]);

  return (
    <div className="w-full animate-in slide-in-from-bottom-4 duration-500 fade-in py-1 sm:py-2 flex flex-col gap-5 sm:gap-6">
      <section className="relative overflow-hidden rounded-2xl border border-root-border bg-root-card p-5 sm:p-6 shadow-sm backdrop-blur-lg">
        <div className="relative z-10 flex flex-col gap-5 lg:flex-row lg:items-center lg:justify-between">
          <div className="max-w-2xl">
            <div className="mb-3 inline-flex items-center gap-2 rounded-full border border-indigo-500/20 bg-indigo-500/10 px-3 py-1 text-xs font-bold uppercase tracking-[0.18em] text-indigo-500">
              Smart insights
            </div>
            <h2 className="text-2xl font-black tracking-tight text-content sm:text-3xl">Spot the pattern faster.</h2>
            <p className="mt-2 max-w-xl text-sm font-medium leading-6 text-zinc-500">
              {metrics.chartInsightStr}
            </p>
          </div>
          <div className="grid w-full grid-cols-2 gap-3 sm:w-auto sm:min-w-[320px]">
            <div className="flex min-w-0 flex-col gap-1.5 rounded-xl border border-[var(--border-color)] bg-root-input p-3.5 shadow-[inset_0_1px_0_rgba(255,255,255,0.04)]">
              <span>Income</span>
              <strong className="text-emerald-500">{formatCurrency(metrics.income)}</strong>
            </div>
            <div className="flex min-w-0 flex-col gap-1.5 rounded-xl border border-[var(--border-color)] bg-root-input p-3.5 shadow-[inset_0_1px_0_rgba(255,255,255,0.04)]">
              <span>Expense</span>
              <strong className="text-finance-expense">{formatCurrency(metrics.expense)}</strong>
            </div>
          </div>
        </div>
      </section>

      <div className="overflow-hidden flex flex-col xl:flex-row xl:items-center justify-between gap-4 bg-root-card p-4 rounded-2xl border border-root-border shadow-sm backdrop-blur-lg animate-in fade-in slide-in-from-bottom-4">
         <div className="flex items-center gap-3 bg-indigo-500/10 px-4 py-2 rounded-xl border border-indigo-500/20">
           <Calendar className="w-5 h-5 text-indigo-500" />
           <h2 className="text-sm font-bold text-indigo-500 tracking-wide">{metrics.activeRangeLabel}</h2>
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
            <div className="flex max-w-full overflow-x-auto bg-root-input border border-root-border p-1 rounded-xl shrink-0 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
               {ranges.map(r => (
                 <button
                   key={r}
                   onClick={() => setTimeRange(r)}
                   className={`px-3 py-1.5 text-xs font-bold rounded-lg transition-all duration-200 ${
                     timeRange === r
                       ? 'bg-root-surface text-indigo-500 shadow-md ring-1 ring-indigo-500/20 scale-100'
                       : 'text-zinc-500 hover:text-content hover:bg-root-card/70 active:scale-95'
                   }`}
                 >
                   {r}
                 </button>
               ))}
            </div>
         </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
         <InsightCard
           title="Highest Spend"
           icon={<AlertTriangle size={18} />}
           iconBg="bg-rose-500/10"
           iconColor="text-rose-500"
           value={metrics.highestCategory ? metrics.highestCategory[0] : 'N/A'}
           subtext={metrics.highestCategory ? `${formatCurrency(metrics.highestCategory[1])} total` : 'No data'}
           valueColor="text-content"
         />
         <InsightCard
           title="Avg Daily Spend"
           icon={<Target size={18} />}
           iconBg="bg-orange-500/10"
           iconColor="text-orange-500"
           value={formatCurrency(metrics.avgDailySpend)}
           subtext="General expense velocity"
           valueColor="text-orange-500"
         />
         <InsightCard
           title="Period Exp Change"
           icon={metrics.popChange === 0 ? <Minus size={18} /> : metrics.popChange > 0 ? <ArrowUpRight size={18} /> : <ArrowDownRight size={18} />}
           iconBg={metrics.popChange === 0 ? 'bg-zinc-500/10' : metrics.popChange > 0 ? 'bg-rose-500/10' : 'bg-emerald-500/10'}
           iconColor={metrics.popChange === 0 ? 'text-zinc-500' : metrics.popChange > 0 ? 'text-rose-500' : 'text-emerald-500'}
           value={metrics.popChange === 0 ? 'Stable' : `${metrics.popChange > 0 ? '+' : ''}${metrics.popChange.toFixed(1)}%`}
           subtext="vs previous equivalent period"
           valueColor={metrics.popChange === 0 ? 'text-zinc-500' : metrics.popChange > 0 ? 'text-rose-500' : 'text-emerald-500'}
         />
         <InsightCard
           title="Savings Rate"
           icon={<Wallet size={18} />}
           iconBg="bg-emerald-500/10"
           iconColor="text-emerald-500"
           value={`${metrics.savingsRate.toFixed(1)}%`}
           subtext="Net retention margin"
           valueColor={metrics.savingsRate >= 0 ? 'text-emerald-500' : 'text-rose-500'}
         />
      </div>

      <div className="bg-indigo-500/10 border border-indigo-500/20 p-5 rounded-2xl flex flex-col gap-3 relative overflow-hidden shadow-sm backdrop-blur-lg animate-in fade-in slide-in-from-bottom-4">
         <div className="absolute -right-6 top-1/2 -translate-y-1/2 text-indigo-500/5 scale-[2.5] pointer-events-none">
           <Target size={180} />
         </div>
         <h3 className="font-bold text-indigo-500 uppercase text-xs tracking-wider mb-0.5">Key Takeaways</h3>
         <ul className="space-y-2 relative z-10 text-sm font-semibold text-content/90">
           {metrics.observations.length > 0 ? metrics.observations.map((obs, i) => (
             <li key={i} className="flex gap-3">
               <span className="text-indigo-500 mt-0.5">&bull;</span>
               <span className="leading-relaxed">{obs}</span>
             </li>
           )) : (
             <li className="text-indigo-500">Not enough data to generate insights for this period.</li>
           )}
         </ul>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-[2fr_1fr] gap-6 mb-6">
          <div className="bg-root-card border border-root-border rounded-2xl p-5 sm:p-6 shadow-sm backdrop-blur-lg flex flex-col animate-in fade-in slide-in-from-bottom-4">
            <div className="flex flex-col mb-6">
                 <h3 className="text-lg font-semibold text-content tracking-tight mb-1">Income vs Expenses</h3>
                 <span className="text-sm font-semibold text-zinc-500">{metrics.chartInsightStr}</span>
            </div>
            <div className="h-[280px] w-full mt-auto">
              <ResponsiveContainer width="100%" height="100%">
                {metrics.chartData.length > 0 ? (
                   <BarChart data={metrics.chartData} margin={{ top: 10, right: 10, left: -20, bottom: 0 }} barGap={4}>
                     <defs>
                       <linearGradient id="colorIncome" x1="0" y1="0" x2="0" y2="1">
                         <stop offset="0%" stopColor="#34d399" />
                         <stop offset="100%" stopColor="#059669" />
                       </linearGradient>
                       <linearGradient id="colorExpense" x1="0" y1="0" x2="0" y2="1">
                         <stop offset="0%" stopColor="#fb7185" />
                         <stop offset="100%" stopColor="#e11d48" />
                       </linearGradient>
                     </defs>
                     <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#52525b" opacity={0.15} />
                     <XAxis dataKey="name" axisLine={false} tickLine={false} dy={10} tick={{fill: '#71717a', fontSize: 11, fontWeight: 600}} />
                     <YAxis axisLine={false} tickLine={false} dx={-5} tickFormatter={(v) => `$${v >= 1000 ? (v/1000).toFixed(0)+'k' : v}`} tick={{fill: '#71717a', fontSize: 11, fontWeight: 600}} />
                     <Tooltip content={<CustomTooltip />} cursor={{ fill: 'var(--color-root-input)', opacity: 0.6 }} />
                     <Bar dataKey="income" name="Income" fill="url(#colorIncome)" radius={[4, 4, 0, 0]} maxBarSize={40} />
                     <Bar dataKey="expense" name="Expense" fill="url(#colorExpense)" radius={[4, 4, 0, 0]} maxBarSize={40} />
                   </BarChart>
                ) : (
                   <div className="w-full h-full flex items-center justify-center text-zinc-500 text-sm font-semibold">No data for selected period</div>
                )}
              </ResponsiveContainer>
            </div>
          </div>

          <div className="bg-root-card border border-root-border rounded-2xl p-5 sm:p-6 shadow-sm backdrop-blur-lg flex flex-col animate-in fade-in slide-in-from-bottom-4">
            <div className="flex flex-col mb-6">
                 <h3 className="text-lg font-semibold text-content tracking-tight mb-1">Top Categories</h3>
                 <span className="text-sm font-semibold text-zinc-500">{metrics.categoryInsightStr}</span>
            </div>
            <div className="h-[280px] w-full mt-auto">
              <ResponsiveContainer width="100%" height="100%">
                {metrics.top5.length > 0 ? (
                   <BarChart data={metrics.top5} layout="vertical" margin={{ top: 10, right: 30, left: 25, bottom: 0 }} barSize={20}>
                     <defs>
                       <linearGradient id="colorTop" x1="0" y1="0" x2="1" y2="0">
                         <stop offset="0%" stopColor="#818cf8" />
                         <stop offset="100%" stopColor="#4f46e5" />
                       </linearGradient>
                       <linearGradient id="colorNeutral" x1="0" y1="0" x2="1" y2="0">
                         <stop offset="0%" stopColor="#a1a1aa" />
                         <stop offset="100%" stopColor="#52525b" />
                       </linearGradient>
                     </defs>
                     <CartesianGrid strokeDasharray="3 3" horizontal={true} vertical={false} stroke="#52525b" opacity={0.15} />
                     <XAxis type="number" hide />
                     <YAxis dataKey="name" type="category" axisLine={false} tickLine={false} tick={{fill: '#71717a', fontSize: 11, fontWeight: 600}} width={90} />
                     <Tooltip
                        cursor={{ fill: 'var(--color-root-input)', opacity: 0.6 }}
                        content={({ active, payload }) => {
                          if (!active || !payload?.length) return null;
                          return (
                            <div className="bg-root-surface border border-root-border rounded-xl p-3 shadow-xl z-50 relative">
                              <p className="font-bold text-content text-sm mb-1">{payload[0].payload.name}</p>
                              <div className="flex flex-col gap-1 text-sm font-semibold">
                                <span className="text-finance-expense">{formatCurrency(Number(payload[0].value) || 0)}</span>
                                <span className="text-zinc-500 text-xs">{payload[0].payload.percentage}% of expenses</span>
                              </div>
                            </div>
                          );
                        }}
                     />
                     <Bar dataKey="val" radius={[0, 4, 4, 0]} background={<CustomBarBackground />}>
                       {metrics.top5.map((entry: any, index: number) => (
                         <Cell key={`cell-${index}`} fill={entry.fill} />
                       ))}
                     </Bar>
                   </BarChart>
                ) : (
                   <div className="w-full h-full flex items-center justify-center text-zinc-500 text-sm font-semibold">No expenses found</div>
                )}
              </ResponsiveContainer>
            </div>
          </div>
      </div>
    </div>
  );
}
