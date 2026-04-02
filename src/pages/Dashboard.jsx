import SummaryCards from '../components/SummaryCards';
import BalanceTrendChart from '../components/BalanceTrendChart';
import SpendingPieChart from '../components/SpendingPieChart';
import { useApp } from '../context/AppContext';
import { CATEGORY_ICONS } from '../data/mockData';
import { formatCurrency, formatDateShort } from '../utils/helpers';

export default function Dashboard() {
  const { state } = useApp();
  const recentTransactions = [...state.transactions].sort((a, b) => new Date(b.date) - new Date(a.date)).slice(0, 5);

  return (
    <div className="flex flex-col gap-6 animate-in slide-in-from-bottom-4 duration-500 fade-in">
      <SummaryCards />
      
      <div className="grid grid-cols-1 lg:grid-cols-[1.6fr_1fr] gap-6">
        <BalanceTrendChart />
        <SpendingPieChart />
      </div>

      <div className="bg-root-card border border-root-border rounded-2xl p-6 shadow-sm">
        <div className="flex items-center justify-between mb-5">
          <h3 className="text-lg font-semibold text-white tracking-tight">Recent Transactions</h3>
        </div>
        <div className="flex flex-col">
          {recentTransactions.map((tx, index) => (
            <div key={tx.id} className={`flex items-center py-4 ${index !== recentTransactions.length - 1 ? 'border-b border-root-border' : ''}`}>
              <div className="flex items-center justify-center w-10 h-10 rounded-xl bg-root-input text-lg shrink-0 shadow-inner">
                {CATEGORY_ICONS[tx.category] || '📦'}
              </div>
              <div className="flex-1 ml-4">
                <div className="font-medium text-zinc-200">{tx.description}</div>
                <div className="text-xs text-zinc-500 font-medium tracking-wide mt-0.5">{formatDateShort(tx.date)} &bull; {tx.category}</div>
              </div>
              <div className={`font-bold tabular-nums tracking-tight ${tx.type === 'income' ? 'text-finance-income' : 'text-finance-expense'}`}>
                {tx.type === 'income' ? '+' : '-'}{formatCurrency(tx.amount)}
              </div>
            </div>
          ))}
          {recentTransactions.length === 0 && (
            <p className="text-zinc-500 text-center py-6">No recent transactions.</p>
          )}
        </div>
      </div>
    </div>
  );
}
