import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';
import { useApp } from '../context/AppContext';
import { getLastNMonths, getMonthStats, getMonthLabel, formatCurrency } from '../utils/helpers';

export default function BalanceTrendChart() {
  const { state } = useApp();
  const months = getLastNMonths(6);

  const firstMonth = months[0]; // e.g., "2025-10"
  let initialBalance = state.transactions
    .filter(t => t.date < `${firstMonth}-01`)
    .reduce((s, t) => s + (t.type === 'income' ? t.amount : -t.amount), 0);

  let runningBalance = initialBalance;
  const data = months.map((monthKey) => {
    const stats = getMonthStats(state.transactions, monthKey);
    runningBalance += stats.net;
    const [y, m] = monthKey.split('-');
    return {
      month: getMonthLabel(Number(y), Number(m)),
      balance: runningBalance,
      income: stats.income,
      expenses: stats.expenses,
    };
  });

  const CustomTooltip = ({ active, payload, label }) => {
    if (!active || !payload?.length) return null;
    return (
      <div className="bg-root-surface rounded-xl p-3.5 shadow-2xl">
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
    <div className="bg-root-card rounded-2xl p-5 md:p-6 shadow-sm">
      <div className="flex items-center justify-between mb-5">
        <div>
          <h3 className="text-lg font-semibold text-white tracking-tight">Balance Trend</h3>
          <span className="text-xs text-zinc-500 font-medium">Net balance over last 6 months</span>
        </div>
      </div>
      <div className="h-[280px]">
        <ResponsiveContainer width="100%" height="100%">
          <AreaChart data={data} margin={{ top: 5, right: 10, left: 0, bottom: 5 }}>
            <defs>
              <linearGradient id="balanceGradient" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#f43f5e" stopOpacity={0.25} />
                <stop offset="100%" stopColor="#f43f5e" stopOpacity={0} />
              </linearGradient>
              <linearGradient id="incomeGradient" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#34d399" stopOpacity={0.15} />
                <stop offset="100%" stopColor="#34d399" stopOpacity={0} />
              </linearGradient>
            </defs>
            <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.05)" vertical={false} />
            <XAxis dataKey="month" axisLine={false} tickLine={false} dy={10} tick={{fill: '#52525b', fontSize: 11}} />
            <YAxis axisLine={false} tickLine={false} dx={-5} tickFormatter={(v) => `$${(v / 1000).toFixed(0)}k`} tick={{fill: '#52525b', fontSize: 11}} />
            <Tooltip content={<CustomTooltip />} />
            <Area type="monotone" dataKey="balance" stroke="#f43f5e" strokeWidth={3} fill="url(#balanceGradient)" name="Balance" dot={{ r: 3, fill: '#f43f5e', strokeWidth: 0 }} activeDot={{ r: 5, stroke: '#f43f5e', strokeWidth: 2, fill: '#fff' }} />
            <Area type="monotone" dataKey="income" stroke="#34d399" strokeWidth={1.5} fill="url(#incomeGradient)" name="Income" dot={false} strokeDasharray="4 4" />
          </AreaChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
}
