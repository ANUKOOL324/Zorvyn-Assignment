import { Transaction } from '../data/mockData';

export const formatCurrency = (amount: number, showSign = false): string => {
  const formatted = new Intl.NumberFormat('en-US', {
    style: 'currency', currency: 'USD', minimumFractionDigits: 2,
  }).format(Math.abs(amount));
  if (showSign && amount > 0) return `+${formatted}`;
  if (showSign && amount < 0) return `-${formatted}`;
  return formatted;
};

export const formatDate = (isoDate: string): string => {
  return new Date(isoDate + 'T00:00:00').toLocaleDateString('en-US', {
    month: 'short', day: 'numeric', year: 'numeric',
  });
};

export const formatDateShort = (isoDate: string): string => {
  return new Date(isoDate + 'T00:00:00').toLocaleDateString('en-US', {
    month: 'short', day: 'numeric',
  });
};

export const getMonthLabel = (year: number, month: number): string => {
  return new Date(year, month - 1, 1).toLocaleDateString('en-US', { month: 'short', year: '2-digit' });
};

export const getMonthStats = (transactions: Transaction[], yearMonth: string) => {
  const filtered = transactions.filter(t => t.date.startsWith(yearMonth));
  const income = filtered.filter(t => t.type === 'income').reduce((s, t) => s + t.amount, 0);
  const expenses = filtered.filter(t => t.type === 'expense').reduce((s, t) => s + t.amount, 0);
  return { income, expenses, net: income - expenses };
};

export const getLastNMonths = (n: number): string[] => {
  const months: string[] = [];
  const now = new Date('2026-03-31T12:00:00'); 
  for (let i = n - 1; i >= 0; i--) {
    const d = new Date(now.getFullYear(), now.getMonth() - i, 1);
    const y = d.getFullYear();
    const m = String(d.getMonth() + 1).padStart(2, '0');
    months.push(`${y}-${m}`);
  }
  return months;
};

export type TimeRange = '7D' | '1M' | '3M' | '6M' | '1Y' | 'ALL' | 'CUSTOM';
export type CustomMode = 'single-day' | 'date-range';

export const resolveDateRange = (range: TimeRange, customStart?: string, customEnd?: string, earliestTransactionDate?: string) => {
  const END_DATE = new Date('2026-03-31T23:59:59'); 
  let startDate = new Date("1970-01-01");
  let endDate = END_DATE;

  if (range === 'CUSTOM') {
    if (customStart) startDate = new Date(customStart + 'T00:00:00');
    if (customEnd) endDate = new Date(customEnd + 'T23:59:59');
    else if (customStart) endDate = new Date(customStart + 'T23:59:59');
  } else if (range === '7D' || range === '1M') {
    const days = range === '7D' ? 7 : 30;
    startDate = new Date(END_DATE);
    startDate.setDate(startDate.getDate() - days + 1);
    startDate.setHours(0,0,0,0);
  } else if (range !== 'ALL') {
    let monthsCnt = range === '3M' ? 3 : range === '6M' ? 6 : 12;
    startDate = new Date(END_DATE.getFullYear(), END_DATE.getMonth() - monthsCnt + 1, 1);
  } else if (range === 'ALL' && earliestTransactionDate) {
    startDate = new Date(earliestTransactionDate + 'T00:00:00');
    startDate.setDate(1);
  }
  return { startDate, endDate };
};

export const getActiveRangeLabel = (range: TimeRange, mode: CustomMode, start?: string, end?: string): string => {
  switch (range) {
    case '7D': return 'Last 7 Days';
    case '1M': return 'Last 30 Days';
    case '3M': return 'Last 3 Months';
    case '6M': return 'Last 6 Months';
    case '1Y': return 'Last 12 Months';
    case 'ALL': return 'Lifetime net balance';
    case 'CUSTOM':
      if (mode === 'single-day' && start) return formatDate(start);
      if (mode === 'date-range' && start && end) return `${formatDateShort(start)} → ${formatDateShort(end)}`;
      return 'Custom Range';
  }
};

