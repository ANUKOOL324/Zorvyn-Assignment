import { createContext, useContext, useReducer, useEffect } from 'react';
import { INITIAL_TRANSACTIONS } from '../data/mockData';

const AppContext = createContext(null);

const STORAGE_KEY = 'financeiq_state';

function loadFromStorage() {
  try {
    const saved = localStorage.getItem(STORAGE_KEY);
    if (saved) return JSON.parse(saved);
  } catch (e) { /* ignore */ }
  return null;
}

const defaultState = {
  transactions: INITIAL_TRANSACTIONS,
  role: 'admin',
  theme: 'dark',
  filters: { search: '', searchField: 'description', category: 'all', type: 'all', dateFrom: '', dateTo: '' },
  sort: { field: 'date', direction: 'desc' },
  editingTransaction: null,
  modalOpen: false,
  mobileSidebarOpen: false,
};

function reducer(state, action) {
  switch (action.type) {
    case 'TOGGLE_MOBILE_SIDEBAR':
      return { ...state, mobileSidebarOpen: action.payload !== undefined ? action.payload : !state.mobileSidebarOpen };
    case 'ADD_TRANSACTION':
      console.log('Reducer: ADD_TRANSACTION', action.payload);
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

export function AppProvider({ children }) {
  const saved = loadFromStorage();
  const initial = saved
    ? { ...defaultState, ...saved, filters: defaultState.filters, sort: defaultState.sort, modalOpen: false }
    : defaultState;

  const [state, dispatch] = useReducer(reducer, initial);

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', state.theme);
  }, [state.theme]);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify({ transactions: state.transactions, role: state.role, theme: state.theme }));
    } catch (e) { /* ignore */ }
  }, [state.transactions, state.role, state.theme]);

  // Exposing dummy functions to prevent crashes if components haven't remounted
  const addTransaction = () => {};
  const editTransaction = () => {};
  const deleteTransaction = () => {};

  return <AppContext.Provider value={{ state, dispatch, addTransaction, editTransaction, deleteTransaction }}>{children}</AppContext.Provider>;
}

export function useApp() {
  const ctx = useContext(AppContext);
  if (!ctx) throw new Error('useApp must be inside AppProvider');
  return ctx;
}
