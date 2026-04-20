// MonthlyLineChart.jsx
// Line chart showing total spending per month.

import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Area, AreaChart } from 'recharts';
import { useFinance } from '../../context/FinanceContext';
import { useMemo } from 'react';
import { format, parseISO } from 'date-fns';

function MonthlyLineChart() {
  const { transactions } = useFinance();

  // Group expense amounts by month
  const data = useMemo(() => {
    const monthly = {};
    transactions
      .filter(tx => tx.type === 'expense')
      .forEach(tx => {
        const month = format(parseISO(tx.date), 'MMM yy');
        monthly[month] = (monthly[month] || 0) + tx.amount;
      });
    return Object.entries(monthly).map(([month, amount]) => ({ month, amount }));
  }, [transactions]);

  if (data.length === 0) {
    return <div className="empty-state"><span className="empty-state-icon">📈</span><p>No data yet</p></div>;
  }

  return (
    <div className="card chart-card">
      <h3 className="chart-title">Monthly Spending Trend</h3>
      <ResponsiveContainer width="100%" height={260}>
        <AreaChart data={data} margin={{ top: 10, right: 10, left: 0, bottom: 0 }}>
          <defs>
            <linearGradient id="colorAmount" x1="0" y1="0" x2="0" y2="1">
              <stop offset="5%" stopColor="#6c63ff" stopOpacity={0.3} />
              <stop offset="95%" stopColor="#6c63ff" stopOpacity={0} />
            </linearGradient>
          </defs>
          <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.04)" />
          <XAxis dataKey="month" tick={{ fill: '#9090b0', fontSize: 12 }} axisLine={false} tickLine={false} />
          <YAxis tick={{ fill: '#9090b0', fontSize: 11 }} axisLine={false} tickLine={false} tickFormatter={v => `₹${v >= 1000 ? (v/1000)+'K' : v}`} />
          <Tooltip
            formatter={(val) => [`₹${val.toLocaleString('en-IN')}`, 'Expenses']}
            contentStyle={{ background: '#12121e', border: '1px solid rgba(255,255,255,0.08)', borderRadius: 8, color: '#f0f0ff' }}
          />
          <Area type="monotone" dataKey="amount" stroke="#6c63ff" strokeWidth={2.5} fill="url(#colorAmount)" dot={{ fill: '#6c63ff', r: 4 }} activeDot={{ r: 6 }} />
        </AreaChart>
      </ResponsiveContainer>
    </div>
  );
}

export default MonthlyLineChart;
