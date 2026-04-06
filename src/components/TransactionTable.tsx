import { useMemo } from 'react';
import { useApp } from '../context/AppContext';
import { Download, ChevronUp, ChevronDown, Trash2, Pencil, Plus, Search, ArrowDownRight, ArrowUpRight } from 'lucide-react';
import { formatCurrency, formatDateShort, exportToCSV } from '../utils/helpers';
import TransactionFilters from './TransactionFilters';
import { CATEGORY_ICONS } from '../data/mockData';

export default function TransactionTable() {
  const { state, dispatch } = useApp();
  const { sort } = state;
  const isAdmin = state.role === 'admin';

  let filtered = state.transactions.filter((t) => {
    if (state.filters.search) {
      const q = state.filters.search.toLowerCase();
      if (!t.description.toLowerCase().includes(q)) return false;
    }

    if (state.filters.category !== 'all' && t.category !== state.filters.category) return false;
    if (state.filters.type !== 'all' && t.type !== state.filters.type) return false;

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
      const lastMonth = new Date(now.getFullYear(), now.getMonth() - 1, 1);
      if (tDate.getMonth() !== lastMonth.getMonth() || tDate.getFullYear() !== lastMonth.getFullYear()) return false;
    } else if (state.filters.datePreset === 'specific') {
      if (state.filters.dateFrom && t.date !== state.filters.dateFrom) return false;
    } else if (state.filters.datePreset === 'range') {
      if (state.filters.dateFrom && t.date < state.filters.dateFrom) return false;
      if (state.filters.dateTo && t.date > state.filters.dateTo) return false;
    }

    return true;
  });

  filtered = [...filtered].sort((a, b) => {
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
    return sort.direction === 'asc'
      ? <ChevronUp size={14} style={{ marginLeft: 4, color: 'var(--color-brand)' }} />
      : <ChevronDown size={14} style={{ marginLeft: 4, color: 'var(--color-brand)' }} />;
  };

  const { totalInflow, totalOutflow } = useMemo(() => {
    return filtered.reduce(
      (acc, t) => {
        if (t.type === 'income') acc.totalInflow += t.amount;
        else acc.totalOutflow += t.amount;
        return acc;
      },
      { totalInflow: 0, totalOutflow: 0 },
    );
  }, [filtered]);

  return (
    <div className="transactions-container max-w-full overflow-hidden">
      <div className="hero-panel motion-rise flex min-w-0 max-w-full flex-col justify-between gap-5 overflow-hidden rounded-2xl border border-root-border bg-root-card p-4 shadow-sm sm:p-5 lg:flex-row lg:items-center">
        <div className="min-w-0">
          <div className="mb-3 inline-flex items-center gap-2 rounded-full border border-brand/20 bg-brand/10 px-3 py-1 text-xs font-bold uppercase tracking-[0.18em] text-brand">
            Ledger
          </div>
          <h2 className="max-w-full text-[1.55rem] font-black leading-tight tracking-tight text-content sm:text-3xl">Transactions that stay readable.</h2>
          <p className="mt-2 max-w-xl text-sm font-medium leading-6 text-zinc-500 max-sm:max-w-[18rem]">
            {filtered.length} of {state.transactions.length} records match the current filters.
          </p>
        </div>

        <div className="flex w-full min-w-0 flex-col gap-3 sm:w-auto sm:min-w-[360px]">
          <div className="relative w-full">
            <Search className="absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-zinc-500" />
            <input
              type="text"
              placeholder="Search transactions..."
              className="h-11 w-full rounded-xl border border-root-border bg-root-input pl-11 pr-4 text-sm font-medium text-content shadow-sm transition-all focus:border-brand focus:outline-none focus:ring-1 focus:ring-brand/20"
              value={state.filters.search}
              onChange={(e) => dispatch({ type: 'SET_FILTER', payload: { search: e.target.value } })}
            />
          </div>
          <div className="grid min-w-0 grid-cols-2 gap-2 sm:gap-3">
            <div className="metric-pill">
              <span>Inflow</span>
              <strong className="flex min-w-0 items-center gap-1 text-emerald-500">
                <ArrowUpRight className="h-4 w-4" />{formatCurrency(totalInflow)}
              </strong>
            </div>
            <div className="metric-pill">
              <span>Outflow</span>
              <strong className="flex min-w-0 items-center gap-1 text-finance-expense">
                <ArrowDownRight className="h-4 w-4" />{formatCurrency(totalOutflow)}
              </strong>
            </div>
          </div>
        </div>
      </div>

      <div className="flex max-w-full overflow-hidden flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div className="text-sm font-semibold text-zinc-500">Filter, sort, export, or add records.</div>
        <div className="flex w-full flex-wrap items-center gap-3 sm:w-auto">
          <button className="btn btn-secondary h-11 px-5 rounded-xl border-root-border shadow-sm transition-all hover:bg-root-input max-sm:flex-1" onClick={() => exportToCSV(filtered)}>
            <Download size={18} />
            <span>Export CSV</span>
          </button>

          {isAdmin && (
            <button
              className="flex h-11 items-center justify-center gap-2 rounded-xl border-none bg-brand px-6 font-bold text-white shadow-lg shadow-brand/20 outline-none transition-all hover:brightness-110 active:scale-95 max-sm:flex-1 max-sm:px-4"
              onClick={() => dispatch({ type: 'OPEN_MODAL' })}
            >
              <Plus size={19} className="stroke-[2.5]" />
              <span className="min-w-0 truncate">Add Transaction</span>
            </button>
          )}
        </div>
      </div>

      <TransactionFilters />

      <div className="tx-mobile-list max-w-full overflow-hidden">
        {filtered.map((t, index) => (
          <article key={t.id} className="tx-mobile-card motion-rise" style={{ animationDelay: `${Math.min(index, 8) * 45}ms` }}>
            <div className="flex items-start justify-between gap-3">
              <div className="flex min-w-0 items-center gap-3">
                <div className="tx-icon-box shrink-0">{CATEGORY_ICONS[t.category] || 'Box'}</div>
                <div className="min-w-0">
                  <h3 className="truncate font-bold text-content">{t.description}</h3>
                  <p className="mt-1 text-xs font-semibold uppercase tracking-wider text-zinc-500">{formatDateShort(t.date)} / {t.category}</p>
                </div>
              </div>
              <span className={`tx-amount ${t.type} shrink-0 text-right text-base`}>
                {t.type === 'income' ? '+' : '-'}{formatCurrency(t.amount)}
              </span>
            </div>
            <div className="mt-4 flex items-center justify-between gap-3">
              <span className={`status-badge ${t.type}`}>{t.type}</span>
              {isAdmin && (
                <div className="flex justify-end gap-2">
                  <button className="btn btn-secondary" style={{ padding: 8, opacity: 0.75 }} onClick={() => dispatch({ type: 'OPEN_MODAL', payload: t })}>
                    <Pencil size={14} />
                  </button>
                  <button className="btn btn-secondary" style={{ padding: 8, opacity: 0.75, color: 'var(--color-finance-expense)' }} onClick={() => { if (confirm('Delete this transaction?')) dispatch({ type: 'DELETE_TRANSACTION', payload: t.id }); }}>
                    <Trash2 size={14} />
                  </button>
                </div>
              )}
            </div>
          </article>
        ))}
        {filtered.length === 0 && (
          <div className="tx-mobile-card py-12 text-center text-sm font-semibold text-zinc-500">
            No transactions found for these filters.
          </div>
        )}
      </div>

      <div className="tx-card motion-rise">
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
                      <div className="tx-icon-box shrink-0">{CATEGORY_ICONS[t.category] || 'Box'}</div>
                      <div className="flex min-w-0 flex-col">
                        <span className="tx-description truncate">{t.description}</span>
                        <span className="text-[10px] font-medium uppercase tracking-wider text-zinc-500 md:hidden">{formatDateShort(t.date)}</span>
                      </div>
                    </div>
                  </td>
                  <td className="hidden sm:table-cell">
                    <span className="status-badge bg-zinc-200/50 text-zinc-600 dark:bg-white/5 dark:text-zinc-400" style={{ textTransform: 'none' }}>
                      {t.category}
                    </span>
                  </td>
                  <td className="hidden lg:table-cell">
                    <span className={`status-badge ${t.type}`}>{t.type}</span>
                  </td>
                  <td style={{ minWidth: 100 }}>
                    <span className={`tx-amount ${t.type} text-sm md:text-base`}>
                      {t.type === 'income' ? '+' : '-'}{formatCurrency(t.amount)}
                    </span>
                  </td>
                  {isAdmin && (
                    <td style={{ textAlign: 'right' }}>
                      <div style={{ display: 'flex', justifyContent: 'flex-end', gap: 4 }}>
                        <button className="btn btn-secondary" style={{ padding: 6, opacity: 0.65 }} onClick={() => dispatch({ type: 'OPEN_MODAL', payload: t })}>
                          <Pencil size={14} />
                        </button>
                        <button className="btn btn-secondary" style={{ padding: 6, opacity: 0.65, color: 'var(--color-finance-expense)' }} onClick={() => { if (confirm('Delete this transaction?')) dispatch({ type: 'DELETE_TRANSACTION', payload: t.id }); }}>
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
