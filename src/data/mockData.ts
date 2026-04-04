export type TransactionType = 'income' | 'expense';

export interface Transaction {
  id: number;
  date: string;
  description: string;
  category: string;
  type: TransactionType;
  amount: number;
}

export const CATEGORIES: Record<TransactionType, string[]> = {
  income: ['Salary', 'Freelance', 'Investment', 'Other Income'],
  expense: ['Food & Dining', 'Transport', 'Entertainment', 'Utilities', 'Healthcare', 'Shopping', 'Travel', 'Education', 'Rent'],
};

export const ALL_CATEGORIES: string[] = [...CATEGORIES.income, ...CATEGORIES.expense];

export const CATEGORY_ICONS: Record<string, string> = {
  'Food & Dining': '🍔',
  Transport: '🚗',
  Entertainment: '🎬',
  Utilities: '💡',
  Healthcare: '⚕️',
  Shopping: '🛍️',
  Travel: '✈️',
  Education: '📚',
  Rent: '🏠',
  Salary: '💼',
  Freelance: '💻',
  Investment: '📈',
  'Other Income': '💰',
};

export const CATEGORY_COLORS: Record<string, string> = {
  'Food & Dining': '#f97316',
  Transport: '#3b82f6',
  Entertainment: '#a855f7',
  Utilities: '#06b6d4',
  Healthcare: '#10b981',
  Shopping: '#f43f5e',
  Travel: '#eab308',
  Education: '#6366f1',
  Rent: '#64748b',
  Salary: '#22c55e',
  Freelance: '#34d399',
  Investment: '#a3e635',
  'Other Income': '#fb923c',
};

export const generateId = () => Date.now();

