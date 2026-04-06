import { useLocation } from 'react-router-dom';
import { useApp } from '../context/AppContext';
import { Menu, ShieldCheck, Eye, Sun, Moon, Bell, User } from 'lucide-react';

const PAGE_META: Record<string, { title: string; subtitle: string }> = {
  '/dashboard': {
    title: 'Dashboard',
    subtitle: 'Overview of your finances',
  },
  '/dashboard/transactions': {
    title: 'Transactions',
    subtitle: 'Your complete financial ledger',
  },
  '/dashboard/insights': {
    title: 'Insights',
    subtitle: 'Spending analysis & trends',
  },
};

export default function Header() {
  const { state, dispatch } = useApp();
  const location = useLocation();

  const meta = PAGE_META[location.pathname] ?? {
    title: 'FinanceIQ',
    subtitle: '',
  };

  return (
    <header className="flex h-[72px] items-center justify-between gap-3 overflow-hidden px-4 md:px-8 bg-root-surface/80 backdrop-blur-xl sticky top-0 z-50 border-b border-root-border/60">
      <div className="flex min-w-0 items-center gap-3 sm:gap-4">
        <button
          className="md:hidden flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-root-card border border-root-border text-zinc-400 hover:text-content transition-colors"
          onClick={() => dispatch({ type: 'TOGGLE_MOBILE_SIDEBAR', payload: true })}
        >
          <Menu size={18} />
        </button>

        <div className="flex min-w-0 flex-col leading-none gap-1.5 translate-y-[1px]">
          <h1 className="max-w-[42vw] truncate text-[20px] sm:max-w-none sm:text-[22px] md:text-[26px] font-black tracking-tighter text-content leading-none bg-clip-text">
            {meta.title}
          </h1>
          <div className="flex items-center gap-2">
            <div className="h-[2px] w-4 bg-brand rounded-full opacity-60"></div>
            <span className="hidden sm:block text-[10px] text-zinc-500 font-black uppercase tracking-[0.2em] leading-none opacity-70">
              {meta.subtitle}
            </span>
          </div>
        </div>
      </div>

      <div className="flex shrink-0 items-center gap-1.5 sm:gap-3">
        <div className="relative flex items-center p-[3px] bg-root-input border border-root-border rounded-xl max-[380px]:hidden">
          <div
            className={`absolute h-[calc(100%-6px)] w-[calc(50%-3px)] bg-brand rounded-lg shadow-lg shadow-brand/25 transition-all duration-300 ease-out z-0 ${
              state.role === 'admin' ? 'translate-x-0' : 'translate-x-[calc(100%+3px)]'
            }`}
          />
          <button
            onClick={() => dispatch({ type: 'SET_ROLE', payload: 'admin' })}
            className={`relative z-10 flex items-center gap-1.5 px-3 py-1.5 rounded-[9px] text-[11px] font-bold tracking-wide transition-colors duration-200 ${
              state.role === 'admin' ? 'text-white' : 'text-zinc-500 hover:text-zinc-300'
            }`}
          >
            <ShieldCheck size={13} strokeWidth={2.5} />
            <span className="hidden sm:inline">Admin</span>
          </button>
          <button
            onClick={() => dispatch({ type: 'SET_ROLE', payload: 'viewer' })}
            className={`relative z-10 flex items-center gap-1.5 px-3 py-1.5 rounded-[9px] text-[11px] font-bold tracking-wide transition-colors duration-200 ${
              state.role === 'viewer' ? 'text-white' : 'text-zinc-500 hover:text-zinc-300'
            }`}
          >
            <Eye size={13} strokeWidth={2.5} />
            <span className="hidden sm:inline">Viewer</span>
          </button>
        </div>

        <button
          onClick={() => dispatch({ type: 'TOGGLE_THEME' })}
          className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-root-input border border-root-border text-zinc-400 hover:text-content hover:bg-root-card transition-all shadow-sm"
          title={`Switch to ${state.theme === 'dark' ? 'Light' : 'Dark'} Mode`}
        >
          {state.theme === 'dark' ? <Sun size={16} strokeWidth={2} /> : <Moon size={16} strokeWidth={2} />}
        </button>

        <button className="relative hidden sm:flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-root-input border border-root-border text-zinc-400 hover:text-content hover:bg-root-card transition-all shadow-sm group">
          <Bell size={16} strokeWidth={2} />
          <span className="absolute top-2 right-2 w-2 h-2 rounded-full bg-brand shadow-[0_0_8px_rgba(244,63,94,0.6)] border-2 border-root-input group-hover:border-root-card transition-colors"></span>
        </button>

        <button className="hidden sm:flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-root-input border border-root-border text-zinc-400 hover:text-content hover:bg-root-card transition-all shadow-sm overflow-hidden">
          <User size={16} strokeWidth={2} />
        </button>
      </div>
    </header>
  );
}
