import { useMemo, useState } from 'react';
import { ComposedChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Line } from 'recharts';
import { useApp } from '../context/AppContext';
import { formatCurrency, TimeRange, generateBuckets } from '../utils/helpers';
import { TrendingUp, TrendingDown } from 'lucide-react';
import { Transaction } from '../data/mockData';

interface Props {
  transactions: Transaction[];
  timeRange: TimeRange;
  startDate: Date;
  endDate: Date;
}

export default function BalanceTrendChart({ transactions, timeRange, startDate, endDate }: Props) {
  const { state } = useApp();
  const [activeMetrics, setActiveMetrics] = useState({
    balance: true,
    income: true,
    expenses: true,
  });

  const { chartData, currentNet, pctChange } = useMemo(() => {
    let grouping: 'day' | 'month' = 'day';
    if (timeRange === '3M' || timeRange === '6M' || timeRange === '1Y' || timeRange === 'ALL') {
      grouping = 'month';
    } else if (timeRange === 'CUSTOM') {
      const daysDiff = (endDate.getTime() - startDate.getTime()) / (1000 * 60 * 60 * 24);
      if (daysDiff > 60) grouping = 'month';
    }

    const buckets = generateBuckets(startDate, endDate, grouping);
    if (!buckets.length) return { chartData: [], currentNet: 0, pctChange: 0 };

    const firstDateStr = startDate.toISOString().split('T')[0];
    let runningBalance = state.transactions
      .filter(t => t.date < firstDateStr)
      .reduce((s, t) => s + (t.type === 'income' ? t.amount : -t.amount), 0);

    const data = buckets.map(b => {
      const filtered = grouping === 'day' 
          ? transactions.filter(t => t.date === b.key)
          : transactions.filter(t => t.date.startsWith(b.key));

      const income = filtered.filter(t => t.type === 'income').reduce((s, t) => s + t.amount, 0);
      const expenses = filtered.filter(t => t.type === 'expense').reduce((s, t) => s + t.amount, 0);
      const net = income - expenses;
      runningBalance += net;

      return {
        label: b.label,
        balance: runningBalance,
        income,
        expenses,
        net
      };
    });

    const cNet = data.reduce((s, d) => s + d.net, 0);

    let pNet = 0;
    if (timeRange !== 'ALL') {
      const prevDateEnd = new Date(startDate);
      prevDateEnd.setDate(prevDateEnd.getDate() - 1);
      const prevDateEndStr = prevDateEnd.toISOString().split('T')[0];

      let prevDateStart = new Date(startDate);
      if (grouping === 'day') {
         const daysDiff = Math.abs(Math.round((endDate.getTime() - startDate.getTime()) / (1000 * 60 * 60 * 24))) + 1;
         prevDateStart.setDate(prevDateStart.getDate() - daysDiff);
      } else {
         const monthsDiff = (endDate.getFullYear() - startDate.getFullYear()) * 12 + (endDate.getMonth() - startDate.getMonth()) + 1;
         prevDateStart.setMonth(prevDateStart.getMonth() - monthsDiff);
      }
      const prevDateStartStr = prevDateStart.toISOString().split('T')[0];

      pNet = state.transactions
        .filter(t => t.date >= prevDateStartStr && t.date <= prevDateEndStr)
        .reduce((s, t) => s + (t.type === 'income' ? t.amount : -t.amount), 0);
    }
    const pChange = pNet !== 0 ? ((cNet - pNet) / Math.abs(pNet)) * 100 : 0;

    return { chartData: data, currentNet: cNet, pctChange: pChange };
  }, [transactions, timeRange, startDate, endDate, state.transactions]);

  const CustomTooltip = ({ active, payload, label }: any) => {
    if (!active || !payload?.length) return null;
    return (
      <div className="bg-root-surface/90 backdrop-blur-md border border-root-border rounded-xl p-3.5 shadow-lg min-w-[180px] animate-in fade-in zoom-in-95 duration-200">
        <p className="text-[10px] font-bold uppercase tracking-widest text-zinc-400 mb-3">{label}</p>
        <div className="flex flex-col gap-2">
          {payload.map((p: any, i: number) => (
            <div key={i} className="flex items-center justify-between text-sm">
              <div className="flex items-center gap-2">
                <div className="w-1.5 h-1.5 rounded-full" style={{ backgroundColor: p.color }}></div>
                <span className="font-medium text-zinc-500 capitalize">{p.name}</span>
              </div>
              <span className="font-semibold tabular-nums text-content tracking-tight">
                {formatCurrency(p.value)}
              </span>
            </div>
          ))}
        </div>
      </div>
    );
  };

  const CustomCursor = (props: any) => {
    const { points, height } = props;
    if (!points || !points.length) return null;
    const { x } = points[0];
    return (
      <line 
        x1={x} y1={0} 
        x2={x} y2={height + 20} 
        stroke="#71717a" 
        strokeWidth={1} 
        strokeDasharray="4 4"
        opacity={0.5}
      />
    );
  };

  const dynamicBg = useMemo(() => {
    const activeKeys = Object.entries(activeMetrics).filter(([_, v]) => v).map(([k]) => k);
    
    if (activeKeys.length === 1) {
      const key = activeKeys[0];
      if (key === 'balance') return { backgroundColor: 'rgba(59, 130, 246, 0.04)', borderColor: 'rgba(59, 130, 246, 0.15)' };
      if (key === 'income') return { backgroundColor: 'rgba(16, 185, 129, 0.04)', borderColor: 'rgba(16, 185, 129, 0.15)' };
      if (key === 'expenses') return { backgroundColor: 'rgba(244, 63, 94, 0.04)', borderColor: 'rgba(244, 63, 94, 0.15)' };
    }

    if (activeKeys.length === 2 && activeMetrics.income && activeMetrics.expenses) {
      return { 
        background: 'linear-gradient(135deg, rgba(16, 185, 129, 0.03) 0%, rgba(244, 63, 94, 0.03) 100%)', 
        borderColor: 'rgba(120, 120, 120, 0.12)' 
      };
    }

    if (activeKeys.length === 3) {
      return {
        background: 'linear-gradient(135deg, rgba(59, 130, 246, 0.02) 0%, rgba(16, 185, 129, 0.02) 50%, rgba(244, 63, 94, 0.02) 100%)',
        borderColor: 'rgba(120, 120, 120, 0.12)'
      };
    }

    return {};
  }, [activeMetrics]);

  return (
    <div 
      className="bg-root-card border border-root-border rounded-2xl p-6 shadow-sm flex flex-col h-full transition-all duration-500 ease-in-out"
      style={dynamicBg}
    >
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-4">
        <div>
          <div className="flex items-center gap-3 mb-1">
            <h3 className="text-xl font-bold text-content tracking-tight">Balance Trend</h3>
            {timeRange !== 'ALL' && (
              <div className={`flex items-center gap-1 text-xs font-bold px-2 py-0.5 rounded-full ${pctChange >= 0 ? 'bg-emerald-500/10 text-emerald-500' : 'bg-brand/10 text-brand'}`}>
                {pctChange >= 0 ? <TrendingUp size={12} /> : <TrendingDown size={12} />}
                <span>{pctChange > 0 ? '+' : ''}{pctChange.toFixed(1)}% vs last period</span>
              </div>
            )}
          </div>
        </div>

        <div className="flex items-center gap-2 p-1 bg-root-surface/50 rounded-xl border border-root-border/40 self-start sm:self-auto shadow-inner">
          {[
            { id: 'balance', label: 'Balance', color: '#3b82f6', activeColor: 'bg-blue-500/10 text-blue-500 border-blue-500/20' },
            { id: 'income', label: 'Income', color: '#10b981', activeColor: 'bg-emerald-500/10 text-emerald-500 border-emerald-500/20' },
            { id: 'expenses', label: 'Expense', color: '#f43f5e', activeColor: 'bg-brand/10 text-brand border-brand/20' },
          ].map((m) => (
            <button
              key={m.id}
              onClick={() => setActiveMetrics(prev => ({ ...prev, [m.id]: !prev[m.id as keyof typeof activeMetrics] }))}
              className={`
                flex items-center gap-2 px-3 py-1.5 rounded-lg text-xs font-bold transition-all duration-200 border border-transparent
                ${activeMetrics[m.id as keyof typeof activeMetrics] 
                  ? `${m.activeColor} shadow-sm` 
                  : 'text-zinc-400 hover:bg-zinc-100/5 hover:text-zinc-500'}
              `}
            >
              <div 
                className="w-2 h-2 rounded-full shadow-[0_0_8px_rgba(0,0,0,0.1)] transition-transform duration-300" 
                style={{ 
                  backgroundColor: m.color,
                  transform: activeMetrics[m.id as keyof typeof activeMetrics] ? 'scale(1.2)' : 'scale(1)',
                  boxShadow: activeMetrics[m.id as keyof typeof activeMetrics] ? `0 0 10px ${m.color}66` : 'none'
                }} 
              />
              {m.label}
            </button>
          ))}
        </div>
      </div>
      
      {chartData.length === 0 ? (
        <div className="flex-1 flex flex-col items-center justify-center min-h-[320px] text-zinc-400">
           <p className="font-medium">No data for selected period</p>
        </div>
      ) : (
        <div className="flex-1 min-h-[320px]">
          <ResponsiveContainer width="100%" height="100%">
            <ComposedChart data={chartData} margin={{ top: 20, right: 0, left: 0, bottom: 5 }}>
              <defs>
                <linearGradient id="balanceGradient" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="#3b82f6" stopOpacity={0.12} />
                  <stop offset="100%" stopColor="#3b82f6" stopOpacity={0} />
                </linearGradient>
                <filter id="glow" x="-20%" y="-20%" width="140%" height="140%">
                  <feGaussianBlur stdDeviation="3" result="blur" />
                  <feComposite in="SourceGraphic" in2="blur" operator="over" />
                </filter>
              </defs>
              <CartesianGrid strokeDasharray="4 4" stroke="rgba(120,120,120,0.06)" vertical={false} />
              <XAxis dataKey="label" axisLine={false} tickLine={false} dy={12} tick={{fill: '#a1a1aa', fontSize: 11, fontWeight: 500}} minTickGap={20} />
              <YAxis axisLine={false} tickLine={false} dx={-10} tickFormatter={(v) => `$${(v / 1000).toFixed(0)}k`} tick={{fill: '#a1a1aa', fontSize: 11, fontWeight: 500}} />
              <Tooltip content={<CustomTooltip />} cursor={<CustomCursor />} />
              
              {activeMetrics.income && (
                <Line 
                   type="monotone" 
                   dataKey="income" 
                   name="Income" 
                   stroke="#10b981" 
                   strokeWidth={3} 
                   dot={false}
                   activeDot={{ r: 6, stroke: '#121212', strokeWidth: 2, fill: '#10b981' }}
                   animationDuration={1000}
                />
              )}
              
              {activeMetrics.expenses && (
                <Line 
                   type="monotone" 
                   dataKey="expenses" 
                   name="Expense" 
                   stroke="#f43f5e" 
                   strokeWidth={3} 
                   dot={false}
                   activeDot={{ r: 6, stroke: '#121212', strokeWidth: 2, fill: '#f43f5e' }}
                   animationDuration={1000}
                />
              )}

              {activeMetrics.balance && (
                <Area 
                   type="monotone" 
                   dataKey="balance" 
                   name="Balance" 
                   stroke="#3b82f6" 
                   strokeWidth={3} 
                   strokeLinecap="round"
                   strokeLinejoin="round"
                   fill="url(#balanceGradient)" 
                   dot={false} 
                   activeDot={{ r: 6, stroke: '#121212', strokeWidth: 2, fill: '#3b82f6', filter: 'url(#glow)' }} 
                   animationDuration={1000}
                />
              )}
            </ComposedChart>
          </ResponsiveContainer>
        </div>
      )}
    </div>
  );
}
