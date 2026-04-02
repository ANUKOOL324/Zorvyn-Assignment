import { useLocation } from 'react-router-dom';
import { useApp } from '../context/AppContext';
import { Menu, ShieldCheck, Eye } from 'lucide-react';

export default function Header() {
  const { state, dispatch } = useApp();
  const location = useLocation();

  const getPageTitle = () => {
    switch(location.pathname) {
      case '/': return { title: 'Dashboard', subtitle: 'Overview of your finances' };
      case '/transactions': return { title: 'Transactions', subtitle: 'Detailed ledger' };
      case '/insights': return { title: 'Financial Insights', subtitle: 'Spending analysis' };
      default: return { title: 'FinanceIQ', subtitle: '' };
    }
  };

  const { title, subtitle } = getPageTitle();

  return (
    <header className="flex items-center justify-between px-4 md:px-8 h-[70px] bg-root-surface/80 backdrop-blur-md sticky top-0 z-50">
      <div className="flex items-center gap-4">
        <button 
          className="md:hidden flex items-center justify-center w-10 h-10 rounded-xl bg-root-card text-zinc-400"
          onClick={() => dispatch({ type: 'TOGGLE_MOBILE_SIDEBAR', payload: true })}
        >
          <Menu size={20} />
        </button>
        <div className="flex flex-col">
          <h2 className="text-lg md:text-xl font-bold tracking-tight text-white leading-tight">{title}</h2>
          <span className="hidden sm:block text-xs md:text-sm text-zinc-500">{subtitle}</span>
        </div>
      </div>

      <div className="flex items-center gap-4">
        {/* Premium Segmented Role Toggle */}
        <div className="relative flex items-center p-1 bg-root-input border border-root-border rounded-xl">
          <div 
            className={`absolute h-[calc(100%-8px)] w-[calc(50%-4px)] bg-brand rounded-lg shadow-lg shadow-brand/20 transition-all duration-300 ease-out z-0 role-slider-active ${state.role === 'admin' ? 'translate-x-0' : 'translate-x-full'}`}
          />
          <button 
            onClick={() => dispatch({ type: 'SET_ROLE', payload: 'admin' })}
            className={`relative z-10 flex items-center gap-2 px-3 py-1.5 rounded-lg text-xs font-bold transition-colors duration-200 ${state.role === 'admin' ? 'text-white' : 'text-zinc-500 hover:text-zinc-300'}`}
          >
            <ShieldCheck size={14} strokeWidth={2.5} />
            <span className="hidden sm:inline">Admin</span>
          </button>
          <button 
            onClick={() => dispatch({ type: 'SET_ROLE', payload: 'viewer' })}
            className={`relative z-10 flex items-center gap-2 px-3 py-1.5 rounded-lg text-xs font-bold transition-colors duration-200 ${state.role === 'viewer' ? 'text-white' : 'text-zinc-500 hover:text-zinc-300'}`}
          >
            <Eye size={14} strokeWidth={2.5} />
            <span className="hidden sm:inline">Viewer</span>
          </button>
        </div>
      </div>
    </header>
  );
}
