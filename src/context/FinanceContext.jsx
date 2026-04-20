// FinanceContext.jsx
// Global state for all transactions and budget, persisted to localStorage.

import { createContext, useContext, useState, useEffect } from 'react';
import { v4 as uuidv4 } from 'uuid';

// Sample data so the app looks populated on first load
const SAMPLE_TRANSACTIONS = [
  { id: uuidv4(), title: 'Salary', amount: 50000, category: 'Income', type: 'income', date: '2026-03-01', notes: 'Monthly salary', recurring: true },
  { id: uuidv4(), title: 'Rent', amount: 15000, category: 'Rent', type: 'expense', date: '2026-03-02', notes: 'Monthly rent', recurring: true },
  { id: uuidv4(), title: 'Groceries', amount: 2500, category: 'Food', type: 'expense', date: '2026-03-05', notes: 'Weekly groceries', recurring: false },
  { id: uuidv4(), title: 'Netflix', amount: 649, category: 'Subscriptions', type: 'expense', date: '2026-03-06', notes: 'Netflix subscription', recurring: true },
  { id: uuidv4(), title: 'Gym Membership', amount: 1200, category: 'Health', type: 'expense', date: '2026-03-07', notes: 'Monthly gym', recurring: true },
  { id: uuidv4(), title: 'Uber ride', amount: 350, category: 'Travel', type: 'expense', date: '2026-03-10', notes: 'Office commute', recurring: false },
  { id: uuidv4(), title: 'Amazon shopping', amount: 3200, category: 'Shopping', type: 'expense', date: '2026-03-12', notes: 'Electronics', recurring: false },
  { id: uuidv4(), title: 'Freelance project', amount: 12000, category: 'Income', type: 'income', date: '2026-03-15', notes: 'Web dev project', recurring: false },
  { id: uuidv4(), title: 'Electricity bill', amount: 1800, category: 'Utilities', type: 'expense', date: '2026-03-17', notes: 'Monthly electricity', recurring: true },
  { id: uuidv4(), title: 'Movie tickets', amount: 600, category: 'Entertainment', type: 'expense', date: '2026-03-20', notes: 'Weekend outing', recurring: false },
];

// Create the context
const FinanceContext = createContext(null);

// Load from localStorage or use sample data
function loadTransactions() {
  try {
    const saved = localStorage.getItem('ft_transactions');
    return saved ? JSON.parse(saved) : SAMPLE_TRANSACTIONS;
  } catch {
    return SAMPLE_TRANSACTIONS;
  }
}

function loadBudget() {
  try {
    const saved = localStorage.getItem('ft_budget');
    return saved ? Number(saved) : 50000;
  } catch {
    return 50000;
  }
}

// Provider component
export function FinanceProvider({ children }) {
  const [transactions, setTransactions] = useState(loadTransactions);
  const [budget, setBudgetState] = useState(loadBudget);

  // Persist transactions to localStorage on every change
  useEffect(() => {
    localStorage.setItem('ft_transactions', JSON.stringify(transactions));
  }, [transactions]);

  // Persist budget to localStorage on every change
  useEffect(() => {
    localStorage.setItem('ft_budget', String(budget));
  }, [budget]);

  // Add a new transaction
  function addTransaction(txData) {
    const newTx = { ...txData, id: uuidv4() };
    setTransactions(prev => [newTx, ...prev]);
  }

  // Delete a transaction by id
  function deleteTransaction(id) {
    setTransactions(prev => prev.filter(tx => tx.id !== id));
  }

  // Update an existing transaction by id
  function updateTransaction(id, updatedData) {
    setTransactions(prev =>
      prev.map(tx => (tx.id === id ? { ...tx, ...updatedData } : tx))
    );
  }

  // Update the monthly budget
  function setBudget(amount) {
    setBudgetState(Number(amount));
  }

  const value = {
    transactions,
    budget,
    addTransaction,
    deleteTransaction,
    updateTransaction,
    setBudget,
  };

  return (
    <FinanceContext.Provider value={value}>
      {children}
    </FinanceContext.Provider>
  );
}

// Custom hook to access the finance context
export function useFinance() {
  const ctx = useContext(FinanceContext);
  if (!ctx) throw new Error('useFinance must be used inside FinanceProvider');
  return ctx;
}
