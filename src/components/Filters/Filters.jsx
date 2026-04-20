// Filters.jsx
// Category, type, date range filters and sort options.

import { MdFilterList, MdSort, MdRefresh } from 'react-icons/md';
import './Filters.css';

const CATEGORIES = ['All', 'Food', 'Travel', 'Rent', 'Shopping', 'Entertainment', 'Health', 'Utilities', 'Subscriptions'];
const TYPES = ['All', 'income', 'expense'];
const SORT_OPTIONS = [
  { value: 'date', label: 'Date' },
  { value: 'amount', label: 'Amount' },
  { value: 'category', label: 'Category' },
];

function Filters({
  filterCategory, setFilterCategory,
  filterType, setFilterType,
  filterDateFrom, setFilterDateFrom,
  filterDateTo, setFilterDateTo,
  sortBy, setSortBy,
  sortOrder, setSortOrder,
  onReset,
}) {
  return (
    <div className="filters-bar">
      {/* Category filter */}
      <div className="filter-group">
        <MdFilterList className="filter-icon" size={16} />
        <select value={filterCategory} onChange={e => setFilterCategory(e.target.value)}>
          {CATEGORIES.map(c => (
            <option key={c} value={c}>{c === 'All' ? 'All Categories' : c}</option>
          ))}
        </select>
      </div>

      {/* Type filter */}
      <div className="filter-group">
        <select value={filterType} onChange={e => setFilterType(e.target.value)}>
          {TYPES.map(t => (
            <option key={t} value={t}>
              {t === 'All' ? 'All Types' : t.charAt(0).toUpperCase() + t.slice(1)}
            </option>
          ))}
        </select>
      </div>

      {/* Date range */}
      <div className="filter-group">
        <input
          type="date"
          value={filterDateFrom}
          onChange={e => setFilterDateFrom(e.target.value)}
          title="From date"
          style={{ width: 140 }}
        />
      </div>
      <div className="filter-group">
        <input
          type="date"
          value={filterDateTo}
          onChange={e => setFilterDateTo(e.target.value)}
          title="To date"
          style={{ width: 140 }}
        />
      </div>

      {/* Sort */}
      <div className="filter-group">
        <MdSort className="filter-icon" size={16} />
        <select value={sortBy} onChange={e => setSortBy(e.target.value)}>
          {SORT_OPTIONS.map(s => (
            <option key={s.value} value={s.value}>{s.label}</option>
          ))}
        </select>
        <button
          className="btn btn-secondary btn-sm sort-order-btn"
          onClick={() => setSortOrder(o => o === 'asc' ? 'desc' : 'asc')}
          title={`Sort ${sortOrder === 'asc' ? 'Descending' : 'Ascending'}`}
        >
          {sortOrder === 'asc' ? '↑' : '↓'}
        </button>
      </div>

      {/* Reset */}
      <button className="btn btn-secondary btn-sm" onClick={onReset} title="Reset all filters">
        <MdRefresh size={15} /> Reset
      </button>
    </div>
  );
}

export default Filters;
