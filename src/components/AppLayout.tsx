import { Outlet } from 'react-router-dom';
import Sidebar from './Sidebar';
import Header from './Header';
import { useApp } from '../context/AppContext';
import { Loader2 } from 'lucide-react';
import AddEditModal from './AddEditModal';

export default function AppLayout() {
  const { state } = useApp();

  return (
    <div className="flex h-screen w-screen overflow-hidden bg-root-bg text-zinc-300 relative">
      <Sidebar />
      <main className="flex-1 flex flex-col overflow-hidden">
        <Header />
        <div className="flex-1 overflow-y-auto p-4 md:p-8">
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
