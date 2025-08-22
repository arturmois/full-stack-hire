const express = require('express');
const fs = require('fs');
const path = require('path');
const router = express.Router();
const DATA_PATH = path.join(__dirname, '../../../data/items.json');

// Cache implementation
let statsCache = null;
let lastModified = null;

// Function to calculate stats
function calculateStats(items) {
  return {
    total: items.length,
    averagePrice: items.length > 0
      ? items.reduce((acc, cur) => acc + cur.price, 0) / items.length
      : 0,
    categories: [...new Set(items.map(item => item.category))],
    priceRange: items.length > 0
      ? {
        min: Math.min(...items.map(item => item.price)),
        max: Math.max(...items.map(item => item.price))
      }
      : { min: 0, max: 0 }
  };
}

// GET /api/stats
router.get('/', async (req, res, next) => {
  try {
    // Check if file was modified since last cache
    const stats = await fs.promises.stat(DATA_PATH);
    const fileModified = stats.mtime.getTime();

    // Use cache if file hasn't been modified
    if (statsCache && lastModified && fileModified <= lastModified) {
      return res.json({
        ...statsCache,
        cached: true,
        lastUpdated: new Date(lastModified).toISOString()
      });
    }

    // Read file and calculate new stats
    const raw = await fs.promises.readFile(DATA_PATH, 'utf8');
    const items = JSON.parse(raw);

    // Calculate and cache stats
    statsCache = calculateStats(items);
    lastModified = fileModified;

    res.json({
      ...statsCache,
      cached: false,
      lastUpdated: new Date(lastModified).toISOString()
    });

  } catch (err) {
    next(err);
  }
});

module.exports = router;