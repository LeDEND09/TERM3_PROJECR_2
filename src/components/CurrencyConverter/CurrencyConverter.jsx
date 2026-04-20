// CurrencyConverter.jsx
// Allows users to convert an amount from INR to other currencies via API.

import { useState, useEffect } from 'react';
import { MdSwapHoriz, MdCurrencyExchange } from 'react-icons/md';
import { getExchangeRates } from '../../services/api';
import './CurrencyConverter.css';

const POPULAR_CURRENCIES = ['USD', 'EUR', 'GBP', 'JPY', 'AUD', 'CAD', 'SGD', 'AED', 'CHF'];

function CurrencyConverter() {
  const [amount, setAmount] = useState(1000);
  const [targetCurrency, setTargetCurrency] = useState('USD');
  const [rates, setRates] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  // Fetch rates on mount and when target currency changes
  useEffect(() => {
    async function fetchRates() {
      setLoading(true);
      setError('');
      try {
        const data = await getExchangeRates('INR');
        setRates(data);
      } catch {
        setError('Could not fetch rates. Check your connection.');
      } finally {
        setLoading(false);
      }
    }
    fetchRates();
  }, []);

  const convertedAmount = rates && rates[targetCurrency]
    ? (amount * rates[targetCurrency]).toFixed(2)
    : null;

  return (
    <div className="card currency-converter">
      <div className="cc-header">
        <MdCurrencyExchange size={20} className="cc-icon" />
        <h3>Currency Converter</h3>
      </div>

      <div className="cc-body">
        {/* Amount input */}
        <div className="form-group">
          <label>Amount (₹ INR)</label>
          <input
            type="number"
            value={amount}
            min={0}
            onChange={e => setAmount(Number(e.target.value))}
          />
        </div>

        {/* Swap icon */}
        <div className="cc-swap">
          <MdSwapHoriz size={24} />
        </div>

        {/* Target currency */}
        <div className="form-group">
          <label>Convert to</label>
          <select value={targetCurrency} onChange={e => setTargetCurrency(e.target.value)}>
            {POPULAR_CURRENCIES.map(c => (
              <option key={c} value={c}>{c}</option>
            ))}
          </select>
        </div>
      </div>

      {/* Result */}
      <div className="cc-result">
        {loading && <div className="spinner" style={{ width: 24, height: 24, margin: '0 auto' }} />}
        {error && <div className="cc-error">{error}</div>}
        {!loading && !error && convertedAmount && (
          <div className="cc-converted">
            <span className="cc-from">₹{Number(amount).toLocaleString('en-IN')}</span>
            <span className="cc-equals">=</span>
            <span className="cc-to">{convertedAmount} {targetCurrency}</span>
          </div>
        )}
        {rates && (
          <div className="cc-rate">
            Rate: 1 INR = {rates[targetCurrency]?.toFixed(6)} {targetCurrency}
          </div>
        )}
      </div>
    </div>
  );
}

export default CurrencyConverter;
