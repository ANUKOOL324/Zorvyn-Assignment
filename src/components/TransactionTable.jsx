import { useApp } from '../context/AppContext';
import { Download, ChevronUp, ChevronDown, Trash2, Pencil, Plus } from 'lucide-react';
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
    if (state.filters.dateFrom && tDate < new Date(state.filters.dateFrom)) return false;
    if (state.filters.dateTo) {
      const toDate = new Date(state.filters.dateTo);
      toDate.setHours(23, 59, 59, 999);
      if (tDate > toDate) return false;
    }
    
    return true;
  });

  console.log(`Filtering: search="${state.filters.search}", found ${filtered.length}/${state.transactions.length}`);

  filtered.sort((a, b) => {
    let valA = a[sort.field];
    let valB = b[sort.field];
    if (sort.field === 'date') {
      valA = new Date(valA).getTime();
      valB = new Date(valB).getTime();
    }
    if (sort.direction === 'asc') return valA > valB ? 1 : -1;
    return valA < valB ? 1 : -1;
  });

  const handleSort = (field) => {
    const direction = sort.field === field && sort.direction === 'desc' ? 'asc' : 'desc';
    dispatch({ type: 'SET_SORT', payload: { field, direction } });
  };

  const SortIcon = ({ field }) => {
    if (sort.field !== field) return <ChevronDown size={14} style={{ opacity: 0.3, marginLeft: 4 }} />;
    return sort.direction === 'asc' ? <ChevronUp size={14} style={{ marginLeft: 4, color: 'var(--accent-primary)' }} /> : <ChevronDown size={14} style={{ marginLeft: 4, color: 'var(--accent-primary)' }} />;
  };

  return (
    <div className="transactions-container">
      <div className="tx-header">
        <div className="flex flex-col">
          <h2 className="text-2xl font-bold tracking-tight text-white">Transactions</h2>
          <p className="text-xs text-zinc-500 font-medium mt-1">Review and manage your financial activity.</p>
        </div>
        <div className="tx-actions">
          <button className="btn btn-secondary h-11" onClick={() => exportToCSV(filtered)}>
            <Download size={18} />
            <span className="hidden sm:inline">Export</span>
          </button>
          
          {isAdmin && (
            <button 
              className="btn btn-primary h-11 bg-brand text-white border-none shadow-lg shadow-brand/20" 
              onClick={() => dispatch({ type: 'OPEN_MODAL' })}
            >
              <Plus size={18} />
              <span>Add New</span>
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
                        <span className="md:hidden text-[10px] text-zinc-500 font-medium uppercase tracking-wider">{formatDateShort(t.date)}</span>
                      </div>
                    </div>
                  </td>
                  <td className="hidden sm:table-cell">
                    <span className="status-badge" style={{ background: 'rgba(255,255,255,0.05)', color: '#a1a1aa', textTransform: 'none' }}>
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
                  <td colSpan={isAdmin ? 6 : 5} style={{ textAlign: 'center', padding: '60px 0', color: '#71717a' }}>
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
