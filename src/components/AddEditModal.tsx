import { useState, useEffect, useRef } from 'react';
import { useApp } from '../context/AppContext';
import { X, ChevronDown, Check, Calendar } from 'lucide-react';
import { CATEGORIES, generateId } from '../data/mockData';

const CustomSelect = ({ options, value, onChange }: { options: string[], value: string, onChange: (v: string) => void }) => {
  const [isOpen, setIsOpen] = useState(false);
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (ref.current && !ref.current.contains(event.target as Node)) setIsOpen(false);
    }
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  return (
    <div className="relative w-full" ref={ref}>
      <button
        type="button"
        onClick={() => setIsOpen(!isOpen)}
        className={`w-full h-[42px] px-3.5 bg-root-input border ${isOpen ? 'border-brand ring-2 ring-brand/20' : 'border-root-border hover:border-zinc-500/50'} rounded-xl text-sm font-semibold text-content flex items-center justify-between transition-all outline-none`}
      >
        <span className="capitalize text-content">{value}</span>
        <ChevronDown className="w-4 h-4 text-zinc-500 transition-transform duration-200 shrink-0" style={{ transform: isOpen ? 'rotate(180deg)' : 'rotate(0deg)' }} />
      </button>

      {isOpen && (
        <div className="absolute left-0 top-[calc(100%+8px)] w-full max-h-[220px] overflow-y-auto bg-root-surface border border-root-border rounded-xl shadow-xl z-50 p-1.5 animate-in fade-in zoom-in-95 duration-200">
          {options.map((option) => (
            <button
              key={option}
              type="button"
              onClick={() => { onChange(option); setIsOpen(false); }}
              className={`w-full text-left px-3 py-2 rounded-lg text-sm font-semibold transition-all flex items-center justify-between ${
                value === option
                  ? 'bg-emerald-500/10 text-emerald-600 dark:text-emerald-400'
                  : 'text-zinc-800 dark:text-zinc-300 hover:bg-root-input hover:text-content'
              }`}
            >
              <span className="capitalize">{option}</span>
              {value === option && <Check className="w-4 h-4 shrink-0" />}
            </button>
          ))}
        </div>
      )}
    </div>
  );
};

export default function AddEditModal() {
  const { state, dispatch } = useApp();
  const editing = state.editingTransaction;
  const [errors, setErrors] = useState<Record<string, string | null>>({});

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
          <h3 className="text-xl font-bold text-content tracking-tight">{editing ? 'Edit Transaction' : 'New Transaction'}</h3>
          <button 
            className="flex flex-center justify-center w-8 h-8 rounded-lg text-zinc-500 hover:text-content hover:bg-root-card transition-colors"
            onClick={() => dispatch({ type: 'CLOSE_MODAL' })}
          >
            <X size={20} className="mt-1.5" />
          </button>
        </div>

        <form onSubmit={handleSubmit}>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
            <div className="relative z-30">
              <label className="block text-xs font-semibold text-zinc-400 mb-1.5 uppercase tracking-wide">Type</label>
              <CustomSelect 
                options={['expense', 'income']} 
                value={form.type} 
                onChange={(newType) => setForm({...form, type: newType, category: CATEGORIES[newType as keyof typeof CATEGORIES][0]})} 
              />
            </div>
            <div>
              <label className="block text-xs font-semibold text-zinc-400 mb-1.5 uppercase tracking-wide">Date</label>
              <div className="relative group cursor-pointer">
                <Calendar className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-emerald-500 pointer-events-none" />
                <input 
                  type="date" 
                  className="w-full h-[42px] pl-10 pr-3.5 bg-root-input border border-root-border hover:border-zinc-500/50 rounded-xl text-sm font-semibold text-content focus:outline-none focus:border-brand focus:ring-2 focus:ring-brand/20 transition-all dark:[color-scheme:dark] cursor-pointer accent-emerald-500 [&::-webkit-calendar-picker-indicator]:opacity-0 [&::-webkit-calendar-picker-indicator]:absolute [&::-webkit-calendar-picker-indicator]:w-full [&::-webkit-calendar-picker-indicator]:h-full" 
                  value={form.date} 
                  onChange={e => setForm({...form, date: e.target.value})} 
                  required 
                />
              </div>
            </div>
          </div>

          <div className="mb-4 relative z-20">
            <label className="block text-xs font-semibold text-zinc-400 mb-1.5 uppercase tracking-wide">Description</label>
            <input 
              type="text" 
              className={`w-full h-[42px] px-3.5 bg-root-input border ${errors.description ? 'border-red-500 ring-2 ring-red-500/20' : 'border-root-border hover:border-zinc-500/50'} rounded-xl text-sm font-semibold text-content focus:outline-none focus:border-brand focus:ring-2 focus:ring-brand/20 transition-all`} 
              value={form.description} 
              onChange={e => {
                setForm({...form, description: e.target.value});
                if (errors.description) setErrors({...errors, description: null});
              }} 
              placeholder="e.g. Grocery Store" 
              required 
            />
            {errors.description && <p className="text-[10px] font-bold text-red-500 mt-1 uppercase tracking-tight">{errors.description}</p>}
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-8">
            <div className="relative z-10">
              <label className="block text-xs font-semibold text-zinc-400 mb-1.5 uppercase tracking-wide">Category</label>
              <CustomSelect 
                options={CATEGORIES[form.type as keyof typeof CATEGORIES]} 
                value={form.category} 
                onChange={(c) => setForm({...form, category: c})} 
              />
            </div>
            <div className="relative z-0">
              <label className="block text-xs font-semibold text-zinc-400 mb-1.5 uppercase tracking-wide">Amount</label>
              <div className="relative">
                <span className="absolute left-3.5 top-1/2 -translate-y-1/2 text-zinc-500 font-bold">$</span>
                <input 
                  type="number" 
                  step="0.01" 
                  min="0" 
                  className={`w-full h-[42px] pl-8 pr-3.5 bg-root-input border ${errors.amount ? 'border-red-500 ring-2 ring-red-500/20' : 'border-root-border hover:border-zinc-500/50'} rounded-xl text-sm font-bold text-content focus:outline-none focus:border-brand focus:ring-2 focus:ring-brand/20 transition-all font-mono`} 
                  value={form.amount} 
                  onChange={e => {
                    setForm({...form, amount: e.target.value});
                    if (errors.amount) setErrors({...errors, amount: null});
                  }} 
                  placeholder="0.00" 
                  required 
                />
              </div>
              {errors.amount && <p className="text-[10px] font-bold text-red-500 mt-1 uppercase tracking-tight">{errors.amount}</p>}
            </div>
          </div>

          <div className="flex gap-3 justify-end">
            <button type="button" className="px-5 py-2.5 rounded-xl text-sm font-bold text-zinc-500 hover:text-content hover:bg-root-card transition-colors active:scale-95" onClick={() => dispatch({ type: 'CLOSE_MODAL' })}>Cancel</button>
            <button type="submit" className="px-6 py-2.5 rounded-xl bg-[var(--color-brand)] hover:brightness-110 shadow-lg shadow-[var(--color-brand-glow)] text-sm font-bold text-white transition-all active:scale-95 outline-none">{editing ? 'Save Changes' : 'Add Transaction'}</button>
          </div>
        </form>
      </div>
    </div>
  );
}
