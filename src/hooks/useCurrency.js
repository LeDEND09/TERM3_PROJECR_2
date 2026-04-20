// useCurrency.js
// Custom hook for formatting amounts as Indian Rupees.

export function useCurrency() {
  // Format number as ₹ with Indian locale
  function formatINR(amount) {
    if (amount == null || isNaN(amount)) return '₹0';
    return new Intl.NumberFormat('en-IN', {
      style: 'currency',
      currency: 'INR',
      maximumFractionDigits: 0,
    }).format(amount);
  }

  // Format a generic amount in any currency
  function formatAmount(amount, currency = 'INR') {
    if (amount == null || isNaN(amount)) return `0`;
    return new Intl.NumberFormat('en-IN', {
      style: 'currency',
      currency,
      maximumFractionDigits: 2,
    }).format(amount);
  }

  return { formatINR, formatAmount };
}
