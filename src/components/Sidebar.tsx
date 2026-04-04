import { NavLink, useLocation, useNavigate } from 'react-router-dom';
import { LayoutDashboard, ArrowRightLeft, Lightbulb, Menu, X, Command } from 'lucide-react';
import { useApp } from '../context/AppContext';
import { useState } from 'react';

const navItems = [
  { 
    to: '/dashboard', 
    icon: LayoutDashboard, 
    label: 'Dashboard', 
    active: 'bg-emerald-500/10 text-emerald-500', 
    hover: 'hover:bg-emerald-500/10 hover:text-emerald-500',
    bar: 'bg-emerald-500' 
  },
  { 
    to: '/dashboard/transactions', 
    icon: ArrowRightLeft, 
    label: 'Transactions', 
    active: 'bg-brand/10 text-brand', 
    hover: 'hover:bg-brand/10 hover:text-brand',
    bar: 'bg-brand' 
  },
  { 
    to: '/dashboard/insights', 
    icon: Lightbulb, 
    label: 'Insights', 
    active: 'bg-indigo-500/10 text-indigo-500', 
    hover: 'hover:bg-indigo-500/10 hover:text-indigo-500',
    bar: 'bg-indigo-500' 
  },
];

export default function Sidebar() {
  const { state, dispatch } = useApp();
  const mobileOpen = state.mobileSidebarOpen;
  const navigate = useNavigate();

  return (
    <>
      {mobileOpen && (
        <div 
          className="md:hidden fixed inset-0 bg-black/70 backdrop-blur-sm z-[99] animate-fade-in" 
          onClick={() => dispatch({ type: 'TOGGLE_MOBILE_SIDEBAR', payload: false })} 
        />
      )}

      <aside className={`
        fixed md:static inset-y-0 left-0 z-[100] w-[260px] flex flex-col
        border-r border-root-border-sidebar/40
        backdrop-blur-xl
        transition-transform duration-300 ease-in-out
        ${mobileOpen ? 'translate-x-0 shadow-2xl' : '-translate-x-full md:translate-x-0'}
      `} style={{
        backgroundColor: 'var(--bg-sidebar)',
      }}>

        <div className="flex items-center gap-3 p-6 pb-2">
          <div className="relative flex items-center justify-center w-10 h-10 rounded-xl bg-gradient-to-br from-brand via-rose-600 to-rose-900 shadow-lg shadow-brand/40 overflow-hidden shrink-0 glass-border">
            <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/30 to-transparent -translate-x-full animate-shimmer"></div>
            <div className="absolute inset-0 bg-gradient-to-br from-white/40 to-transparent opacity-50"></div>
            <Command strokeWidth={2.5} size={20} className="text-white relative z-10 drop-shadow-sm" />
          </div>

          <div className="hover:cursor-pointer flex-1 group" onClick={() => { navigate('/dashboard'); dispatch({ type: 'TOGGLE_MOBILE_SIDEBAR', payload: false }); }}>
            <h1 className="text-[1.4rem] font-bold tracking-tight text-content leading-none flex items-baseline">
              <span className="bg-clip-text text-transparent bg-gradient-to-b from-[var(--logo-text-from)] to-[var(--logo-text-to)]">Finance</span>
              <span className="font-black text-transparent bg-clip-text bg-gradient-to-br from-brand via-rose-500 to-rose-800 drop-shadow-sm ml-0.5">IQ</span>
              <span className="w-1.5 h-1.5 rounded-full bg-brand ml-1 shadow-[0_0_8px_rgba(244,63,94,0.6)] animate-pulse"></span>
            </h1>
          </div>
          {mobileOpen && (
            <button className="md:hidden shrink-0 p-1 text-zinc-500 hover:text-content" onClick={() => dispatch({ type: 'TOGGLE_MOBILE_SIDEBAR', payload: false })}>
              <X size={20} />
            </button>
          )}
        </div>

        <nav className="flex-1 flex flex-col gap-1 p-4">
          {navItems.map(({ to, icon: Icon, label, active, hover, bar }) => (
            <NavLink
              key={to}
              to={to}
              className={({ isActive }) => `
                relative flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-medium transition-all duration-200
                hover:scale-[1.02] hover:shadow-md
                active:scale-[0.98]
                ${isActive 
                  ? `${active} font-semibold shadow-sm`
                  : `text-zinc-400 ${hover}`}
              `}
              onClick={() => dispatch({ type: 'TOGGLE_MOBILE_SIDEBAR', payload: false })}
              end={to === '/dashboard'}
            >
              {({ isActive }) => (
                <>
                  <Icon size={20} className="shrink-0" />
                  <span>{label}</span>
                  {isActive && <div className={`absolute left-0 top-1/2 -translate-y-1/2 w-1 h-6 rounded-r-md ${bar}`}></div>}
                </>
              )}
            </NavLink>
          ))}
        </nav>

        <div className="p-4 mt-auto">
          <div className="h-px w-full bg-root-border-sidebar/60 mb-4" />
          <div className={`
            flex items-center gap-2 px-3.5 py-2.5 bg-root-card rounded-xl text-xs font-medium text-zinc-400 border border-root-border-sidebar/40
            transition-all duration-200 cursor-default
            hover:scale-[1.02] hover:shadow-md
            ${state.role === 'admin' ? 'hover:border-emerald-500/50' : 'hover:border-amber-400/50'}
          `}>
            <span className={`w-2 h-2 rounded-full ${state.role === 'admin' ? 'bg-emerald-500' : 'bg-amber-400'}`} />
            <span>Role: <strong className="text-content ml-1 capitalize">{state.role}</strong></span>
          </div>
        </div>
      </aside>
    </>
  );
}
