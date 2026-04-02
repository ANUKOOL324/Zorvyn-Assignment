import { useApp } from '../context/AppContext';
import { getDashboardStats, formatCurrency } from '../utils/helpers';
import { Wallet, TrendingUp, TrendingDown, PiggyBank } from 'lucide-react';

export default function SummaryCards() {
  const { state } = useApp();
  const stats = getDashboardStats(state.transactions);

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
          <div key={i} className="relative overflow-hidden bg-root-card rounded-2xl p-6 transition-all duration-300 hover:z-10 hover:-translate-y-1 hover:shadow-xl group">
            <div className={`absolute top-0 left-0 right-0 h-1 ${card.edge} opacity-80`}></div>
            <div className="flex items-center justify-between mb-4">
              <div className={`flex items-center justify-center w-11 h-11 rounded-xl ${card.bg} ${card.color} shadow-inner`}>
                <Icon size={22} className="opacity-90" />
              </div>
            </div>
            <div className="text-xs font-semibold uppercase tracking-wider text-zinc-500 mb-1.5">{card.label}</div>
            <div className={`text-3xl font-extrabold tracking-tighter ${card.color === 'text-brand' || card.color === 'text-finance-warning' ? 'text-white' : card.color}`}>
              {card.value}
            </div>
          </div>
        );
      })}
    </div>
  );
}
