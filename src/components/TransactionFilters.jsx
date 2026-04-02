import { Search, Filter, Calendar } from 'lucide-react';
import { useApp } from '../context/AppContext';
import { ALL_CATEGORIES } from '../data/mockData';

export default function TransactionFilters() {
  const { state, dispatch } = useApp();
  const { filters } = state;

  return (
    <div className="flex flex-wrap items-center gap-4 bg-root-card/30 p-4 rounded-2xl border border-root-border">
      <div className="relative flex-1 min-w-[280px]">
        <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 text-zinc-500 w-4 h-4" />
        <input
          type="text"
          placeholder="Search transactions..."
          className="w-full h-10 pl-11 pr-4 bg-root-input border border-root-border rounded-xl text-sm text-white focus:outline-none focus:border-brand transition-all"
          value={filters.search}
          onChange={(e) => dispatch({ type: 'SET_FILTER', payload: { search: e.target.value } })}
        />
      </div>

      <div className="relative min-w-[160px]">
        <select
          className="filter-select with-icon w-full"
          value={filters.category}
          onChange={(e) => dispatch({ type: 'SET_FILTER', payload: { category: e.target.value } })}
        >
          <option value="all">Categories</option>
          {ALL_CATEGORIES.map(c => <option key={c} value={c}>{c}</option>)}
        </select>
        <Filter className="absolute left-3.5 top-1/2 -translate-y-1/2 text-zinc-500 w-4 h-4 pointer-events-none" />
      </div>

      <div className="min-w-[130px]">
        <select
          className="filter-select w-full"
          value={filters.type}
          onChange={(e) => dispatch({ type: 'SET_FILTER', payload: { type: e.target.value } })}
        >
          <option value="all">All Types</option>
          <option value="income">Income</option>
          <option value="expense">Expense</option>
        </select>
      </div>

      <div className="flex items-center gap-2">
        <div className="relative min-w-[140px]">
          <input
            type="date"
            className="filter-date with-icon w-full"
            value={filters.dateFrom}
            onChange={(e) => dispatch({ type: 'SET_FILTER', payload: { dateFrom: e.target.value } })}
          />
          <Calendar className="absolute left-3.5 top-1/2 -translate-y-1/2 text-zinc-500 w-4 h-4 pointer-events-none" />
          <span className="date-label">From</span>
        </div>
        
        <div className="relative min-w-[140px]">
          <input
            type="date"
            className="filter-date with-icon w-full"
            value={filters.dateTo}
            onChange={(e) => dispatch({ type: 'SET_FILTER', payload: { dateTo: e.target.value } })}
          />
          <Calendar className="absolute left-3.5 top-1/2 -translate-y-1/2 text-zinc-500 w-4 h-4 pointer-events-none" />
          <span className="date-label">To</span>
        </div>
      </div>

      <button 
        className="h-10 px-6 rounded-xl bg-root-card hover:bg-root-card-hover text-zinc-400 hover:text-white text-sm font-semibold transition-all shrink-0"
        onClick={() => dispatch({ type: 'RESET_FILTERS' })}
      >
        Reset
      </button>
    </div>
  );
}
