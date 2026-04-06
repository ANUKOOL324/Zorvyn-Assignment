import { useMemo, useState } from 'react';
import { PieChart, Pie, Cell, ResponsiveContainer, Tooltip, Sector } from 'recharts';
import { ArrowUpRight, Target } from 'lucide-react';
import { getCategoryTotals, formatCurrency } from '../utils/helpers';
import { CATEGORY_COLORS, Transaction } from '../data/mockData';

const renderActiveShape = (props: any) => {
  const { cx, cy, innerRadius, outerRadius, startAngle, endAngle, fill, cornerRadius } = props;
  return (
    <g>
      <Sector
        cx={cx}
        cy={cy}
        innerRadius={innerRadius}
        outerRadius={outerRadius + 5}
        startAngle={startAngle}
        endAngle={endAngle}
        fill={fill}
        cornerRadius={cornerRadius}
      />
      <Sector
        cx={cx}
        cy={cy}
        innerRadius={innerRadius - 4}
        outerRadius={outerRadius + 10}
        startAngle={startAngle}
        endAngle={endAngle}
        fill={fill}
        opacity={0.14}
        cornerRadius={cornerRadius}
      />
    </g>
  );
};

const ActivePie = Pie as any;

export default function SpendingPieChart({ transactions }: { transactions: Transaction[] }) {
  const [activeIndex, setActiveIndex] = useState<number>(0);
  const totals = getCategoryTotals(transactions);
  const total = totals.reduce((sum, [, value]) => sum + value, 0);

  const data = useMemo(() => {
    const top = totals.slice(0, 5).map(([name, value]) => ({
      name,
      value,
      color: CATEGORY_COLORS[name] || '#64748b',
      pct: total > 0 ? (value / total) * 100 : 0,
    }));

    const remaining = totals.slice(5).reduce((sum, [, value]) => sum + value, 0);
    if (remaining > 0) {
      top.push({
        name: 'Other',
        value: remaining,
        color: '#94a3b8',
        pct: (remaining / total) * 100,
      });
    }

    return top;
  }, [totals, total]);

  const selected = data[activeIndex] ?? data[0];
  const topCategory = data[0];
  const topThreePct = data.slice(0, 3).reduce((sum, item) => sum + item.pct, 0);
  const insight = topCategory
    ? `${topCategory.name} leads spending at ${topCategory.pct.toFixed(0)}% of this period.`
    : 'No category pressure yet.';

  const CustomTooltip = ({ active, payload }: any) => {
    if (!active || !payload?.length) return null;
    const item = payload[0].payload;
    return (
      <div className="min-w-[170px] rounded-xl border border-root-border/70 bg-root-card/90 p-3.5 shadow-xl backdrop-blur-lg animate-in fade-in zoom-in-95 duration-200">
        <div className="mb-2.5 flex items-center gap-2">
          <div className="h-2.5 w-2.5 rounded-full shadow-sm" style={{ backgroundColor: item.color }} />
          <span className="text-sm font-bold tracking-tight text-content">{item.name}</span>
        </div>
        <div className="flex items-center justify-between gap-4">
          <span className="text-[1.05rem] font-black tracking-tight text-content">{formatCurrency(item.value)}</span>
          <span className="text-sm font-bold tabular-nums text-zinc-400">{item.pct.toFixed(1)}%</span>
        </div>
      </div>
    );
  };

  return (
    <div className="surface-card motion-rise flex h-full flex-col overflow-hidden rounded-2xl border border-root-border bg-root-card p-5 shadow-sm">
      <div className="mb-5 flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
        <div>
          <div className="mb-2 inline-flex items-center gap-2 rounded-full border border-brand/20 bg-brand/10 px-3 py-1 text-[10px] font-black uppercase tracking-[0.18em] text-brand">
            Spending map
          </div>
          <h3 className="text-lg font-black tracking-tight text-content">Spending Breakdown</h3>
          <p className="mt-1 max-w-sm text-sm font-medium leading-5 text-zinc-500">{insight}</p>
        </div>
        <div className="grid grid-cols-2 gap-2 sm:min-w-[210px]">
          <div className="rounded-xl border border-root-border bg-root-input p-3">
            <span className="text-[10px] font-black uppercase tracking-[0.16em] text-zinc-500">Total</span>
            <p className="mt-1 text-base font-black tracking-tight text-content">{formatCurrency(total)}</p>
          </div>
          <div className="rounded-xl border border-root-border bg-root-input p-3">
            <span className="text-[10px] font-black uppercase tracking-[0.16em] text-zinc-500">Top 3</span>
            <p className="mt-1 text-base font-black tracking-tight text-brand">{topThreePct.toFixed(0)}%</p>
          </div>
        </div>
      </div>

      {total > 0 ? (
        <div className="grid flex-1 grid-cols-1 gap-5 xl:grid-cols-[0.92fr_1.08fr]">
          <div className="relative mx-auto h-[240px] w-full max-w-[280px]">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart margin={{ top: 6, right: 6, bottom: 6, left: 6 }}>
                <ActivePie
                  data={data}
                  cx="50%"
                  cy="50%"
                  innerRadius={60}
                  outerRadius={84}
                  paddingAngle={4}
                  cornerRadius={6}
                  dataKey="value"
                  stroke="var(--bg-card)"
                  strokeWidth={3}
                  activeIndex={activeIndex}
                  activeShape={renderActiveShape}
                  onMouseEnter={(_, index) => setActiveIndex(index)}
                >
                  {data.map((entry, index) => (
                    <Cell
                      key={entry.name}
                      fill={entry.color}
                      style={{
                        cursor: 'pointer',
                        filter: activeIndex === index ? `drop-shadow(0 0 10px ${entry.color}66)` : 'none',
                        transition: 'filter 0.25s ease',
                      }}
                    />
                  ))}
                </ActivePie>
                <Tooltip
                  cursor={false}
                  wrapperStyle={{ zIndex: 30, outline: 'none' }}
                  contentStyle={{ background: 'transparent', border: 'none', boxShadow: 'none', padding: 0 }}
                  content={<CustomTooltip />}
                />
              </PieChart>
            </ResponsiveContainer>
            <div className="pointer-events-none absolute inset-0 flex items-center justify-center">
              <div className="text-center">
                <div className="mx-auto mb-2 flex h-9 w-9 items-center justify-center rounded-xl border border-root-border/70 bg-root-card/80 text-brand shadow-sm backdrop-blur-md">
                  <Target className="h-4 w-4" />
                </div>
                <p className="max-w-[120px] truncate text-sm font-black tracking-tight text-content">{selected?.name}</p>
                <p className="mt-0.5 text-xs font-bold tabular-nums text-zinc-500">{selected?.pct.toFixed(1)}%</p>
              </div>
            </div>
          </div>

          <div className="flex min-w-0 flex-col gap-2.5">
            {data.map((item, index) => (
              <button
                key={item.name}
                type="button"
                className={`group rounded-xl border p-3 text-left transition-all duration-200 ${
                  activeIndex === index
                    ? 'border-brand/30 bg-brand/10 shadow-sm'
                    : 'border-root-border bg-root-input/60 hover:border-root-border-hover hover:bg-root-input'
                }`}
                onMouseEnter={() => setActiveIndex(index)}
                onFocus={() => setActiveIndex(index)}
              >
                <div className="mb-2 flex items-center justify-between gap-3">
                  <div className="flex min-w-0 items-center gap-3">
                    <span className="h-2.5 w-2.5 shrink-0 rounded-full shadow-sm" style={{ backgroundColor: item.color }} />
                    <span className="truncate text-sm font-bold tracking-tight text-content">{item.name}</span>
                  </div>
                  <div className="flex shrink-0 items-center gap-2 text-sm font-black tabular-nums text-content">
                    {formatCurrency(item.value)}
                    {activeIndex === index && <ArrowUpRight className="h-3.5 w-3.5 text-brand" />}
                  </div>
                </div>
                <div className="flex items-center gap-3">
                  <div className="h-2 flex-1 overflow-hidden rounded-full bg-root-surface">
                    <div
                      className="h-full rounded-full transition-all duration-500"
                      style={{ width: `${Math.max(item.pct, 4)}%`, backgroundColor: item.color }}
                    />
                  </div>
                  <span className="w-12 text-right text-xs font-black tabular-nums text-zinc-500">{item.pct.toFixed(1)}%</span>
                </div>
              </button>
            ))}
          </div>
        </div>
      ) : (
        <div className="flex min-h-[260px] flex-1 flex-col items-center justify-center rounded-2xl border border-dashed border-root-border bg-root-input/60 p-6 text-center text-zinc-400">
          <Target className="mb-3 h-8 w-8 text-brand" />
          <p className="text-sm font-bold text-content">No expenses recorded for this period</p>
          <p className="mt-1 max-w-xs text-sm font-medium text-zinc-500">Add spending data to unlock category pressure and concentration insights.</p>
        </div>
      )}
    </div>
  );
}
