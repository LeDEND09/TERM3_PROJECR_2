// TransactionCard.jsx
// Displays a single transaction with edit and delete actions.

import { motion } from 'framer-motion';
import { MdEdit, MdDelete, MdAutorenew } from 'react-icons/md';
import { useNavigate } from 'react-router-dom';
import { useFinance } from '../../context/FinanceContext';
import { useCurrency } from '../../hooks/useCurrency';
import { toast } from 'react-toastify';
import './TransactionCard.css';

function TransactionCard({ transaction }) {
  const { deleteTransaction } = useFinance();
  const { formatINR } = useCurrency();
  const navigate = useNavigate();

  const isIncome = transaction.type === 'income';

  function handleDelete() {
    if (window.confirm(`Delete "${transaction.title}"?`)) {
      deleteTransaction(transaction.id);
      toast.success('Transaction deleted');
    }
  }

  function handleEdit() {
    navigate(`/transactions/new?edit=${transaction.id}`);
  }

  // Category emoji map
  const categoryEmoji = {
    Food: '🍔', Travel: '✈️', Rent: '🏠', Shopping: '🛍️',
    Entertainment: '🎬', Health: '💊', Utilities: '⚡', Subscriptions: '📱',
    Income: '💵',
  };

  return (
    <motion.div
      className="transaction-card"
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, x: -20 }}
      transition={{ duration: 0.2 }}
    >
      {/* Left: category icon */}
      <div className="tx-icon">
        {categoryEmoji[transaction.category] || '💳'}
      </div>

      {/* Middle: info */}
      <div className="tx-info">
        <div className="tx-title-row">
          <span className="tx-title">{transaction.title}</span>
          {transaction.recurring && (
            <span className="badge badge-recurring">
              <MdAutorenew size={11} /> Recurring
            </span>
          )}
        </div>
        <div className="tx-meta">
          <span className="badge badge-category">{transaction.category}</span>
          <span className="tx-date">{new Date(transaction.date).toLocaleDateString('en-IN', { day: 'numeric', month: 'short', year: 'numeric' })}</span>
        </div>
        {transaction.notes && (
          <p className="tx-notes">{transaction.notes}</p>
        )}
      </div>

      {/* Right: amount + actions */}
      <div className="tx-right">
        <div className={`tx-amount ${isIncome ? 'income' : 'expense'}`}>
          {isIncome ? '+' : '-'}{formatINR(transaction.amount)}
        </div>
        <div className="tx-actions">
          <button className="btn btn-icon btn-secondary" onClick={handleEdit} title="Edit">
            <MdEdit size={15} />
          </button>
          <button className="btn btn-icon btn-danger" onClick={handleDelete} title="Delete">
            <MdDelete size={15} />
          </button>
        </div>
      </div>
    </motion.div>
  );
}

export default TransactionCard;
