import { PieChart, Pie, Cell, ResponsiveContainer, Tooltip } from 'recharts';
import { useApp } from '../context/AppContext';
import { getCategoryTotals, formatCurrency } from '../utils/helpers';
import { CATEGORY_COLORS, CATEGORY_ICONS } from '../data/mockData';

export default function SpendingPieChart() {
  const { state } = useApp();
  const totals = getCategoryTotals(state.transactions);
  const total = totals.reduce((s, [, v]) => s + v, 0);

  const data = totals.slice(0, 7).map(([name, value]) => ({
    name,
    value,
    color: CATEGORY_COLORS[name] || '#64748b',
    icon: CATEGORY_ICONS[name] || '📦',
    pct: ((value / total) * 100).toFixed(1),
  }));

  const CustomTooltip = ({ active, payload }) => {
    if (!active || !payload?.length) return null;
    const d = payload[0].payload;
    return (
      <div className="bg-root-surface border border-root-border rounded-xl p-3 shadow-xl">
        <p className="font-semibold mb-1 text-white">{d.icon} {d.name}</p>
        <p className="text-sm font-medium text-zinc-400">{formatCurrency(d.value)} ({d.pct}%)</p>
      </div>
    );
  };

  return (
    <div className="bg-root-card border border-root-border rounded-2xl p-5 md:p-6 shadow-sm">
      <div className="flex items-center justify-between mb-5">
        <div>
          <h3 className="text-lg font-semibold text-white tracking-tight">Spending Breakdown</h3>
          <div className="flex items-center gap-2 mt-0.5">
            <span className="text-xs text-zinc-500 font-medium">By category</span>
            <span className="text-[10px] text-zinc-600 font-bold uppercase tracking-widest">•</span>
            <span className="text-xs text-brand font-bold">{formatCurrency(total)} total</span>
          </div>
        </div>
      </div>
      
      <div className="flex flex-col sm:flex-row items-center gap-6">
        <div className="w-full sm:w-1/2 h-[240px]">
          <ResponsiveContainer width="100%" height="100%">
            <PieChart>
              <Pie
                data={data}
                cx="50%" cy="50%"
                innerRadius={0} 
                outerRadius={95}
                paddingAngle={0}
                dataKey="value"
                stroke="none"
              >
                {data.map((entry, i) => <Cell key={i} fill={entry.color} />)}
              </Pie>
              <Tooltip content={<CustomTooltip />} />
            </PieChart>
          </ResponsiveContainer>
        </div>
        
        <div className="flex-1 w-full grid grid-cols-2 sm:flex sm:flex-col gap-2">
          {data.map((d) => (
            <div key={d.name} className="flex items-center gap-3">
              <span className="w-2.5 h-2.5 rounded-full shrink-0" style={{ background: d.color }} />
              <span className="flex-1 text-sm text-zinc-400 truncate" title={d.name}>{d.icon} {d.name}</span>
              <span className="text-sm font-bold text-white tabular-nums">{d.pct}%</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
