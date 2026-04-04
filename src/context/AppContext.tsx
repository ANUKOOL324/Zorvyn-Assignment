import { createContext, useContext, useReducer, useEffect, ReactNode, Dispatch } from 'react';
import { INITIAL_TRANSACTIONS, Transaction } from '../data/mockData';

export interface Filters {
  search: string;
  searchField: string;
  category: string;
  type: string;
  datePreset: 'all' | 'last7' | 'lastMonth' | 'today' | 'thisMonth' | 'specific' | 'range';
  dateFrom: string;
  dateTo: string;
}

export interface SortState {
  field: string;
  direction: 'asc' | 'desc';
}

export interface AppState {
  transactions: Transaction[];
  role: 'admin' | 'viewer';
  theme: 'dark' | 'light';
  filters: Filters;
  sort: SortState;
  editingTransaction: Transaction | null;
  modalOpen: boolean;
  mobileSidebarOpen: boolean;
  isLoading: boolean;
}

export type AppAction =
  | { type: 'TOGGLE_MOBILE_SIDEBAR'; payload?: boolean }
  | { type: 'ADD_TRANSACTION'; payload: Transaction }
  | { type: 'EDIT_TRANSACTION'; payload: Transaction }
  | { type: 'DELETE_TRANSACTION'; payload: number }
  | { type: 'SET_ROLE'; payload: 'admin' | 'viewer' }
  | { type: 'TOGGLE_THEME' }
  | { type: 'SET_FILTER'; payload: Partial<Filters> }
  | { type: 'RESET_FILTERS' }
  | { type: 'SET_SORT'; payload: SortState }
  | { type: 'OPEN_MODAL'; payload?: Transaction }
  | { type: 'CLOSE_MODAL' }
  | { type: 'SET_TRANSACTIONS'; payload: Transaction[] }
  | { type: 'SET_LOADING'; payload: boolean };

interface AppContextType {
  state: AppState;
  dispatch: Dispatch<AppAction>;
}

const AppContext = createContext<AppContextType | null>(null);

const STORAGE_KEY = 'financeiq_state';

function loadFromStorage(): Partial<AppState> | null {
  try {
    const saved = localStorage.getItem(STORAGE_KEY);
    if (saved) return JSON.parse(saved);
  } catch (e) {}
  return null;
}

const defaultState: AppState = {
  transactions: [],
  role: 'admin',
  theme: 'dark',
  filters: { search: '', searchField: 'description', category: 'all', type: 'all', datePreset: 'all', dateFrom: '', dateTo: '' },
  sort: { field: 'date', direction: 'desc' },
  editingTransaction: null,
  modalOpen: false,
  mobileSidebarOpen: false,
  isLoading: true,
};

function reducer(state: AppState, action: AppAction): AppState {
  switch (action.type) {
    case 'SET_LOADING':
      return { ...state, isLoading: action.payload };
    case 'SET_TRANSACTIONS':
      return { ...state, transactions: action.payload, isLoading: false };
    case 'TOGGLE_MOBILE_SIDEBAR':
      return { ...state, mobileSidebarOpen: action.payload !== undefined ? action.payload : !state.mobileSidebarOpen };
    case 'ADD_TRANSACTION':
      return { ...state, transactions: [action.payload, ...state.transactions], modalOpen: false };
    case 'EDIT_TRANSACTION':
      return {
        ...state,
        transactions: state.transactions.map(t => t.id === action.payload.id ? action.payload : t),
        modalOpen: false,
        editingTransaction: null,
      };
    case 'DELETE_TRANSACTION':
      return { ...state, transactions: state.transactions.filter(t => t.id !== action.payload) };
    case 'SET_ROLE':
      return { ...state, role: action.payload };
    case 'TOGGLE_THEME':
      return { ...state, theme: state.theme === 'dark' ? 'light' : 'dark' };
    case 'SET_FILTER':
      return { ...state, filters: { ...state.filters, ...action.payload } };
    case 'RESET_FILTERS':
      return { ...state, filters: defaultState.filters };
    case 'SET_SORT':
      return { ...state, sort: action.payload };
    case 'OPEN_MODAL':
      return { ...state, modalOpen: true, editingTransaction: action.payload || null };
    case 'CLOSE_MODAL':
      return { ...state, modalOpen: false, editingTransaction: null };
    default:
      return state;
  }
}

export function AppProvider({ children }: { children: ReactNode }) {
  const saved = loadFromStorage();
  const initial: AppState = saved
    ? { ...defaultState, ...saved, filters: defaultState.filters, sort: defaultState.sort, modalOpen: false, isLoading: true }
    : defaultState;

  const [state, dispatch] = useReducer(reducer, initial);

  useEffect(() => {
    let isMounted = true;
    const fetchMockData = async () => {
      dispatch({ type: 'SET_LOADING', payload: true });
      await new Promise(resolve => setTimeout(resolve, 800));
      if (isMounted) {
        const initialTx = saved?.transactions && saved.transactions.length > 0 ? saved.transactions : INITIAL_TRANSACTIONS;
        dispatch({ type: 'SET_TRANSACTIONS', payload: initialTx });
      }
    };
    fetchMockData();
    return () => { isMounted = false; };
  }, []);

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', state.theme);
  }, [state.theme]);

  useEffect(() => {
    if (state.isLoading) return;
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify({ transactions: state.transactions, role: state.role, theme: state.theme }));
    } catch (e) {}
  }, [state.transactions, state.role, state.theme, state.isLoading]);

  return <AppContext.Provider value={{ state, dispatch }}>{children}</AppContext.Provider>;
}

export function useApp() {
  const ctx = useContext(AppContext);
  if (!ctx) throw new Error('useApp must be inside AppProvider');
  return ctx;
}
