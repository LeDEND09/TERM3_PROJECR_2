// Dashboard.jsx
// Main dashboard: key metric cards + 3 charts + recent transactions.

import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { MdAddCircle, MdTrendingUp, MdTrendingDown, MdAccountBalanceWallet, MdCategory } from 'react-icons/md';
import { useFinance } from '../../context/FinanceContext';
import { useBudget } from '../../hooks/useBudget';
import { useCurrency } from '../../hooks/useCurrency';
import SpendingPieChart from '../../components/Charts/SpendingPieChart';
import MonthlyLineChart from '../../components/Charts/MonthlyLineChart';
import IncomeExpenseBarChart from '../../components/Charts/IncomeExpenseBarChart';
import TransactionCard from '../../components/TransactionCard/TransactionCard';
import BudgetCard from '../../components/BudgetCard/BudgetCard';
import '../../components/Charts/Charts.css';
import './Dashboard.css';

// Animated metric card component
function MetricCard({ icon, label, value, color, index }) {
  return (
    <motion.div
      className="metric-card"
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: index * 0.08, duration: 0.35 }}
      style={{ '--accent-color': color }}
    >
      <div className="metric-icon" style={{ background: `${color}18`, color }}>
        {icon}
      </div>
      <div className="metric-label">{label}</div>
      <div className="metric-value" style={{ color }}>
        {value}
      </div>
    </motion.div>
  );
}

function Dashboard() {
  const { transactions } = useFinance();
  const { totalIncome, totalExpenses, netBalance, topCategory } = useBudget();
  const { formatINR } = useCurrency();

  const recentTransactions = transactions.slice(0, 5);

  const metrics = [
    { icon: <MdTrendingUp />, label: 'Total Income', value: formatINR(totalIncome), color: '#00e676' },
    { icon: <MdTrendingDown />, label: 'Total Expenses', value: formatINR(totalExpenses), color: '#ff5370' },
    { icon: <MdAccountBalanceWallet />, label: 'Net Balance', value: formatINR(netBalance), color: netBalance >= 0 ? '#6c63ff' : '#ff9f43' },
    { icon: <MdCategory />, label: 'Top Category', value: topCategory, color: '#00d4ff' },
  ];

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.3 }}
    >
      {/* Header */}
      <div className="page-header">
        <div>
          <h1 className="page-title">Dashboard</h1>
          <p className="page-subtitle">Your financial overview at a glance</p>
        </div>
        <Link to="/transactions/new" className="btn btn-primary">
          <MdAddCircle size={18} /> Add Transaction
        </Link>
      </div>

      {/* Metric cards */}
      <div className="metrics-grid">
        {metrics.map((m, i) => (
          <MetricCard key={m.label} {...m} index={i} />
        ))}
      </div>

      {/* Budget card */}
      <div style={{ marginBottom: 24 }}>
        <BudgetCard />
      </div>

      {/* Charts */}
      <div className="charts-grid">
        <SpendingPieChart />
        <IncomeExpenseBarChart />
      </div>
      <div style={{ marginBottom: 24 }}>
        <MonthlyLineChart />
      </div>

      {/* Recent transactions */}
      <div className="card" style={{ padding: 0, overflow: 'hidden' }}>
        <div className="recent-header">
          <h3>Recent Transactions</h3>
          <Link to="/transactions" className="btn btn-secondary btn-sm">View All</Link>
        </div>
        {recentTransactions.length === 0 ? (
          <div className="empty-state">
            <span className="empty-state-icon">💸</span>
            <h3>No transactions yet</h3>
            <p>Start by adding your first transaction.</p>
          </div>
        ) : (
          <div className="recent-list">
            {recentTransactions.map(tx => (
              <TransactionCard key={tx.id} transaction={tx} />
            ))}
          </div>
        )}
      </div>
    </motion.div>
  );
}

export default Dashboard;
