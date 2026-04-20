// useTransactions.js
// Custom hook for filtering, searching, and sorting transactions.

import { useState, useMemo } from 'react';
import { useFinance } from '../context/FinanceContext';
import { useDebounce } from './useDebounce';

export function useTransactions() {
  const { transactions } = useFinance();

  const [search, setSearch] = useState('');
  const [filterCategory, setFilterCategory] = useState('All');
  const [filterType, setFilterType] = useState('All');
  const [filterDateFrom, setFilterDateFrom] = useState('');
  const [filterDateTo, setFilterDateTo] = useState('');
  const [sortBy, setSortBy] = useState('date'); // 'date' | 'amount' | 'category'
  const [sortOrder, setSortOrder] = useState('desc'); // 'asc' | 'desc'

  const debouncedSearch = useDebounce(search, 300);

  // Apply filters and sorting using useMemo for performance
  const filteredTransactions = useMemo(() => {
    let result = [...transactions];

    // Search by title or notes
    if (debouncedSearch) {
      const q = debouncedSearch.toLowerCase();
      result = result.filter(
        tx =>
          tx.title.toLowerCase().includes(q) ||
          (tx.notes && tx.notes.toLowerCase().includes(q))
      );
    }

    // Filter by category
    if (filterCategory !== 'All') {
      result = result.filter(tx => tx.category === filterCategory);
    }

    // Filter by type
    if (filterType !== 'All') {
      result = result.filter(tx => tx.type === filterType);
    }

    // Filter by date range
    if (filterDateFrom) {
      result = result.filter(tx => tx.date >= filterDateFrom);
    }
    if (filterDateTo) {
      result = result.filter(tx => tx.date <= filterDateTo);
    }

    // Sort results
    result.sort((a, b) => {
      let cmp = 0;
      if (sortBy === 'date') cmp = a.date.localeCompare(b.date);
      if (sortBy === 'amount') cmp = a.amount - b.amount;
      if (sortBy === 'category') cmp = a.category.localeCompare(b.category);
      return sortOrder === 'asc' ? cmp : -cmp;
    });

    return result;
  }, [transactions, debouncedSearch, filterCategory, filterType, filterDateFrom, filterDateTo, sortBy, sortOrder]);

  // Reset all filters
  function resetFilters() {
    setSearch('');
    setFilterCategory('All');
    setFilterType('All');
    setFilterDateFrom('');
    setFilterDateTo('');
    setSortBy('date');
    setSortOrder('desc');
  }

  return {
    filteredTransactions,
    search, setSearch,
    filterCategory, setFilterCategory,
    filterType, setFilterType,
    filterDateFrom, setFilterDateFrom,
    filterDateTo, setFilterDateTo,
    sortBy, setSortBy,
    sortOrder, setSortOrder,
    resetFilters,
  };
}
