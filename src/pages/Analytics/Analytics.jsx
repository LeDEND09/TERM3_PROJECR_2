// Analytics.jsx
// Detailed charts page + currency converter widget.

import { motion } from 'framer-motion';
import { useBudget } from '../../hooks/useBudget';
import { useCurrency } from '../../hooks/useCurrency';
import SpendingPieChart from '../../components/Charts/SpendingPieChart';
import MonthlyLineChart from '../../components/Charts/MonthlyLineChart';
import IncomeExpenseBarChart from '../../components/Charts/IncomeExpenseBarChart';
import CurrencyConverter from '../../components/CurrencyConverter/CurrencyConverter';
import '../../components/Charts/Charts.css';
import '../../components/CurrencyConverter/CurrencyConverter.css';
import './Analytics.css';

function Analytics() {
  const { totalIncome, totalExpenses, netBalance, monthlyExpenses, byCategory } = useBudget();
  const { formatINR } = useCurrency();

  const topCategories = Object.entries(byCategory).sort((a, b) => b[1] - a[1]).slice(0, 3);

  return (
    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 0.3 }}>
      <div className="page-header">
        <div>
          <h1 className="page-title">Analytics</h1>
          <p className="page-subtitle">Deep dive into your financial patterns</p>
        </div>
      </div>

      {/* Summary stats row */}
      <div className="analytics-stats">
        <div className="analytics-stat">
          <span className="analytics-stat-label">Total Income</span>
          <span className="analytics-stat-value income">{formatINR(totalIncome)}</span>
        </div>
        <div className="analytics-stat-divider" />
        <div className="analytics-stat">
          <span className="analytics-stat-label">Total Expenses</span>
          <span className="analytics-stat-value expense">{formatINR(totalExpenses)}</span>
        </div>
        <div className="analytics-stat-divider" />
        <div className="analytics-stat">
          <span className="analytics-stat-label">Net Balance</span>
          <span className={`analytics-stat-value ${netBalance >= 0 ? 'income' : 'expense'}`}>{formatINR(netBalance)}</span>
        </div>
        <div className="analytics-stat-divider" />
        <div className="analytics-stat">
          <span className="analytics-stat-label">This Month</span>
          <span className="analytics-stat-value expense">{formatINR(monthlyExpenses)}</span>
        </div>
      </div>

      {/* Top 3 categories */}
      {topCategories.length > 0 && (
        <div className="card analytics-top-cats" style={{ marginBottom: 20 }}>
          <h3 className="chart-title" style={{ marginBottom: 12 }}>🏆 Top Spending Categories</h3>
          <div className="top-cats-row">
            {topCategories.map(([cat, amt], i) => (
              <div key={cat} className="top-cat-card">
                <span className="top-cat-rank">#{i + 1}</span>
                <span className="top-cat-name">{cat}</span>
                <span className="top-cat-amt">{formatINR(amt)}</span>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Charts grid */}
      <div className="charts-grid">
        <SpendingPieChart />
        <IncomeExpenseBarChart />
      </div>
      <div style={{ marginBottom: 24 }}>
        <MonthlyLineChart />
      </div>

      {/* Currency converter */}
      <CurrencyConverter />
    </motion.div>
  );
}

export default Analytics;
