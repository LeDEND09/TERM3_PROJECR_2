// useBudget.js
// Custom hook for budget calculations.

import { useMemo } from 'react';
import { useFinance } from '../context/FinanceContext';

export function useBudget() {
  const { transactions, budget } = useFinance();

  const calculations = useMemo(() => {
    // Sum all expense transactions for the current month
    const now = new Date();
    const currentMonth = `${now.getFullYear()}-${String(now.getMonth() + 1).padStart(2, '0')}`;

    const monthlyExpenses = transactions
      .filter(tx => tx.type === 'expense' && tx.date.startsWith(currentMonth))
      .reduce((sum, tx) => sum + tx.amount, 0);

    const totalIncome = transactions
      .filter(tx => tx.type === 'income')
      .reduce((sum, tx) => sum + tx.amount, 0);

    const totalExpenses = transactions
      .filter(tx => tx.type === 'expense')
      .reduce((sum, tx) => sum + tx.amount, 0);

    const netBalance = totalIncome - totalExpenses;

    const remaining = budget - monthlyExpenses;
    const percentUsed = budget > 0 ? Math.min((monthlyExpenses / budget) * 100, 100) : 0;

    // Spending broken down by category
    const byCategory = {};
    transactions
      .filter(tx => tx.type === 'expense')
      .forEach(tx => {
        byCategory[tx.category] = (byCategory[tx.category] || 0) + tx.amount;
      });

    const topCategory = Object.entries(byCategory).sort((a, b) => b[1] - a[1])[0];

    return {
      monthlyExpenses,
      totalIncome,
      totalExpenses,
      netBalance,
      remaining,
      percentUsed,
      byCategory,
      topCategory: topCategory ? topCategory[0] : '—',
      isOverBudget: monthlyExpenses > budget,
    };
  }, [transactions, budget]);

  return calculations;
}
