import { useState } from 'react';
import { PieChart, Pie, Cell, ResponsiveContainer, Tooltip, Sector } from 'recharts';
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
        outerRadius={outerRadius + 4}
        startAngle={startAngle}
        endAngle={endAngle}
        fill={fill}
        cornerRadius={cornerRadius}
      />
      <Sector
        cx={cx}
        cy={cy}
        innerRadius={innerRadius - 3}
        outerRadius={outerRadius + 8}
        startAngle={startAngle}
        endAngle={endAngle}
        fill={fill}
        opacity={0.15}
        cornerRadius={cornerRadius}
      />
    </g>
  );
};

export default function SpendingPieChart({ transactions }: { transactions: Transaction[] }) {
  const [activeIndex, setActiveIndex] = useState<number>(-1);
  const totals = getCategoryTotals(transactions);
  const total = totals.reduce((s, [, v]) => s + v, 0);

  const data = totals.slice(0, 6).map(([name, value]) => ({
    name,
    value,
    color: CATEGORY_COLORS[name] || '#64748b',
    pct: ((value / total) * 100).toFixed(1),
  }));

  const CustomTooltip = ({ active, payload }: any) => {
    if (!active || !payload?.length) return null;
    const d = payload[0].payload;
    return (
      <div className="bg-root-surface/95 backdrop-blur-md border border-root-border rounded-xl p-3 shadow-lg flex flex-col gap-1 min-w-[150px] animate-in fade-in zoom-in-95 duration-200">
        <div className="flex items-center gap-2 mb-1.5">
          <div className="w-2.5 h-2.5 rounded-full shadow-sm" style={{ backgroundColor: d.color }}></div>
          <span className="font-bold text-[10px] uppercase tracking-wider text-zinc-400">{d.name}</span>
        </div>
        <div className="flex items-center justify-between">
           <span className="text-[13px] font-bold text-content tracking-tight">{formatCurrency(d.value)}</span>
           <span className="text-[11px] font-bold text-zinc-500 tabular-nums">{d.pct}%</span>
        </div>
      </div>
    );
  };

  return (
    <div className="bg-root-card border border-root-border rounded-2xl p-5 shadow-sm flex flex-col h-full">
      <div className="flex items-center justify-between mb-4">
        <div>
          <h3 className="text-[15px] font-bold text-content tracking-tight">Spending Breakdown</h3>
          <div className="flex items-center gap-2 mt-0.5">
            <span className="text-[11px] text-zinc-500 font-medium">By category</span>
            <span className="text-[8px] text-zinc-600 font-bold uppercase tracking-widest">•</span>
            <span className="text-[11px] text-brand font-bold">{formatCurrency(total)} total</span>
          </div>
        </div>
      </div>
      
      {total > 0 ? (
        <div className="flex flex-col sm:flex-row items-center gap-4 flex-1">
          <div className="w-full sm:w-[45%] h-[200px]">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart margin={{ top: 0, right: 0, bottom: 0, left: 0 }}>
                {/* @ts-ignore activeIndex is valid here for recharts component */}
                <Pie
                  data={data}
                  cx="50%" cy="50%"
                  innerRadius={50} 
                  outerRadius={72}
                  paddingAngle={3}
                  cornerRadius={4}
                  dataKey="value"
                  stroke="none"
                  activeIndex={activeIndex}
                  activeShape={renderActiveShape}
                  onMouseEnter={(_, index) => setActiveIndex(index)}
                  onMouseLeave={() => setActiveIndex(-1)}
                >
                  {data.map((entry, i) => (
                    <Cell 
                       key={i} 
                       fill={entry.color} 
                       style={{ transition: 'all 0.3s ease', cursor: 'pointer', filter: activeIndex === i ? `drop-shadow(0 0 6px ${entry.color}50)` : 'none' }} 
                    />
                  ))}
                </Pie>
                <Tooltip content={<CustomTooltip />} />
              </PieChart>
            </ResponsiveContainer>
          </div>
          
          <div className="flex-1 w-full flex flex-col gap-1.5 py-2">
            {data.map((d, i) => (
              <div 
                 key={d.name} 
                 className={`flex items-center justify-between px-3 py-1.5 rounded-lg transition-all duration-200 cursor-pointer ${
                  activeIndex === i ? 'bg-root-input border-root-border shadow-sm scale-[1.01]' : 'hover:bg-root-input/30 border-transparent'
                 } border`}
                 onMouseEnter={() => setActiveIndex(i)}
                 onMouseLeave={() => setActiveIndex(-1)}
              >
                <div className="flex items-center gap-3 min-w-0">
                   <div 
                      className="w-2 h-2 rounded-full shrink-0 shadow-sm" 
                      style={{ backgroundColor: d.color }}
                   ></div>
                   <span className="text-[13px] font-medium text-content truncate tracking-tight">{d.name}</span>
                </div>
                <div className="flex items-center gap-3 shrink-0">
                   <span className="text-[11px] font-bold text-zinc-500 tabular-nums">{d.pct}%</span>
                   <span className="text-[13px] font-semibold text-content tracking-tight tabular-nums w-[60px] text-right">{formatCurrency(d.value)}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      ) : (
        <div className="flex-1 flex flex-col items-center justify-center min-h-[200px] text-zinc-400">
           <p className="text-sm font-medium">No expenses recorded for this period</p>
        </div>
      )}
    </div>
  );
}
