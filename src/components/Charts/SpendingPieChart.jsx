// SpendingPieChart.jsx
// Pie chart showing spending broken down by category.

import { PieChart, Pie, Cell, Tooltip, Legend, ResponsiveContainer } from 'recharts';
import { useBudget } from '../../hooks/useBudget';

const COLORS = ['#6c63ff', '#f857a6', '#00d4ff', '#00e676', '#ff9f43', '#ff5370', '#a29bfe', '#fd79a8'];

function SpendingPieChart() {
  const { byCategory } = useBudget();

  const data = Object.entries(byCategory).map(([name, value]) => ({ name, value }));

  if (data.length === 0) {
    return <div className="empty-state"><span className="empty-state-icon">📊</span><p>No expense data yet</p></div>;
  }

  return (
    <div className="card chart-card">
      <h3 className="chart-title">Spending by Category</h3>
      <ResponsiveContainer width="100%" height={260}>
        <PieChart>
          <Pie
            data={data}
            cx="50%"
            cy="50%"
            innerRadius={65}
            outerRadius={95}
            paddingAngle={3}
            dataKey="value"
          >
            {data.map((_, index) => (
              <Cell key={index} fill={COLORS[index % COLORS.length]} />
            ))}
          </Pie>
          <Tooltip
            formatter={(val) => [`₹${val.toLocaleString('en-IN')}`, 'Amount']}
            contentStyle={{ background: '#12121e', border: '1px solid rgba(255,255,255,0.08)', borderRadius: 8, color: '#f0f0ff' }}
          />
          <Legend
            wrapperStyle={{ fontSize: '0.78rem', color: '#9090b0' }}
          />
        </PieChart>
      </ResponsiveContainer>
    </div>
  );
}

export default SpendingPieChart;
