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
    if (sort.field !== field) return <ChevronDown size={14} className="ml-1 opacity-30" />;
    return sort.direction === 'asc'
      ? <ChevronUp size={14} className="ml-1 text-brand" />
      : <ChevronDown size={14} className="ml-1 text-brand" />;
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
    <div className="flex max-w-full flex-col gap-4 overflow-hidden sm:gap-6">
      <div className="relative flex min-w-0 max-w-full flex-col justify-between gap-5 overflow-hidden rounded-2xl border border-root-border bg-root-card p-4 shadow-sm backdrop-blur-lg animate-in fade-in slide-in-from-bottom-4 sm:p-5 lg:flex-row lg:items-center">
        <div className="min-w-0">
          <div className="mb-3 inline-flex items-center gap-2 rounded-full border border-brand/20 bg-brand/10 px-3 py-1 text-xs font-bold uppercase tracking-[0.18em] text-brand">
            Ledger
          </div>
          <h2 className="max-w-full text-[1.55rem] font-black leading-tight tracking-tight text-content sm:text-3xl">Transactions that stay readable.</h2>
          <p className="mt-2 max-w-xl text-sm font-medium leading-6 text-zinc-500 max-sm:max-w-[18rem]">
            {filtered.length} of {state.transactions.length} records match the current filters.
          </p>
        </div>

        <div className="flex w-full min-w-0 flex-col gap-3 lg:w-auto lg:min-w-[360px]">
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
            <div className="flex min-w-0 flex-col gap-1.5 rounded-xl border border-[var(--border-color)] bg-root-input p-3.5 shadow-[inset_0_1px_0_rgba(255,255,255,0.04)]">
              <span className="text-[11px] font-bold uppercase tracking-[0.14em] text-zinc-500">Inflow</span>
              <strong className="flex min-w-0 items-center gap-1 overflow-hidden text-[clamp(0.95rem,2.4vw,1.1rem)] font-black leading-tight tracking-[-0.04em] text-emerald-500">
                <ArrowUpRight className="h-4 w-4" />{formatCurrency(totalInflow)}
              </strong>
            </div>
            <div className="flex min-w-0 flex-col gap-1.5 rounded-xl border border-[var(--border-color)] bg-root-input p-3.5 shadow-[inset_0_1px_0_rgba(255,255,255,0.04)]">
              <span className="text-[11px] font-bold uppercase tracking-[0.14em] text-zinc-500">Outflow</span>
              <strong className="flex min-w-0 items-center gap-1 overflow-hidden text-[clamp(0.95rem,2.4vw,1.1rem)] font-black leading-tight tracking-[-0.04em] text-finance-expense">
                <ArrowDownRight className="h-4 w-4" />{formatCurrency(totalOutflow)}
              </strong>
            </div>
          </div>
        </div>
      </div>

      <div className="flex max-w-full flex-col gap-3 overflow-hidden sm:flex-row sm:items-center sm:justify-between">
        <div className="text-sm font-semibold text-zinc-500">Filter, sort, export, or add records.</div>
        <div className="flex w-full flex-wrap items-center gap-2 sm:w-auto sm:gap-3">
          <button className="inline-flex h-8 max-w-full shrink-0 items-center justify-center gap-1.5 rounded-xl border border-root-border bg-root-card px-2.5 text-[11px] font-semibold text-zinc-500 shadow-sm transition-all hover:-translate-y-px hover:border-root-border-hover hover:bg-root-input hover:text-content active:scale-95 sm:h-11 sm:gap-2 sm:px-5 sm:text-sm" onClick={() => exportToCSV(filtered)}>
            <Download size={15} className="sm:h-[18px] sm:w-[18px]" />
            <span>Export CSV</span>
          </button>

          {isAdmin && (
            <button
              className="inline-flex h-8 max-w-full shrink-0 items-center justify-center gap-1.5 rounded-xl border-none bg-brand px-2.5 text-[11px] font-bold text-white shadow-lg shadow-brand/20 outline-none transition-all hover:brightness-110 active:scale-95 sm:h-11 sm:gap-2 sm:px-6 sm:text-sm"
              onClick={() => dispatch({ type: 'OPEN_MODAL' })}
            >
              <Plus size={15} className="stroke-[2.5] sm:h-[19px] sm:w-[19px]" />
              <span className="min-w-0 truncate">Add Transaction</span>
            </button>
          )}
        </div>
      </div>

      <TransactionFilters />

      <div className="relative z-[1] grid max-w-full gap-3 overflow-hidden md:hidden">
        {filtered.map((t, index) => (
          <article key={t.id} className="rounded-2xl border border-root-border bg-root-card p-4 shadow-sm backdrop-blur-lg animate-in fade-in slide-in-from-bottom-4">
            <div className="flex items-start justify-between gap-3 max-[380px]:flex-col">
              <div className="flex min-w-0 flex-1 items-center gap-3">
                <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-[10px] border border-root-border bg-root-input text-lg shadow-inner">{CATEGORY_ICONS[t.category] || 'Box'}</div>
                <div className="min-w-0">
                  <h3 className="truncate font-bold text-content">{t.description}</h3>
                  <p className="mt-1 text-xs font-semibold uppercase tracking-wider text-zinc-500">{formatDateShort(t.date)} / {t.category}</p>
                </div>
              </div>
              <span className={`shrink-0 text-right text-base font-bold tabular-nums max-[380px]:w-full max-[380px]:text-left ${t.type === 'income' ? 'text-finance-income' : 'text-finance-expense'}`}>
                {t.type === 'income' ? '+' : '-'}{formatCurrency(t.amount)}
              </span>
            </div>
            <div className="mt-4 flex items-center justify-between gap-3">
              <span className={`inline-flex rounded-full border px-2.5 py-1 text-[0.7rem] font-bold uppercase ${t.type === 'income' ? 'border-finance-income/20 bg-finance-income/15 text-finance-income' : 'border-finance-expense/20 bg-finance-expense/15 text-finance-expense'}`}>{t.type}</span>
              {isAdmin && (
                <div className="flex justify-end gap-2">
                  <button className="flex items-center justify-center gap-2 rounded-xl border border-root-border bg-root-card p-2 text-sm font-semibold text-zinc-500 opacity-75 transition-all hover:-translate-y-px hover:bg-root-input hover:text-content active:scale-95" onClick={() => dispatch({ type: 'OPEN_MODAL', payload: t })}>
                    <Pencil size={14} />
                  </button>
                  <button className="flex items-center justify-center gap-2 rounded-xl border border-root-border bg-root-card p-2 text-sm font-semibold text-finance-expense opacity-75 transition-all hover:-translate-y-px hover:bg-root-input active:scale-95" onClick={() => { if (confirm('Delete this transaction?')) dispatch({ type: 'DELETE_TRANSACTION', payload: t.id }); }}>
                    <Trash2 size={14} />
                  </button>
                </div>
              )}
            </div>
          </article>
        ))}
        {filtered.length === 0 && (
          <div className="rounded-2xl border border-root-border bg-root-card p-4 py-12 text-center text-sm font-semibold text-zinc-500 shadow-sm backdrop-blur-lg">
            No transactions found for these filters.
          </div>
        )}
      </div>

      <div className="relative z-[1] hidden overflow-hidden rounded-2xl border border-root-border bg-root-card shadow-[var(--shadow-md)] backdrop-blur-lg animate-in fade-in slide-in-from-bottom-4 md:block">
        <div className="overflow-x-auto">
          <table className="w-full border-collapse text-left">
            <thead>
              <tr>
                <th className="hidden cursor-pointer border-b border-root-border bg-root-input px-5 py-4 text-xs font-bold uppercase tracking-wide text-zinc-500 hover:text-content md:table-cell" onClick={() => handleSort('date')}>Date <SortIcon field="date" /></th>
                <th className="cursor-pointer border-b border-root-border bg-root-input px-5 py-4 text-xs font-bold uppercase tracking-wide text-zinc-500 hover:text-content" onClick={() => handleSort('description')}>Description <SortIcon field="description" /></th>
                <th className="hidden cursor-pointer border-b border-root-border bg-root-input px-5 py-4 text-xs font-bold uppercase tracking-wide text-zinc-500 hover:text-content sm:table-cell" onClick={() => handleSort('category')}>Category <SortIcon field="category" /></th>
                <th className="hidden cursor-pointer border-b border-root-border bg-root-input px-5 py-4 text-xs font-bold uppercase tracking-wide text-zinc-500 hover:text-content lg:table-cell" onClick={() => handleSort('type')}>Type <SortIcon field="type" /></th>
                <th className="cursor-pointer border-b border-root-border bg-root-input px-5 py-4 text-xs font-bold uppercase tracking-wide text-zinc-500 hover:text-content" onClick={() => handleSort('amount')}>Amount <SortIcon field="amount" /></th>
                {isAdmin && <th className="border-b border-root-border bg-root-input px-5 py-4 text-right text-xs font-bold uppercase tracking-wide text-zinc-500">Actions</th>}
              </tr>
            </thead>
            <tbody>
              {filtered.map((t) => (
                <tr key={t.id} className="hover:bg-root-card-hover">
                  <td className="hidden min-w-[120px] border-b border-root-border px-5 py-4 text-sm text-zinc-500 md:table-cell">{formatDateShort(t.date)}</td>
                  <td className="border-b border-root-border px-5 py-4 text-sm text-zinc-500">
                    <div className="flex items-center gap-3">
                      <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-[10px] border border-root-border bg-root-input text-lg shadow-inner">{CATEGORY_ICONS[t.category] || 'Box'}</div>
                      <div className="flex min-w-0 flex-col">
                        <span className="truncate font-semibold tracking-tight text-content">{t.description}</span>
                        <span className="text-[10px] font-medium uppercase tracking-wider text-zinc-500 md:hidden">{formatDateShort(t.date)}</span>
                      </div>
                    </div>
                  </td>
                  <td className="hidden border-b border-root-border px-5 py-4 text-sm text-zinc-500 sm:table-cell">
                    <span className="inline-flex rounded-full bg-zinc-200/50 px-2.5 py-1 text-[0.7rem] font-bold text-zinc-600 dark:bg-white/5 dark:text-zinc-400">
                      {t.category}
                    </span>
                  </td>
                  <td className="hidden border-b border-root-border px-5 py-4 text-sm text-zinc-500 lg:table-cell">
                    <span className={`inline-flex rounded-full border px-2.5 py-1 text-[0.7rem] font-bold uppercase ${t.type === 'income' ? 'border-finance-income/20 bg-finance-income/15 text-finance-income' : 'border-finance-expense/20 bg-finance-expense/15 text-finance-expense'}`}>{t.type}</span>
                  </td>
                  <td className="min-w-[100px] border-b border-root-border px-5 py-4 text-sm text-zinc-500">
                    <span className={`text-sm font-bold tabular-nums md:text-base ${t.type === 'income' ? 'text-finance-income' : 'text-finance-expense'}`}>
                      {t.type === 'income' ? '+' : '-'}{formatCurrency(t.amount)}
                    </span>
                  </td>
                  {isAdmin && (
                    <td className="border-b border-root-border px-5 py-4 text-right text-sm text-zinc-500">
                      <div className="flex justify-end gap-1">
                        <button className="flex items-center justify-center gap-2 rounded-xl border border-root-border bg-root-card p-1.5 text-sm font-semibold text-zinc-500 opacity-65 transition-all hover:-translate-y-px hover:bg-root-input hover:text-content active:scale-95" onClick={() => dispatch({ type: 'OPEN_MODAL', payload: t })}>
                          <Pencil size={14} />
                        </button>
                        <button className="flex items-center justify-center gap-2 rounded-xl border border-root-border bg-root-card p-1.5 text-sm font-semibold text-finance-expense opacity-65 transition-all hover:-translate-y-px hover:bg-root-input active:scale-95" onClick={() => { if (confirm('Delete this transaction?')) dispatch({ type: 'DELETE_TRANSACTION', payload: t.id }); }}>
                          <Trash2 size={14} />
                        </button>
                      </div>
                    </td>
                  )}
                </tr>
              ))}
              {filtered.length === 0 && (
                <tr>
                  <td colSpan={isAdmin ? 6 : 5} className="px-5 py-[60px] text-center text-zinc-500 dark:text-zinc-400">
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