export const INITIAL_TRANSACTIONS: Transaction[] = [
  // March 2026
  { id: 1,  date: '2026-03-31', description: 'Monthly Salary',           category: 'Salary',        type: 'income',  amount: 8500 },
  { id: 2,  date: '2026-03-30', description: 'Grocery Store',            category: 'Food & Dining', type: 'expense', amount: 145.50 },
  { id: 3,  date: '2026-03-28', description: 'Netflix Subscription',     category: 'Entertainment', type: 'expense', amount: 15.99 },
  { id: 4,  date: '2026-03-27', description: 'Uber Ride',                category: 'Transport',     type: 'expense', amount: 23.40 },
  { id: 5,  date: '2026-03-25', description: 'Freelance – Web Design',   category: 'Freelance',     type: 'income',  amount: 1200 },
  { id: 6,  date: '2026-03-24', description: 'Electric Bill',            category: 'Utilities',     type: 'expense', amount: 89.20 },
  { id: 7,  date: '2026-03-22', description: 'Restaurant Dinner',        category: 'Food & Dining', type: 'expense', amount: 78.60 },
  { id: 8,  date: '2026-03-20', description: 'Amazon Shopping',          category: 'Shopping',      type: 'expense', amount: 234.99 },
  { id: 9,  date: '2026-03-18', description: 'Doctor Visit',             category: 'Healthcare',    type: 'expense', amount: 120 },
  { id: 10, date: '2026-03-15', description: 'Apartment Rent',           category: 'Rent',          type: 'expense', amount: 1800 },
  { id: 11, date: '2026-03-12', description: 'Stock Dividend',           category: 'Investment',    type: 'income',  amount: 320 },
  { id: 12, date: '2026-03-10', description: 'Coffee Shop',              category: 'Food & Dining', type: 'expense', amount: 18.75 },
  { id: 13, date: '2026-03-08', description: 'Spotify Premium',          category: 'Entertainment', type: 'expense', amount: 9.99 },
  { id: 14, date: '2026-03-05', description: 'Bus Pass',                 category: 'Transport',     type: 'expense', amount: 45 },
  { id: 15, date: '2026-03-03', description: 'Online Course – React',    category: 'Education',     type: 'expense', amount: 49.99 },
  // February 2026
  { id: 16, date: '2026-02-28', description: 'Monthly Salary',           category: 'Salary',        type: 'income',  amount: 8500 },
  { id: 17, date: '2026-02-25', description: 'Weekend Trip – Flights',   category: 'Travel',        type: 'expense', amount: 380 },
  { id: 18, date: '2026-02-24', description: 'Grocery Store',            category: 'Food & Dining', type: 'expense', amount: 132.80 },
  { id: 19, date: '2026-02-22', description: 'Freelance – Logo Design',  category: 'Freelance',     type: 'income',  amount: 600 },
  { id: 20, date: '2026-02-20', description: 'Internet Bill',            category: 'Utilities',     type: 'expense', amount: 59.99 },
  { id: 21, date: '2026-02-18', description: 'Apartment Rent',           category: 'Rent',          type: 'expense', amount: 1800 },
  { id: 22, date: '2026-02-15', description: 'Clothing Store',           category: 'Shopping',      type: 'expense', amount: 189.50 },
  { id: 23, date: '2026-02-14', description: "Valentine's Dinner",       category: 'Food & Dining', type: 'expense', amount: 115 },
  { id: 24, date: '2026-02-12', description: 'Gym Membership',           category: 'Healthcare',    type: 'expense', amount: 35 },
  { id: 25, date: '2026-02-10', description: 'Electric Bill',            category: 'Utilities',     type: 'expense', amount: 94.50 },
  { id: 26, date: '2026-02-08', description: 'Movie Tickets',            category: 'Entertainment', type: 'expense', amount: 32 },
  { id: 27, date: '2026-02-05', description: 'Uber Eats',                category: 'Food & Dining', type: 'expense', amount: 42.30 },
  { id: 28, date: '2026-02-03', description: 'Stock Investment Return',  category: 'Investment',    type: 'income',  amount: 150 },
  // January 2026
  { id: 29, date: '2026-01-31', description: 'Monthly Salary',           category: 'Salary',        type: 'income',  amount: 8500 },
  { id: 30, date: '2026-01-28', description: 'New Year Shopping',        category: 'Shopping',      type: 'expense', amount: 456.20 },
  { id: 31, date: '2026-01-25', description: 'Grocery Store',            category: 'Food & Dining', type: 'expense', amount: 158.40 },
  { id: 32, date: '2026-01-22', description: 'Apartment Rent',           category: 'Rent',          type: 'expense', amount: 1800 },
  { id: 33, date: '2026-01-20', description: 'Freelance – Mobile App',   category: 'Freelance',     type: 'income',  amount: 2000 },
  { id: 34, date: '2026-01-18', description: 'Electric Bill',            category: 'Utilities',     type: 'expense', amount: 105.80 },
  { id: 35, date: '2026-01-15', description: 'Pharmacy',                 category: 'Healthcare',    type: 'expense', amount: 67.50 },
  { id: 36, date: '2026-01-12', description: 'Gaming Subscription',      category: 'Entertainment', type: 'expense', amount: 14.99 },
  { id: 37, date: '2026-01-10', description: 'Bus Pass',                 category: 'Transport',     type: 'expense', amount: 45 },
  { id: 38, date: '2026-01-08', description: 'Restaurant Lunch',         category: 'Food & Dining', type: 'expense', amount: 35.60 },
  { id: 39, date: '2026-01-05', description: 'Stock Dividend',           category: 'Investment',    type: 'income',  amount: 280 },
  // December 2025
  { id: 40, date: '2025-12-31', description: 'Monthly Salary',           category: 'Salary',        type: 'income',  amount: 8500 },
  { id: 41, date: '2025-12-28', description: 'Christmas Shopping',       category: 'Shopping',      type: 'expense', amount: 678.90 },
  { id: 42, date: '2025-12-25', description: 'Holiday Dinner',           category: 'Food & Dining', type: 'expense', amount: 210 },
  { id: 43, date: '2025-12-22', description: 'Apartment Rent',           category: 'Rent',          type: 'expense', amount: 1800 },
  { id: 44, date: '2025-12-20', description: 'Year-End Bonus',           category: 'Other Income',  type: 'income',  amount: 3000 },
  { id: 45, date: '2025-12-18', description: 'Flight Tickets – Holiday', category: 'Travel',        type: 'expense', amount: 520 },
  { id: 46, date: '2025-12-15', description: 'Electric Bill',            category: 'Utilities',     type: 'expense', amount: 112.40 },
  { id: 47, date: '2025-12-12', description: 'Netflix Annual Plan',      category: 'Entertainment', type: 'expense', amount: 139 },
  { id: 48, date: '2025-12-10', description: 'Grocery Store',            category: 'Food & Dining', type: 'expense', amount: 175.50 },
  { id: 49, date: '2025-12-08', description: 'Uber Ride',                category: 'Transport',     type: 'expense', amount: 19.80 },
  { id: 50, date: '2025-12-05', description: 'Freelance – UI/UX Design', category: 'Freelance',     type: 'income',  amount: 900 },
  // November 2025
  { id: 51, date: '2025-11-30', description: 'Monthly Salary',           category: 'Salary',        type: 'income',  amount: 8500 },
  { id: 52, date: '2025-11-28', description: 'Black Friday Shopping',    category: 'Shopping',      type: 'expense', amount: 543.20 },
  { id: 53, date: '2025-11-25', description: 'Thanksgiving Dinner',      category: 'Food & Dining', type: 'expense', amount: 185 },
  { id: 54, date: '2025-11-22', description: 'Apartment Rent',           category: 'Rent',          type: 'expense', amount: 1800 },
  { id: 55, date: '2025-11-20', description: 'Internet Bill',            category: 'Utilities',     type: 'expense', amount: 59.99 },
  { id: 56, date: '2025-11-18', description: 'Gym Membership',           category: 'Healthcare',    type: 'expense', amount: 35 },
  { id: 57, date: '2025-11-15', description: 'Grocery Store',            category: 'Food & Dining', type: 'expense', amount: 128.60 },
  { id: 58, date: '2025-11-12', description: 'Stock Dividend',           category: 'Investment',    type: 'income',  amount: 295 },
  { id: 59, date: '2025-11-10', description: 'Concert Tickets',          category: 'Entertainment', type: 'expense', amount: 95 },
  { id: 60, date: '2025-11-08', description: 'Freelance – Content',      category: 'Freelance',     type: 'income',  amount: 450 },
  { id: 61, date: '2025-11-05', description: 'Taxi',                     category: 'Transport',     type: 'expense', amount: 28.50 },
  // October 2025
  { id: 62, date: '2025-10-31', description: 'Monthly Salary',           category: 'Salary',        type: 'income',  amount: 8500 },
  { id: 63, date: '2025-10-28', description: 'Halloween Party Supplies', category: 'Shopping',      type: 'expense', amount: 89.90 },
  { id: 64, date: '2025-10-25', description: 'Grocery Store',            category: 'Food & Dining', type: 'expense', amount: 142.30 },
  { id: 65, date: '2025-10-22', description: 'Apartment Rent',           category: 'Rent',          type: 'expense', amount: 1800 },
  { id: 66, date: '2025-10-20', description: 'Electric Bill',            category: 'Utilities',     type: 'expense', amount: 98.70 },
  { id: 67, date: '2025-10-18', description: 'Doctor Check-up',          category: 'Healthcare',    type: 'expense', amount: 150 },
  { id: 68, date: '2025-10-15', description: 'Bus Pass',                 category: 'Transport',     type: 'expense', amount: 45 },
  { id: 69, date: '2025-10-12', description: 'Freelance – Branding',     category: 'Freelance',     type: 'income',  amount: 750 },
  { id: 70, date: '2025-10-10', description: 'Online Course – Python',   category: 'Education',     type: 'expense', amount: 39.99 },
  { id: 71, date: '2025-10-08', description: 'Restaurant',               category: 'Food & Dining', type: 'expense', amount: 65.40 },
  { id: 72, date: '2025-10-05', description: 'Stock Dividend',           category: 'Investment',    type: 'income',  amount: 260 },
];
