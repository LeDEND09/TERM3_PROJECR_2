// AddTransaction.jsx
// Form to add a new transaction OR edit an existing one.
// Uses react-hook-form + yup validation.
// Reads ?edit=<id> query param to toggle edit mode.

import { useEffect } from 'react';
import { useForm } from 'react-hook-form';
import { yupResolver } from '@hookform/resolvers/yup';
import * as yup from 'yup';
import { useNavigate, useSearchParams } from 'react-router-dom';
import { motion } from 'framer-motion';
import { toast } from 'react-toastify';
import { MdSave, MdArrowBack } from 'react-icons/md';
import { useFinance } from '../../context/FinanceContext';
import './AddTransaction.css';

// Categories list
const CATEGORIES = ['Food', 'Travel', 'Rent', 'Shopping', 'Entertainment', 'Health', 'Utilities', 'Subscriptions'];

// Yup validation schema
const schema = yup.object({
  title: yup.string().required('Title is required').min(2, 'Must be at least 2 characters'),
  amount: yup.number().typeError('Amount must be a number').positive('Must be positive').required('Amount is required'),
  category: yup.string().required('Category is required'),
  type: yup.string().oneOf(['income', 'expense']).required(),
  date: yup.string().required('Date is required'),
  notes: yup.string(),
  recurring: yup.boolean(),
});

function AddTransaction() {
  const { addTransaction, updateTransaction, transactions } = useFinance();
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  const editId = searchParams.get('edit');

  // react-hook-form setup
  const { register, handleSubmit, reset, formState: { errors } } = useForm({
    resolver: yupResolver(schema),
    defaultValues: {
      title: '', amount: '', category: 'Food',
      type: 'expense', date: new Date().toISOString().split('T')[0],
      notes: '', recurring: false,
    },
  });

  // Pre-fill form if editing an existing transaction
  useEffect(() => {
    if (editId) {
      const tx = transactions.find(t => t.id === editId);
      if (tx) reset(tx);
    }
  }, [editId, transactions, reset]);

  // Submit handler
  function onSubmit(data) {
    if (editId) {
      updateTransaction(editId, data);
      toast.success('Transaction updated!');
    } else {
      addTransaction(data);
      toast.success('Transaction added!');
    }
    navigate('/transactions');
  }

  return (
    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 0.3 }}>
      <div className="page-header">
        <div>
          <h1 className="page-title">{editId ? 'Edit Transaction' : 'Add Transaction'}</h1>
          <p className="page-subtitle">{editId ? 'Update the transaction details' : 'Record a new income or expense'}</p>
        </div>
        <button className="btn btn-secondary" onClick={() => navigate(-1)}>
          <MdArrowBack size={16} /> Back
        </button>
      </div>

      <div className="add-tx-form-wrap">
        <form className="add-tx-form card" onSubmit={handleSubmit(onSubmit)} noValidate>

          {/* Type toggle */}
          <div className="type-toggle">
            <label className="type-btn">
              <input type="radio" value="expense" {...register('type')} />
              <span>💸 Expense</span>
            </label>
            <label className="type-btn">
              <input type="radio" value="income" {...register('type')} />
              <span>💵 Income</span>
            </label>
          </div>

          {/* Two-column grid */}
          <div className="form-grid">
            {/* Title */}
            <div className="form-group">
              <label>Title *</label>
              <input type="text" placeholder="e.g. Grocery shopping" {...register('title')} />
              {errors.title && <span className="error-msg">{errors.title.message}</span>}
            </div>

            {/* Amount */}
            <div className="form-group">
              <label>Amount (₹) *</label>
              <input type="number" placeholder="0" min={0} {...register('amount')} />
              {errors.amount && <span className="error-msg">{errors.amount.message}</span>}
            </div>

            {/* Category */}
            <div className="form-group">
              <label>Category *</label>
              <select {...register('category')}>
                {CATEGORIES.map(c => <option key={c} value={c}>{c}</option>)}
              </select>
              {errors.category && <span className="error-msg">{errors.category.message}</span>}
            </div>

            {/* Date */}
            <div className="form-group">
              <label>Date *</label>
              <input type="date" {...register('date')} />
              {errors.date && <span className="error-msg">{errors.date.message}</span>}
            </div>
          </div>

          {/* Notes */}
          <div className="form-group">
            <label>Notes</label>
            <textarea placeholder="Optional notes about this transaction..." {...register('notes')} />
          </div>

          {/* Recurring */}
          <label className="recurring-check">
            <input type="checkbox" {...register('recurring')} />
            <span>🔁 Mark as recurring expense</span>
          </label>

          {/* Submit */}
          <button type="submit" className="btn btn-primary" style={{ alignSelf: 'flex-start', padding: '12px 28px' }}>
            <MdSave size={17} /> {editId ? 'Update' : 'Save'} Transaction
          </button>
        </form>
      </div>
    </motion.div>
  );
}

export default AddTransaction;
