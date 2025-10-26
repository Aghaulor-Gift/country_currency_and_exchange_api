const pool = require('../db');

const createTable = async () => {
  const sql = `
    CREATE TABLE IF NOT EXISTS countries (
      id INT AUTO_INCREMENT PRIMARY KEY,
      name VARCHAR(255) NOT NULL,
      capital VARCHAR(255),
      region VARCHAR(100),
      population BIGINT NOT NULL,
      currency_code VARCHAR(10),
      exchange_rate DECIMAL(30,10),
      estimated_gdp DECIMAL(30,2),
      flag_url VARCHAR(512),
      last_refreshed_at DATETIME,
      UNIQUE KEY unique_name (name)
    ) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;
  `;
  await pool.query(sql);
};

module.exports = createTable;
