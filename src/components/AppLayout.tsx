import { Outlet } from 'react-router-dom';
import Sidebar from './Sidebar';
import Header from './Header';
import { useApp } from '../context/AppContext';
import { Loader2 } from 'lucide-react';
import AddEditModal from './AddEditModal';

export default function AppLayout() {
  const { state } = useApp();
  const isLight = state.theme === 'light';

  return (
    <div className="flex h-screen w-screen overflow-hidden bg-root-bg text-zinc-300 relative">
      <div
        aria-hidden
        className={`pointer-events-none absolute inset-0 ${
          isLight
            ? 'bg-[radial-gradient(circle_at_12%_8%,rgba(244,63,94,0.13),transparent_24rem),radial-gradient(circle_at_86%_0%,rgba(52,211,153,0.16),transparent_28rem),radial-gradient(circle_at_70%_84%,rgba(251,146,60,0.13),transparent_24rem),linear-gradient(135deg,rgba(255,255,255,0.96),rgba(241,245,249,0.9)_42%,rgba(255,247,237,0.92))]'
            : 'bg-[radial-gradient(circle_at_12%_8%,rgba(244,63,94,0.09),transparent_22rem),radial-gradient(circle_at_86%_0%,rgba(52,211,153,0.08),transparent_24rem),radial-gradient(circle_at_70%_84%,rgba(99,102,241,0.08),transparent_22rem),linear-gradient(135deg,rgba(3,7,18,0.98),rgba(9,9,11,0.96)_42%,rgba(2,6,23,0.98))]'
        }`}
      />
      <div
        aria-hidden
        className={`pointer-events-none absolute inset-0 opacity-60 ${
          isLight
            ? 'bg-[linear-gradient(rgba(15,23,42,0.06)_1px,transparent_1px),linear-gradient(90deg,rgba(15,23,42,0.06)_1px,transparent_1px),linear-gradient(rgba(244,63,94,0.1)_2px,transparent_2px),linear-gradient(90deg,rgba(244,63,94,0.1)_2px,transparent_2px)] bg-[size:28px_28px,28px_28px,140px_140px,140px_140px]'
            : 'bg-[linear-gradient(rgba(148,163,184,0.08)_1px,transparent_1px),linear-gradient(90deg,rgba(148,163,184,0.08)_1px,transparent_1px),linear-gradient(rgba(244,63,94,0.08)_2px,transparent_2px),linear-gradient(90deg,rgba(244,63,94,0.08)_2px,transparent_2px)] bg-[size:28px_28px,28px_28px,140px_140px,140px_140px]'
        }`}
      />
      <Sidebar />
      <main className="relative z-[1] flex-1 flex flex-col overflow-hidden">
        <Header />
        <div className="relative z-[1] flex-1 overflow-y-auto p-4 md:p-8">
          {state.isLoading ? (
            <div className="w-full h-full flex items-center justify-center animate-in fade-in zoom-in duration-500">
              <div className="flex items-center gap-3 bg-root-card px-6 py-4 rounded-2xl shadow-xl border border-root-border">
                <Loader2 className="animate-spin text-brand" size={24} />
                <span className="font-semibold text-content tracking-tight">Syncing Data...</span>
              </div>
            </div>
          ) : (
            <Outlet />
          )}
        </div>
      </main>
      <AddEditModal />
    </div>
  );
}
