require('dotenv').config();
const createTable = require('./models/country');
const express = require('express');
const countryRoutes = require('./routes/countries');


const app = express();
app.use(express.json());

(async () => {
  try {
    await createTable();
    console.log('✅ countries table created or already exists');
  } catch (err) {
    console.error('❌ Error creating table:', err.message);
  }
})();

app.use('/countries', countryRoutes);



app.get('/status', async (req, res) => {
  const db = require('./db');
  const [rows] = await db.query('SELECT COUNT(*) as total, MAX(last_refreshed_at) as last_refreshed FROM countries');
  res.json({ total_countries: rows[0].total, last_refreshed_at: rows[0].last_refreshed });
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => console.log(`Server running on port ${PORT}`));
