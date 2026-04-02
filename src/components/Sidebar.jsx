import { NavLink, useLocation, useNavigate } from 'react-router-dom';
import { LayoutDashboard, ArrowRightLeft, Lightbulb, Menu, X, Command } from 'lucide-react';
import { useApp } from '../context/AppContext';
import { useState } from 'react';

const navItems = [
  { to: '/', icon: LayoutDashboard, label: 'Dashboard' },
  { to: '/transactions', icon: ArrowRightLeft, label: 'Transactions' },
  { to: '/insights', icon: Lightbulb, label: 'Insights' },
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
        fixed md:static inset-y-0 left-0 z-[100] w-[260px] bg-root-surface flex flex-col
        transition-transform duration-300 ease-in-out
        ${mobileOpen ? 'translate-x-0 shadow-2xl' : '-translate-x-full md:translate-x-0'}
      `}>
        <div className="flex items-center gap-3 p-6 pb-2">
          <div className="relative flex items-center justify-center w-10 h-10 rounded-xl bg-gradient-to-br from-brand to-rose-900 shadow-lg shadow-brand/40 overflow-hidden shrink-0">
            <div className="absolute inset-0 bg-gradient-to-br from-white/40 to-transparent"></div>
            <Command strokeWidth={2.5} size={20} className="text-white relative z-10" />
          </div>
          <div className="hover:cursor-pointer flex-1" onClick={() => { navigate('/'); dispatch({ type: 'TOGGLE_MOBILE_SIDEBAR', payload: false }); }}>
            <h1 className="text-[1.35rem] font-medium tracking-tight text-white leading-none">
              Finance<span className="font-extrabold text-transparent bg-clip-text bg-gradient-to-br from-brand to-rose-700">IQ</span><span className="font-extrabold text-green-400 text-2xl">.</span>
            </h1>
          </div>
          {mobileOpen && (
            <button className="md:hidden shrink-0 p-1 text-zinc-500 hover:text-white" onClick={() => dispatch({ type: 'TOGGLE_MOBILE_SIDEBAR', payload: false })}>
              <X size={20} />
            </button>
          )}
        </div>

        <nav className="flex-1 flex flex-col gap-1 p-4">
          {navItems.map(({ to, icon: Icon, label }) => (
            <NavLink
              key={to}
              to={to}
              className={({ isActive }) => `
                relative flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-medium transition-all
                ${isActive 
                  ? 'bg-brand/10 text-brand font-semibold' 
                  : 'text-zinc-400 hover:bg-root-card hover:text-white'}
              `}
              onClick={() => dispatch({ type: 'TOGGLE_MOBILE_SIDEBAR', payload: false })}
              end={to === '/'}
            >
              {({ isActive }) => (
                <>
                  <Icon size={20} className="shrink-0" />
                  <span>{label}</span>
                  {isActive && <div className="absolute left-0 top-1/2 -translate-y-1/2 w-1 h-6 bg-brand rounded-r-md"></div>}
                </>
              )}
            </NavLink>
          ))}
        </nav>

        <div className="p-4 border-t border-root-border">
          <div className="flex items-center gap-2 px-3.5 py-2.5 bg-root-card rounded-xl text-xs font-medium text-zinc-400">
            <span className={`w-2 h-2 rounded-full ${state.role === 'admin' ? 'bg-green-500' : 'bg-yellow-400'}`} />
            <span>Role: <strong className="text-white ml-1">{state.role === 'admin' ? 'Admin' : 'Viewer'}</strong></span>
          </div>
        </div>
      </aside>
    </>
  );
}
