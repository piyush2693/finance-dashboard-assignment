export const MONTHS = ['Nov', 'Dec', 'Jan', 'Feb', 'Mar', 'Apr']
export const MONTH_KEYS = ['2025-11', '2025-12', '2026-01', '2026-02', '2026-03', '2026-04']

export const CATEGORIES = [
  'Food', 'Transport', 'Salary', 'Freelance',
  'Shopping', 'Utilities', 'Entertainment', 'Health', 'Other',
]

export const CATEGORY_COLORS = {
  Food: '#f0c040',
  Transport: '#4d9fff',
  Salary: '#22c07a',
  Freelance: '#22c07a',
  Shopping: '#f25c6e',
  Utilities: '#a78bfa',
  Entertainment: '#6c63ff',
  Health: '#4d9fff',
  Other: '#545770',
}

export const INITIAL_TRANSACTIONS = [
  { id: 1,  description: 'Monthly Salary',       date: '2026-04-01', amount: 75000, type: 'income',  category: 'Salary' },
  { id: 2,  description: 'Groceries - DMart',    date: '2026-04-02', amount: 3200,  type: 'expense', category: 'Food' },
  { id: 3,  description: 'Uber ride to office',  date: '2026-04-02', amount: 280,   type: 'expense', category: 'Transport' },
  { id: 4,  description: 'Netflix subscription', date: '2026-04-03', amount: 649,   type: 'expense', category: 'Entertainment' },
  { id: 5,  description: 'Freelance UI project', date: '2026-04-04', amount: 18000, type: 'income',  category: 'Freelance' },
  { id: 6,  description: 'Amazon order',         date: '2026-04-05', amount: 4500,  type: 'expense', category: 'Shopping' },
  { id: 7,  description: 'Electricity bill',     date: '2026-04-06', amount: 1800,  type: 'expense', category: 'Utilities' },
  { id: 8,  description: 'Restaurant dinner',    date: '2026-04-08', amount: 1200,  type: 'expense', category: 'Food' },
  { id: 9,  description: 'Metro card recharge',  date: '2026-04-10', amount: 500,   type: 'expense', category: 'Transport' },
  { id: 10, description: 'Pharmacy',             date: '2026-04-11', amount: 750,   type: 'expense', category: 'Health' },
  { id: 11, description: 'Monthly Salary',       date: '2026-03-01', amount: 75000, type: 'income',  category: 'Salary' },
  { id: 12, description: 'Rent',                 date: '2026-03-02', amount: 18000, type: 'expense', category: 'Utilities' },
  { id: 13, description: 'Swiggy',               date: '2026-03-15', amount: 2100,  type: 'expense', category: 'Food' },
  { id: 14, description: 'Freelance design',     date: '2026-03-20', amount: 12000, type: 'income',  category: 'Freelance' },
  { id: 15, description: 'Gym membership',       date: '2026-03-25', amount: 1500,  type: 'expense', category: 'Health' },
  { id: 16, description: 'Monthly Salary',       date: '2026-02-01', amount: 75000, type: 'income',  category: 'Salary' },
  { id: 17, description: 'Zomato orders',        date: '2026-02-10', amount: 3400,  type: 'expense', category: 'Food' },
  { id: 18, description: 'New headphones',       date: '2026-02-14', amount: 8999,  type: 'expense', category: 'Shopping' },
  { id: 19, description: 'Monthly Salary',       date: '2026-01-01', amount: 70000, type: 'income',  category: 'Salary' },
  { id: 20, description: 'Vacation - Manali',    date: '2026-01-15', amount: 15000, type: 'expense', category: 'Entertainment' },
  { id: 21, description: 'Monthly Salary',       date: '2025-12-01', amount: 70000, type: 'income',  category: 'Salary' },
  { id: 22, description: 'Festival shopping',    date: '2025-12-20', amount: 12000, type: 'expense', category: 'Shopping' },
  { id: 23, description: 'Year-end bonus',       date: '2025-12-31', amount: 25000, type: 'income',  category: 'Salary' },
  { id: 24, description: 'Monthly Salary',       date: '2025-11-01', amount: 70000, type: 'income',  category: 'Salary' },
  { id: 25, description: 'Car service',          date: '2025-11-15', amount: 4500,  type: 'expense', category: 'Transport' },
]
