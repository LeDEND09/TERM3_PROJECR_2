// Budget.jsx
// Set monthly budget and view detailed breakdown.

import { useState } from 'react';
import { motion } from 'framer-motion';
import { toast } from 'react-toastify';
import { MdSave, MdPieChart } from 'react-icons/md';
import { useFinance } from '../../context/FinanceContext';
import { useBudget } from '../../hooks/useBudget';
import { useCurrency } from '../../hooks/useCurrency';
import BudgetCard from '../../components/BudgetCard/BudgetCard';
import './Budget.css';

function Budget() {
  const { budget, setBudget } = useFinance();
  const { byCategory, totalExpenses } = useBudget();
  const { formatINR } = useCurrency();
  const [inputBudget, setInputBudget] = useState(budget);

  function handleSave() {
    if (!inputBudget || inputBudget <= 0) {
      toast.error('Please enter a valid budget amount');
      return;
    }
    setBudget(inputBudget);
    toast.success('Budget updated!');
  }

  const CATEGORY_COLORS = {
    Food: '#6c63ff', Travel: '#f857a6', Rent: '#00d4ff',
    Shopping: '#ff9f43', Entertainment: '#00e676', Health: '#ff5370',
    Utilities: '#a29bfe', Subscriptions: '#fd79a8',
  };

  const categoryEntries = Object.entries(byCategory).sort((a, b) => b[1] - a[1]);

  return (
    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 0.3 }}>
      <div className="page-header">
        <div>
          <h1 className="page-title">Budget</h1>
          <p className="page-subtitle">Set and track your monthly spending limit</p>
        </div>
      </div>

      <div className="budget-page-grid">
        {/* Left: set budget */}
        <div className="card budget-set-card">
          <h3 className="budget-set-title">Monthly Budget</h3>
          <p className="budget-set-sub">Set your spending limit for the month</p>
          <div className="form-group budget-input-group">
            <label>Budget Amount (₹)</label>
            <input
              type="number"
              value={inputBudget}
              min={0}
              onChange={e => setInputBudget(Number(e.target.value))}
              style={{ fontSize: '1.2rem', fontWeight: 700 }}
            />
          </div>
          <button className="btn btn-primary" onClick={handleSave} style={{ marginTop: 8 }}>
            <MdSave size={17} /> Save Budget
          </button>
          <div className="divider" />
          <div className="budget-current-info">
            <span>Current: <strong>{formatINR(budget)}</strong></span>
            <span>Spent: <strong style={{ color: 'var(--accent-red)' }}>{formatINR(totalExpenses)}</strong></span>
          </div>
        </div>

        {/* Right: budget card */}
        <BudgetCard />
      </div>

      {/* Category breakdown */}
      {categoryEntries.length > 0 && (
        <div className="card" style={{ marginTop: 24 }}>
          <div className="cat-breakdown-header">
            <MdPieChart size={18} style={{ color: 'var(--accent-purple)' }} />
            <h3>Spending Breakdown</h3>
          </div>
          <div className="cat-breakdown-list">
            {categoryEntries.map(([cat, amount]) => {
              const percent = totalExpenses > 0 ? (amount / totalExpenses) * 100 : 0;
              const color = CATEGORY_COLORS[cat] || '#6c63ff';
              return (
                <div key={cat} className="cat-item">
                  <div className="cat-item-top">
                    <span className="cat-name">{cat}</span>
                    <span className="cat-amount">{formatINR(amount)}</span>
                  </div>
                  <div className="progress-bar-wrap">
                    <div
                      className="progress-bar-fill"
                      style={{ width: `${percent}%`, background: color }}
                    />
                  </div>
                  <div className="cat-percent">{percent.toFixed(1)}% of total spending</div>
                </div>
              );
            })}
          </div>
        </div>
      )}
    </motion.div>
  );
}

export default Budget;
