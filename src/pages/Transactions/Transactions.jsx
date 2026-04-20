// Transactions.jsx
// Full transaction list with search, filters, sorting, and count.

import { motion, AnimatePresence } from 'framer-motion';
import { Link } from 'react-router-dom';
import { MdAddCircle } from 'react-icons/md';
import { useTransactions } from '../../hooks/useTransactions';
import SearchBar from '../../components/SearchBar/SearchBar';
import Filters from '../../components/Filters/Filters';
import TransactionCard from '../../components/TransactionCard/TransactionCard';
import './Transactions.css';

function Transactions() {
  const {
    filteredTransactions,
    search, setSearch,
    filterCategory, setFilterCategory,
    filterType, setFilterType,
    filterDateFrom, setFilterDateFrom,
    filterDateTo, setFilterDateTo,
    sortBy, setSortBy,
    sortOrder, setSortOrder,
    resetFilters,
  } = useTransactions();

  return (
    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 0.3 }}>
      {/* Header */}
      <div className="page-header">
        <div>
          <h1 className="page-title">Transactions</h1>
          <p className="page-subtitle">{filteredTransactions.length} transaction{filteredTransactions.length !== 1 ? 's' : ''} found</p>
        </div>
        <Link to="/transactions/new" className="btn btn-primary">
          <MdAddCircle size={18} /> Add New
        </Link>
      </div>

      {/* Search bar */}
      <div style={{ marginBottom: 12 }}>
        <SearchBar value={search} onChange={setSearch} />
      </div>

      {/* Filters */}
      <div style={{ marginBottom: 20 }}>
        <Filters
          filterCategory={filterCategory} setFilterCategory={setFilterCategory}
          filterType={filterType} setFilterType={setFilterType}
          filterDateFrom={filterDateFrom} setFilterDateFrom={setFilterDateFrom}
          filterDateTo={filterDateTo} setFilterDateTo={setFilterDateTo}
          sortBy={sortBy} setSortBy={setSortBy}
          sortOrder={sortOrder} setSortOrder={setSortOrder}
          onReset={resetFilters}
        />
      </div>

      {/* Transaction list */}
      {filteredTransactions.length === 0 ? (
        <div className="empty-state card">
          <span className="empty-state-icon">🔍</span>
          <h3>No transactions found</h3>
          <p>Try adjusting your search or filters.</p>
        </div>
      ) : (
        <div className="tx-list">
          <AnimatePresence>
            {filteredTransactions.map(tx => (
              <TransactionCard key={tx.id} transaction={tx} />
            ))}
          </AnimatePresence>
        </div>
      )}
    </motion.div>
  );
}

export default Transactions;
