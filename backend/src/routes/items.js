const express = require('express');
const fs = require('fs');
const path = require('path');
const router = express.Router();
const { validate } = require('../middleware/validation');
const {
  createItemSchema,
  updateItemSchema,
  getItemsQuerySchema,
  itemIdParamSchema
} = require('../schemas/itemSchemas');

const DATA_PATH = path.join(__dirname, '../../../data/items.json');

async function readData() {
  const raw = await fs.promises.readFile(DATA_PATH);
  return JSON.parse(raw);
}

// GET /api/items
router.get('/', validate({ query: getItemsQuerySchema }), async (req, res, next) => {
  try {
    const data = await readData();
    const { limit, q } = req.query;
    let results = data;

    if (q) {
      results = results.filter(item => item.name.toLowerCase().includes(q.toLowerCase()));
    }

    if (limit) {
      results = results.slice(0, limit);
    }

    res.json(results);
  } catch (err) {
    next(err);
  }
});

// GET /api/items/:id
router.get('/:id', validate({ params: itemIdParamSchema }), async (req, res, next) => {
  try {
    const data = await readData();
    const item = data.find(i => i.id === req.params.id);
    if (!item) {
      const err = new Error('Item not found');
      err.status = 404;
      throw err;
    }
    res.json(item);
  } catch (err) {
    next(err);
  }
});

// POST /api/items
router.post('/', validate({ body: createItemSchema }), async (req, res, next) => {
  try {
    const item = req.body;
    const data = await readData();
    item.id = Date.now();
    data.push(item);
    await fs.promises.writeFile(DATA_PATH, JSON.stringify(data, null, 2));
    res.status(201).json(item);
  } catch (err) {
    next(err);
  }
});

// PUT /api/items/:id
router.put('/:id', validate({
  params: itemIdParamSchema,
  body: updateItemSchema
}), async (req, res, next) => {
  try {
    const data = await readData();
    const itemIndex = data.findIndex(i => i.id === req.params.id);

    if (itemIndex === -1) {
      const err = new Error('Item not found');
      err.status = 404;
      throw err;
    }

    const updatedItem = { ...data[itemIndex], ...req.body };
    data[itemIndex] = updatedItem;

    await fs.promises.writeFile(DATA_PATH, JSON.stringify(data, null, 2));
    res.json(updatedItem);
  } catch (err) {
    next(err);
  }
});

module.exports = router;