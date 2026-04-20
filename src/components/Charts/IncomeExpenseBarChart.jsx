// IncomeExpenseBarChart.jsx
// Bar chart comparing total income vs total expenses per month.

import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts';
import { useFinance } from '../../context/FinanceContext';
import { useMemo } from 'react';
import { format, parseISO } from 'date-fns';

function IncomeExpenseBarChart() {
  const { transactions } = useFinance();

  // Group income and expenses by month
  const data = useMemo(() => {
    const monthly = {};
    transactions.forEach(tx => {
      const month = format(parseISO(tx.date), 'MMM yy');
      if (!monthly[month]) monthly[month] = { month, income: 0, expense: 0 };
      if (tx.type === 'income') monthly[month].income += tx.amount;
      else monthly[month].expense += tx.amount;
    });
    return Object.values(monthly);
  }, [transactions]);

  if (data.length === 0) {
    return <div className="empty-state"><span className="empty-state-icon">📊</span><p>No data yet</p></div>;
  }

  return (
    <div className="card chart-card">
      <h3 className="chart-title">Income vs Expenses</h3>
      <ResponsiveContainer width="100%" height={260}>
        <BarChart data={data} margin={{ top: 10, right: 10, left: 0, bottom: 0 }} barGap={4}>
          <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.04)" />
          <XAxis dataKey="month" tick={{ fill: '#9090b0', fontSize: 12 }} axisLine={false} tickLine={false} />
          <YAxis tick={{ fill: '#9090b0', fontSize: 11 }} axisLine={false} tickLine={false} tickFormatter={v => `₹${v >= 1000 ? (v/1000)+'K' : v}`} />
          <Tooltip
            formatter={(val, name) => [`₹${val.toLocaleString('en-IN')}`, name.charAt(0).toUpperCase() + name.slice(1)]}
            contentStyle={{ background: '#12121e', border: '1px solid rgba(255,255,255,0.08)', borderRadius: 8, color: '#f0f0ff' }}
          />
          <Legend wrapperStyle={{ fontSize: '0.78rem', color: '#9090b0' }} />
          <Bar dataKey="income" fill="#00e676" radius={[4, 4, 0, 0]} opacity={0.85} />
          <Bar dataKey="expense" fill="#ff5370" radius={[4, 4, 0, 0]} opacity={0.85} />
        </BarChart>
      </ResponsiveContainer>
    </div>
  );
}

export default IncomeExpenseBarChart;
