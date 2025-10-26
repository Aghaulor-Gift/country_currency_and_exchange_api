const db = require('../db');
const { fetchAndProcessCountries } = require('../utils/fetchData');
const { generateSummaryImage } = require('../utils/imageGen');

exports.refreshCountries = async (req, res) => {
  try {
    const countries = await fetchAndProcessCountries();
    // Insert/update MySQL
    for (const c of countries) {
      await db.query(
        `INSERT INTO countries 
        (name, capital, region, population, currency_code, exchange_rate, estimated_gdp, flag_url, last_refreshed_at)
        VALUES (?, ?, ?, ?, ?, ?, ?, ?, NOW())
        ON DUPLICATE KEY UPDATE
        capital=VALUES(capital), region=VALUES(region), population=VALUES(population),
        currency_code=VALUES(currency_code), exchange_rate=VALUES(exchange_rate),
        estimated_gdp=VALUES(estimated_gdp), flag_url=VALUES(flag_url), last_refreshed_at=NOW()`,
        [c.name, c.capital, c.region, c.population, c.currency_code, c.exchange_rate, c.estimated_gdp, c.flag_url]
      );
    }

    await generateSummaryImage(countries);
    res.json({ message: 'Countries refreshed successfully', total: countries.length });
  } catch (err) {
    console.error(err);
    res.status(503).json({ error: "External data source unavailable", details: err.message });
  }
};

exports.getCountries = async (req, res) => {
  try {
    let query = 'SELECT * FROM countries';
    const params = [];
    const filters = [];
    if (req.query.region) filters.push(`region = ?`);
    if (req.query.currency) filters.push(`currency_code = ?`);
    if (filters.length) query += ' WHERE ' + filters.join(' AND ');

    if (req.query.sort === 'gdp_desc') query += ' ORDER BY estimated_gdp DESC';

    const [rows] = await db.query(query, [req.query.region, req.query.currency].filter(Boolean));
    res.json(rows);
  } catch (err) {
    res.status(500).json({ error: 'Internal server error', details: err.message });
  }
};

exports.getCountryByName = async (req, res) => {
  try {
    const [rows] = await db.query('SELECT * FROM countries WHERE name = ?', [req.params.name]);
    if (!rows.length) return res.status(404).json({ error: 'Country not found' });
    res.json(rows[0]);
  } catch (err) {
    res.status(500).json({ error: 'Internal server error', details: err.message });
  }
};

exports.deleteCountry = async (req, res) => {
  try {
    const [result] = await db.query('DELETE FROM countries WHERE name = ?', [req.params.name]);
    if (!result.affectedRows) return res.status(404).json({ error: 'Country not found' });
    res.json({ message: 'Country deleted successfully' });
  } catch (err) {
    res.status(500).json({ error: 'Internal server error', details: err.message });
  }
};

exports.getSummaryImage = async (req, res) => {
  const fs = require('fs');
  const path = './cache/summary.png';
  if (!fs.existsSync(path)) return res.status(404).json({ error: 'Summary image not found' });
  res.sendFile(path, { root: '.' });
};
