export const formatCurrency = (amount, showSign = false) => {
  const formatted = new Intl.NumberFormat('en-US', {
    style: 'currency', currency: 'USD', minimumFractionDigits: 2,
  }).format(Math.abs(amount));
  if (showSign && amount > 0) return `+${formatted}`;
  if (showSign && amount < 0) return `-${formatted}`;
  return formatted;
};

export const formatDate = (isoDate) => {
  return new Date(isoDate + 'T00:00:00').toLocaleDateString('en-US', {
    month: 'short', day: 'numeric', year: 'numeric',
  });
};

export const formatDateShort = (isoDate) => {
  return new Date(isoDate + 'T00:00:00').toLocaleDateString('en-US', {
    month: 'short', day: 'numeric',
  });
};

export const getMonthLabel = (year, month) => {
  return new Date(year, month - 1, 1).toLocaleDateString('en-US', { month: 'short', year: '2-digit' });
};

/** Returns { income, expenses, net } for a given YYYY-MM */
export const getMonthStats = (transactions, yearMonth) => {
  const filtered = transactions.filter(t => t.date.startsWith(yearMonth));
  const income = filtered.filter(t => t.type === 'income').reduce((s, t) => s + t.amount, 0);
  const expenses = filtered.filter(t => t.type === 'expense').reduce((s, t) => s + t.amount, 0);
  return { income, expenses, net: income - expenses };
};

/** Returns last N month keys as 'YYYY-MM' sorted ascending */
export const getLastNMonths = (n) => {
  const months = [];
  const now = new Date('2026-04-01'); // fixed reference date
  for (let i = n - 1; i >= 0; i--) {
    const d = new Date(now.getFullYear(), now.getMonth() - i, 1);
    const y = d.getFullYear();
    const m = String(d.getMonth() + 1).padStart(2, '0');
    months.push(`${y}-${m}`);
  }
  return months;
};

/** Returns spending by category for expense transactions */
export const getCategoryTotals = (transactions) => {
  const totals = {};
  transactions.filter(t => t.type === 'expense').forEach(t => {
    totals[t.category] = (totals[t.category] || 0) + t.amount;
  });
  return Object.entries(totals).sort((a, b) => b[1] - a[1]);
};

export const getTrend = (current, previous) => {
  if (previous === 0) return { pct: 0, dir: 'neutral' };
  const pct = ((current - previous) / previous) * 100;
  return { pct: Math.abs(pct).toFixed(1), dir: pct >= 0 ? 'up' : 'down' };
};

export const exportToCSV = (transactions) => {
  const headers = ['Date', 'Description', 'Category', 'Type', 'Amount'];
  const rows = transactions.map(t => [t.date, `"${t.description}"`, t.category, t.type, t.amount]);
  const csv = [headers, ...rows].map(r => r.join(',')).join('\n');
  const blob = new Blob([csv], { type: 'text/csv' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = `transactions_${new Date().toISOString().slice(0, 10)}.csv`;
  a.click();
  URL.revokeObjectURL(url);
};

export const applyFilters = (transactions, filters, sort) => {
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
    let aVal = a[sort.field];
    let bVal = b[sort.field];
    if (sort.field === 'amount') { aVal = Number(aVal); bVal = Number(bVal); }
    if (aVal < bVal) return sort.direction === 'asc' ? -1 : 1;
    if (aVal > bVal) return sort.direction === 'asc' ? 1 : -1;
    return 0;
  });
  return result;
};

export const getDashboardStats = (transactions) => {
  const income = transactions.filter(t => t.type === 'income').reduce((s, t) => s + t.amount, 0);
  const expenses = transactions.filter(t => t.type === 'expense').reduce((s, t) => s + t.amount, 0);
  const balance = income - expenses;
  const savingsRate = income > 0 ? (((income - expenses) / income) * 100).toFixed(1) : 0;
  return { income, expenses, balance, savingsRate };
};
