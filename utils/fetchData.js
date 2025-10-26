const axios = require('axios');

exports.fetchAndProcessCountries = async () => {
  const countryRes = await axios.get('https://restcountries.com/v2/all?fields=name,capital,region,population,flag,currencies');
  const exchangeRes = await axios.get('https://open.er-api.com/v6/latest/USD');
  const exchangeRates = exchangeRes.data.rates;

  return countryRes.data.map(c => {
    const currency = c.currencies?.[0]?.code || null;
    const rate = currency ? exchangeRates[currency] || null : null;
    const multiplier = Math.random() * (2000 - 1000) + 1000;
    return {
      name: c.name,
      capital: c.capital || null,
      region: c.region || null,
      population: c.population,
      currency_code: currency,
      exchange_rate: rate,
      estimated_gdp: rate ? (c.population * multiplier / rate) : null,
      flag_url: c.flag || null
    };
  });
};
