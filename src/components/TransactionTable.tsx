import { useMemo } from 'react';
import { useApp } from '../context/AppContext';
import { Download, ChevronUp, ChevronDown, Trash2, Pencil, Plus, Search } from 'lucide-react';
import { formatCurrency, formatDateShort, exportToCSV } from '../utils/helpers';
import TransactionFilters from './TransactionFilters';
import { CATEGORY_ICONS } from '../data/mockData';

export default function TransactionTable() {
  const { state, dispatch } = useApp();
  const { sort } = state;
  const isAdmin = state.role === 'admin';

  // 1. All filters applied in a clear, single chain to avoid logic errors
  let filtered = state.transactions.filter(t => {
    // Description Search
    if (state.filters.search) {
      const q = state.filters.search.toLowerCase();
      if (!t.description.toLowerCase().includes(q)) return false;
    }
    
    // Category Filter
    if (state.filters.category !== 'all' && t.category !== state.filters.category) return false;
    
    // Type Filter
    if (state.filters.type !== 'all' && t.type !== state.filters.type) return false;
    
    // Date Range Filters
    const tDate = new Date(t.date);
    const now = new Date();
    const today = new Date(now.getFullYear(), now.getMonth(), now.getDate());

    if (state.filters.datePreset === 'today') {
      if (tDate.toDateString() !== now.toDateString()) return false;
    } else if (state.filters.datePreset === 'last7') {
      const aWeekAgo = new Date(today);
      aWeekAgo.setDate(aWeekAgo.getDate() - 7);
      if (tDate < aWeekAgo) return false;
    } else if (state.filters.datePreset === 'thisMonth') {
      if (tDate.getMonth() !== now.getMonth() || tDate.getFullYear() !== now.getFullYear()) return false;
    } else if (state.filters.datePreset === 'lastMonth') {
      const lm = new Date(now.getFullYear(), now.getMonth() - 1, 1);
      if (tDate.getMonth() !== lm.getMonth() || tDate.getFullYear() !== lm.getFullYear()) return false;
    } else if (state.filters.datePreset === 'specific') {
      if (state.filters.dateFrom) {
        // In local mode, matching string values directly might be safer depending on the input pattern.
        // Assuming dateFrom comes from input type="date" and t.date is ISO.
        if (t.date !== state.filters.dateFrom) return false;
      }
    } else if (state.filters.datePreset === 'range') {
      if (state.filters.dateFrom && t.date < state.filters.dateFrom) return false;
      if (state.filters.dateTo) {
        if (t.date > state.filters.dateTo) return false;
      }
    }

    
    return true;
  });

  console.log(`Filtering: search="${state.filters.search}", found ${filtered.length}/${state.transactions.length}`);

  filtered.sort((a, b) => {
    const field = sort.field as keyof typeof a;
    let valA = a[field];
    let valB = b[field];
    if (field === 'date') {
      valA = new Date(valA as string).getTime();
      valB = new Date(valB as string).getTime();
    }
    if (sort.direction === 'asc') return valA > valB ? 1 : -1;
    return valA < valB ? 1 : -1;
  });

  const handleSort = (field: string) => {
    const direction = sort.field === field && sort.direction === 'desc' ? 'asc' : 'desc';
    dispatch({ type: 'SET_SORT', payload: { field, direction } });
  };

  const SortIcon = ({ field }: { field: string }) => {
    if (sort.field !== field) return <ChevronDown size={14} style={{ opacity: 0.3, marginLeft: 4 }} />;
    return sort.direction === 'asc' ? <ChevronUp size={14} style={{ marginLeft: 4, color: 'var(--accent-primary)' }} /> : <ChevronDown size={14} style={{ marginLeft: 4, color: 'var(--accent-primary)' }} />;
  };

  const { totalInflow, totalOutflow } = useMemo(() => {
    return filtered.reduce((acc, t) => {
      if (t.type === 'income') acc.totalInflow += t.amount;
      else acc.totalOutflow += t.amount;
      return acc;
    }, { totalInflow: 0, totalOutflow: 0 });
  }, [filtered]);

  return (
    <div className="transactions-container">
      {/* ── Tiered Action Bar — Occupies the previous empty space with Search & Stats ── */}
      <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6 mb-8 px-1">
        
        {/* Left: Search + Contextual Metrics */}
        <div className="flex flex-col sm:flex-row items-start sm:items-center gap-5 flex-1 max-w-4xl">
          {/* Global Search Shifted from filters to header */}
          <div className="relative w-full sm:w-[320px]">
             <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 text-zinc-500 w-4 h-4" />
             <input
               type="text"
               placeholder="Search transactions..."
               className="w-full h-11 pl-11 pr-4 bg-root-card border border-root-border rounded-xl text-sm font-medium text-content focus:outline-none focus:border-brand focus:ring-1 focus:ring-brand/20 transition-all shadow-sm"
               value={state.filters.search}
               onChange={(e) => dispatch({ type: 'SET_FILTER', payload: { search: e.target.value } })}
             />
          </div>

          {/* Contextual Stats — Fills space and gives instant value */}
          <div className="flex items-center gap-2">
            <div className="h-10 w-px bg-root-border hidden sm:block mx-1"></div>
            <div className="flex items-center gap-3">
              <div className="flex flex-col">
                <span className="text-[10px] font-bold text-zinc-500 uppercase tracking-wider leading-none mb-1">Inflow</span>
                <span className="text-sm font-black text-emerald-500 leading-none">{formatCurrency(totalInflow)}</span>
              </div>
              <div className="h-6 w-px bg-root-border shrink-0"></div>
              <div className="flex flex-col">
                <span className="text-[10px] font-bold text-zinc-500 uppercase tracking-wider leading-none mb-1">Outflow</span>
                <span className="text-sm font-black text-rose-500 leading-none">{formatCurrency(totalOutflow)}</span>
              </div>
            </div>
          </div>
        </div>

        {/* Right: Primary Actions */}
        <div className="flex items-center gap-3 shrink-0">
          <button className="btn btn-secondary h-11 px-5 rounded-xl border-root-border shadow-sm hover:bg-root-input transition-all" onClick={() => exportToCSV(filtered)}>
            <Download size={18} />
            <span className="hidden sm:inline">Export CSV</span>
          </button>
          
          {isAdmin && (
            <button 
              className="flex items-center justify-center gap-2 h-11 px-6 rounded-xl bg-brand hover:brightness-110 text-white font-bold shadow-lg shadow-brand/20 active:scale-95 transition-all outline-none border-none" 
              onClick={() => dispatch({ type: 'OPEN_MODAL' })}
            >
              <Plus size={19} className="stroke-[2.5]" />
              <span>Add Transaction</span>
            </button>
          )}
        </div>
      </div>

      <TransactionFilters />

      <div className="tx-card">
        <div className="tx-table-wrapper">
          <table className="tx-table">
            <thead>
              <tr>
                <th className="hidden md:table-cell" onClick={() => handleSort('date')}>Date <SortIcon field="date" /></th>
                <th onClick={() => handleSort('description')}>Description <SortIcon field="description" /></th>
                <th className="hidden sm:table-cell" onClick={() => handleSort('category')}>Category <SortIcon field="category" /></th>
                <th className="hidden lg:table-cell" onClick={() => handleSort('type')}>Type <SortIcon field="type" /></th>
                <th onClick={() => handleSort('amount')}>Amount <SortIcon field="amount" /></th>
                {isAdmin && <th style={{ textAlign: 'right' }}>Actions</th>}
              </tr>
            </thead>
            <tbody>
              {filtered.map((t) => (
                <tr key={t.id} className="tx-row">
                  <td className="hidden md:table-cell" style={{ minWidth: 120 }}>{formatDateShort(t.date)}</td>
                  <td>
                    <div className="tx-desc-cell">
                      <div className="tx-icon-box shrink-0">
                        {CATEGORY_ICONS[t.category] || '📦'}
                      </div>
                      <div className="flex flex-col min-w-0">
                        <span className="tx-description truncate">{t.description}</span>
                        <span className="md:hidden text-[10px] text-zinc-500 dark:text-zinc-400 font-medium uppercase tracking-wider">{formatDateShort(t.date)}</span>
                      </div>
                    </div>
                  </td>
                  <td className="hidden sm:table-cell">
                    <span className="status-badge bg-zinc-200/50 dark:bg-white/5 text-zinc-600 dark:text-zinc-400" style={{ textTransform: 'none' }}>
                      {t.category}
                    </span>
                  </td>
                  <td className="hidden lg:table-cell">
                    <span className={`status-badge ${t.type}`}>
                      {t.type}
                    </span>
                  </td>
                  <td style={{ minWidth: 100 }}>
                    <span className={`tx-amount ${t.type} text-sm md:text-base`}>
                      {t.type === 'income' ? '+' : '-'}{formatCurrency(t.amount)}
                    </span>
                  </td>
                  {isAdmin && (
                    <td style={{ textAlign: 'right' }}>
                      <div style={{ display: 'flex', justifyContent: 'flex-end', gap: 4 }}>
                        <button className="btn btn-secondary" style={{ padding: 6, opacity: 0.6 }} onClick={() => dispatch({ type: 'OPEN_MODAL', payload: t })}>
                          <Pencil size={14} />
                        </button>
                        <button className="btn btn-secondary" style={{ padding: 6, opacity: 0.6, color: 'var(--color-expense)' }} onClick={() => { if (confirm('Delete this transaction?')) dispatch({ type: 'DELETE_TRANSACTION', payload: t.id }); }}>
                          <Trash2 size={14} />
                        </button>
                      </div>
                    </td>
                  )}
                </tr>
              ))}
              {filtered.length === 0 && (
                <tr>
                  <td colSpan={isAdmin ? 6 : 5} className="text-zinc-500 dark:text-zinc-400" style={{ textAlign: 'center', padding: '60px 0' }}>
                    No transactions found for these filters.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