export const generateBuckets = (startDate: Date, endDate: Date, grouping: 'day' | 'month') => {
  const buckets: { key: string; label: string; date: Date }[] = [];
  let current = new Date(startDate);
  
  if (grouping === 'day') {
    while (current <= endDate) {
      const key = current.toISOString().split('T')[0];
      const label = current.toLocaleDateString('en-US', { month: 'short', day: 'numeric' });
      buckets.push({ key, label, date: new Date(current) });
      current.setDate(current.getDate() + 1);
    }
  } else {
    current = new Date(current.getFullYear(), current.getMonth(), 1);
    const stop = new Date(endDate.getFullYear(), endDate.getMonth(), 1);
    while (current <= stop) {
      const y = current.getFullYear();
      const m = String(current.getMonth() + 1).padStart(2, '0');
      const key = `${y}-${m}`;
      const label = current.toLocaleDateString('en-US', { month: 'short', year: '2-digit' });
      buckets.push({ key, label, date: new Date(current) });
      current.setMonth(current.getMonth() + 1);
    }
  }
  return buckets;
};

export const getCategoryTotals = (transactions: Transaction[]): [string, number][] => {
  const totals: Record<string, number> = {};
  transactions.filter(t => t.type === 'expense').forEach(t => {
    totals[t.category] = (totals[t.category] || 0) + t.amount;
  });
  return Object.entries(totals).sort((a, b) => b[1] - a[1]);
};

export const getTrend = (current: number, previous: number) => {
  if (previous === 0) return { pct: '0.0', dir: 'neutral' };
  const pct = ((current - previous) / previous) * 100;
  return { pct: Math.abs(pct).toFixed(1), dir: pct >= 0 ? 'up' : 'down' };
};

export const exportToCSV = (transactions: Transaction[]) => {
  const headers = ['Date', 'Description', 'Category', 'Type', 'Amount'];
  const rows = transactions.map(t => [t.date, `"${t.description}"`, t.category, t.type, t.amount.toString()]);
  const csv = [headers, ...rows].map(r => r.join(',')).join('\n');
  const blob = new Blob([csv], { type: 'text/csv' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = `transactions_${new Date().toISOString().slice(0, 10)}.csv`;
  a.click();
  URL.revokeObjectURL(url);
};

export const applyFilters = (transactions: Transaction[], filters: any, sort: any): Transaction[] => {
  let result = [...transactions];
  if (filters.search) {
    const q = filters.search.toLowerCase();
    result = result.filter(t =>
      t.description.toLowerCase().includes(q) ||
      t.category.toLowerCase().includes(q)
    );
  }
  if (filters.category !== 'all') result = result.filter(t => t.category === filters.category);
  if (filters.type !== 'all') result = result.filter(t => t.type === filters.type);
  if (filters.dateFrom) result = result.filter(t => t.date >= filters.dateFrom);
  if (filters.dateTo) result = result.filter(t => t.date <= filters.dateTo);

  result.sort((a, b) => {
    let aVal: any = a[sort.field as keyof Transaction];
    let bVal: any = b[sort.field as keyof Transaction];
    if (sort.field === 'amount') { aVal = Number(aVal); bVal = Number(bVal); }
    if (aVal < bVal) return sort.direction === 'asc' ? -1 : 1;
    if (aVal > bVal) return sort.direction === 'asc' ? 1 : -1;
    return 0;
  });
  return result;
};

export const getDashboardStats = (transactions: Transaction[]) => {
  const income = transactions.filter(t => t.type === 'income').reduce((s, t) => s + t.amount, 0);
  const expenses = transactions.filter(t => t.type === 'expense').reduce((s, t) => s + t.amount, 0);
  const balance = income - expenses;
  const savingsRate = income > 0 ? (((income - expenses) / income) * 100).toFixed(1) : '0.0';
  return { income, expenses, balance, savingsRate };
};
