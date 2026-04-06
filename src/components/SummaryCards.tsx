import { getDashboardStats, formatCurrency } from '../utils/helpers';
import { Wallet, TrendingUp, TrendingDown, PiggyBank } from 'lucide-react';
import { Transaction } from '../data/mockData';

export default function SummaryCards({ transactions, label }: { transactions: Transaction[], label?: string }) {
  const stats = getDashboardStats(transactions);

  const cards = [
    { label: 'Total Balance', value: formatCurrency(stats.balance), icon: Wallet, color: 'text-brand', bg: 'bg-brand/15', edge: 'bg-brand' },
    { label: 'Total Income', value: formatCurrency(stats.income), icon: TrendingUp, color: 'text-finance-income', bg: 'bg-finance-income/15', edge: 'bg-finance-income' },
    { label: 'Total Expenses', value: formatCurrency(stats.expenses), icon: TrendingDown, color: 'text-finance-expense', bg: 'bg-finance-expense/15', edge: 'bg-finance-expense' },
    { label: 'Savings Rate', value: `${stats.savingsRate}%`, icon: PiggyBank, color: 'text-finance-warning', bg: 'bg-finance-warning/15', edge: 'bg-finance-warning' },
  ];

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
      {cards.map((card, i) => {
        const Icon = card.icon;
        return (
          <div
            key={i}
            className="surface-card motion-rise relative flex flex-col gap-4 rounded-2xl border border-root-border bg-root-card p-5 shadow-sm transition-all duration-300 hover:z-10 hover:-translate-y-1 hover:shadow-xl group"
            style={{ animationDelay: `${i * 70}ms` }}
          >
            <div className={`absolute top-0 left-0 right-0 h-1 ${card.edge} opacity-80 rounded-t-2xl`}></div>

            <div className="flex items-center justify-between mt-1 pt-1">
              <span className="text-[11px] font-bold uppercase tracking-widest text-zinc-500">{card.label}</span>
              <div className={`flex items-center justify-center w-8 h-8 rounded-lg ${card.bg} ${card.color} shadow-[inset_0_1px_2px_rgba(0,0,0,0.1)]`}>
                <Icon size={18} />
              </div>
            </div>

            <div>
              <div className={`text-2xl font-extrabold tracking-tighter mb-0.5 break-all ${card.color === 'text-brand' || card.color === 'text-finance-warning' ? 'text-content' : card.color}`}>
                {card.value}
              </div>
              {label && <p className="text-xs font-semibold text-zinc-500">{label}</p>}
            </div>
          </div>
        );
      })}
    </div>
  );
}
