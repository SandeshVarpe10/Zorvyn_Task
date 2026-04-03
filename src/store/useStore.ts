import { create } from 'zustand';
import { persist } from 'zustand/middleware';

export type TransactionType = 'income' | 'expense';

export interface Transaction {
  id: string;
  amount: number;
  date: string;
  category: string;
  type: TransactionType;
  description: string;
}

export type Role = 'viewer' | 'admin';

interface AppState {
  transactions: Transaction[];
  role: Role;
  setRole: (role: Role) => void;
  addTransaction: (transaction: Omit<Transaction, 'id'>) => void;
  updateTransaction: (id: string, transaction: Partial<Transaction>) => void;
  deleteTransaction: (id: string) => void;
}

// Initial dummy data to show something on first load
// TODO: Hook this up to a real backend API later
const initialTransactions: Transaction[] = [
  { id: '1', amount: 82500, date: '2024-03-01', category: 'Salary', type: 'income', description: 'TechCorp Salary' },
  { id: '2', amount: 15500, date: '2024-03-02', category: 'Freelance', type: 'income', description: 'Freelance client payment' },
  { id: '3', amount: 18000, date: '2024-03-05', category: 'Housing', type: 'expense', description: 'Flat Rent' },
  { id: '4', amount: 1250, date: '2024-03-08', category: 'Groceries', type: 'expense', description: 'Dmart groceries' },
  { id: '5', amount: 899, date: '2024-03-10', category: 'Utilities', type: 'expense', description: 'Jio Wifi Recharge' },
  { id: '6', amount: 450, date: '2024-03-15', category: 'Food', type: 'expense', description: 'Swiggy order' },
  { id: '7', amount: 2100, date: '2024-03-20', category: 'Groceries', type: 'expense', description: 'Blinkit daily needs' },
  { id: '8', amount: 150, date: '2024-03-22', category: 'Transport', type: 'expense', description: 'Uber auto fare' },
  { id: '9', amount: 350, date: '2024-03-25', category: 'Entertainment', type: 'expense', description: 'Movie tickets' },
];

export const useStore = create<AppState>()(
  persist(
    (set) => ({
      transactions: initialTransactions,
      role: 'viewer',
      setRole: (role) => set({ role }),
      addTransaction: (tx) =>
        set((state) => ({
          transactions: [
            ...state.transactions,
            { ...tx, id: crypto.randomUUID() },
          ],
        })),
      updateTransaction: (id, txUpdate) =>
        set((state) => ({
          transactions: state.transactions.map((tx) =>
            tx.id === id ? { ...tx, ...txUpdate } : tx
          ),
        })),
      deleteTransaction: (id) =>
        set((state) => ({
          transactions: state.transactions.filter((tx) => tx.id !== id),
        })),
    }),
    {
      name: 'finance-dashboard-data',
    }
  )
);
