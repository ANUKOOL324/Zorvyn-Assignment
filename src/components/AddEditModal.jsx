import { useState, useEffect } from 'react';
import { useApp } from '../context/AppContext';
import { X } from 'lucide-react';
import { CATEGORIES, generateId } from '../data/mockData';

export default function AddEditModal() {
  const { state, dispatch } = useApp();
  const editing = state.editingTransaction;
  const [errors, setErrors] = useState({});

  const [form, setForm] = useState({
    date: new Date().toISOString().split('T')[0],
    description: '',
    category: CATEGORIES.expense[0],
    type: 'expense',
    amount: '',
  });

  useEffect(() => {
    if (editing) {
      setForm({ ...editing });
    }
    setErrors({});
  }, [editing]);

  if (!state.modalOpen) return null;

  const validate = () => {
    const newErrors = {};
    if (!form.description.trim()) newErrors.description = 'Description is required';
    if (!form.amount || Number(form.amount) <= 0) newErrors.amount = 'Valid amount is required';
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log('Submitting form:', form);

    if (!validate()) {
      console.log('Validation failed:', errors);
      return;
    }

    const transaction = {
      id: editing ? editing.id : generateId(),
      date: form.date,
      description: form.description,
      category: form.category,
      type: form.type,
      amount: parseFloat(Number(form.amount).toFixed(2)),
    };

    console.log('Dispatching action with payload:', transaction);
    dispatch({ type: editing ? 'EDIT_TRANSACTION' : 'ADD_TRANSACTION', payload: transaction });
  };

  return (
    <div className="fixed inset-0 z-[200] flex items-center justify-center bg-black/70 backdrop-blur-sm animate-fade-in px-4">
      <div className="w-full max-w-[520px] bg-root-surface rounded-2xl p-6 md:p-8 shadow-2xl animate-in fade-in zoom-in-95 duration-200">
        <div className="flex items-center justify-between mb-6">
          <h3 className="text-xl font-bold text-white tracking-tight">{editing ? 'Edit Transaction' : 'New Transaction'}</h3>
          <button 
            className="flex flex-center justify-center w-8 h-8 rounded-lg text-zinc-500 hover:text-white hover:bg-root-card transition-colors"
            onClick={() => dispatch({ type: 'CLOSE_MODAL' })}
          >
            <X size={20} className="mt-1.5" />
          </button>
        </div>

        <form onSubmit={handleSubmit}>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
            <div>
              <label className="block text-xs font-semibold text-zinc-400 mb-1.5 uppercase tracking-wide">Type</label>
              <select className="w-full px-3.5 py-2.5 bg-root-input rounded-xl text-sm text-white focus:outline-none" value={form.type} onChange={e => {
                const newType = e.target.value;
                setForm({...form, type: newType, category: CATEGORIES[newType][0]});
              }}>
                <option value="expense">Expense</option>
                <option value="income">Income</option>
              </select>
            </div>
            <div>
              <label className="block text-xs font-semibold text-zinc-400 mb-1.5 uppercase tracking-wide">Date</label>
              <input type="date" className="w-full px-3.5 py-2.5 bg-root-input rounded-xl text-sm text-white focus:outline-none [color-scheme:dark]" value={form.date} onChange={e => setForm({...form, date: e.target.value})} required />
            </div>
          </div>

          <div className="mb-4">
            <label className="block text-xs font-semibold text-zinc-400 mb-1.5 uppercase tracking-wide">Description</label>
            <input type="text" className={`w-full px-3.5 py-2.5 bg-root-input border ${errors.description ? 'border-red-500 ring-1 ring-red-500' : 'border-transparent'} rounded-xl text-sm text-white focus:outline-none focus:ring-2 focus:ring-brand-glow`} value={form.description} onChange={e => {
              setForm({...form, description: e.target.value});
              if (errors.description) setErrors({...errors, description: null});
            }} placeholder="e.g. Grocery Store" required />
            {errors.description && <p className="text-[10px] font-bold text-red-500 mt-1 uppercase tracking-tight">{errors.description}</p>}
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-8">
            <div>
              <label className="block text-xs font-semibold text-zinc-400 mb-1.5 uppercase tracking-wide">Category</label>
              <select className="w-full px-3.5 py-2.5 bg-root-input rounded-xl text-sm text-white focus:outline-none" value={form.category} onChange={e => setForm({...form, category: e.target.value})}>
                {CATEGORIES[form.type].map(c => <option key={c} value={c}>{c}</option>)}
              </select>
            </div>
            <div>
              <label className="block text-xs font-semibold text-zinc-400 mb-1.5 uppercase tracking-wide">Amount</label>
              <div className="relative">
                <span className="absolute left-3.5 top-1/2 -translate-y-1/2 text-zinc-500 font-medium">$</span>
                <input type="number" step="0.01" min="0" className={`w-full pl-8 pr-3.5 py-2.5 bg-root-input border ${errors.amount ? 'border-red-500 ring-1 ring-red-500' : 'border-transparent'} rounded-xl text-sm text-white focus:outline-none font-mono`} value={form.amount} onChange={e => {
                  setForm({...form, amount: e.target.value});
                  if (errors.amount) setErrors({...errors, amount: null});
                }} placeholder="0.00" required />
              </div>
              {errors.amount && <p className="text-[10px] font-bold text-red-500 mt-1 uppercase tracking-tight">{errors.amount}</p>}
            </div>
          </div>

          <div className="flex gap-3 justify-end">
            <button type="button" className="px-5 py-2.5 rounded-xl text-sm font-semibold text-zinc-400 hover:text-white hover:bg-root-card transition-colors" onClick={() => dispatch({ type: 'CLOSE_MODAL' })}>Cancel</button>
            <button type="submit" className="px-5 py-2.5 rounded-xl bg-brand hover:brightness-110 shadow-lg shadow-brand/20 text-sm font-semibold text-white transition-all">{editing ? 'Save Changes' : 'Add Transaction'}</button>
          </div>
        </form>
      </div>
    </div>
  );
}
