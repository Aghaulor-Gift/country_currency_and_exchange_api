// utils/imageGen.js
const fs = require('fs');
const path = require('path');

/**
 * Generates a text-based summary file instead of a PNG.
 * Works everywhere without needing native dependencies.
 */
exports.generateSummaryImage = async (countries) => {
  const top5 = countries
    .filter(c => c.estimated_gdp)
    .sort((a, b) => b.estimated_gdp - a.estimated_gdp)
    .slice(0, 5);

  const total = countries.length;
  const timestamp = new Date().toISOString();

  let content = `=== Country Summary ===\n\n`;
  content += `Total Countries: ${total}\n`;
  content += `Last Refresh: ${timestamp}\n\n`;
  content += `Top 5 Countries by Estimated GDP:\n`;

  top5.forEach((c, i) => {
    content += `${i + 1}. ${c.name} — GDP: ${c.estimated_gdp?.toFixed(2) || 0}\n`;
  });

  const cacheDir = path.join(__dirname, '../cache');
  if (!fs.existsSync(cacheDir)) fs.mkdirSync(cacheDir);
  fs.writeFileSync(path.join(cacheDir, 'summary.txt'), content);

  console.log('✅ Summary file generated at cache/summary.txt');
};