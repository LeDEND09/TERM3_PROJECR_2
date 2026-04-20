// api.js
// Axios calls to the Currency Exchange API.

import axios from 'axios';

const BASE_URL = 'https://api.exchangerate-api.com/v4/latest';

// Fetch exchange rates for a given base currency
export async function getExchangeRates(baseCurrency = 'INR') {
  const response = await axios.get(`${BASE_URL}/${baseCurrency}`);
  return response.data.rates; // returns an object: { USD: 0.012, EUR: 0.011, ... }
}
