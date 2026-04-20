// BudgetCard.jsx
// Shows monthly budget usage with a progress bar.

import { useBudget } from '../../hooks/useBudget';
import { useCurrency } from '../../hooks/useCurrency';
import './BudgetCard.css';

function BudgetCard() {
  const { monthlyExpenses, remaining, percentUsed, isOverBudget } = useBudget();
  const { formatINR } = useCurrency();
  const { budget } = useBudget();

  return (
    <div className="budget-card card">
      <div className="budget-header">
        <span className="budget-label">Monthly Budget</span>
        <span className={`budget-status ${isOverBudget ? 'over' : 'ok'}`}>
          {isOverBudget ? '⚠️ Over Budget' : '✅ On Track'}
        </span>
      </div>

      <div className="budget-numbers">
        <div>
          <div className="budget-spent">{formatINR(monthlyExpenses)}</div>
          <div className="budget-meta">spent this month</div>
        </div>
        <div style={{ textAlign: 'right' }}>
          <div className={`budget-remaining ${isOverBudget ? 'over' : ''}`}>
            {isOverBudget ? `-${formatINR(Math.abs(remaining))}` : formatINR(remaining)}
          </div>
          <div className="budget-meta">{isOverBudget ? 'over budget' : 'remaining'}</div>
        </div>
      </div>

      <div className="progress-bar-wrap">
        <div
          className={`progress-bar-fill ${isOverBudget ? 'danger' : ''}`}
          style={{ width: `${percentUsed}%` }}
        />
      </div>

      <div className="budget-percent">
        {percentUsed.toFixed(1)}% used
      </div>
    </div>
  );
}

export default BudgetCard;
