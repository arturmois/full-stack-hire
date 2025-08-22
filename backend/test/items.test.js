const request = require('supertest');
const app = require('../src/index');

describe('Items API', () => {
  test('should create a new item', async () => {
    const item = {
      name: 'Test Item',
      description: 'This is a test item with a longer description',
      price: 100,
      category: 'Test Category'
    };

    const response = await request(app)
      .post('/api/items')
      .send(item);

    expect(response.status).toBe(201);
    expect(response.body.name).toBe(item.name);
    expect(response.body.price).toBe(item.price);
    expect(response.body.id).toBeDefined();
  });

  test('should get all items', async () => {
    const response = await request(app).get('/api/items');

    expect(response.status).toBe(200);
    expect(Array.isArray(response.body)).toBe(true);
  });

  test('should get item by id', async () => {
    const response = await request(app).get('/api/items/1');

    expect(response.status).toBe(200);
    expect(response.body.id).toBe(1);
  });

  test('should return 404 for non-existent item', async () => {
    const response = await request(app).get('/api/items/9999');

    expect(response.status).toBe(404);
  });

  test('should filter items by search query', async () => {
    const response = await request(app).get('/api/items?q=laptop');

    expect(response.status).toBe(200);
    expect(Array.isArray(response.body)).toBe(true);
  });

  test('should return 400 for invalid item data', async () => {
    const invalidItem = {
      name: 'x',
      description: 'short',
      price: -10
    };

    const response = await request(app)
      .post('/api/items')
      .send(invalidItem);

    expect(response.status).toBe(400);
    expect(response.body.error).toBe('Dados de entrada inválidos');
    expect(response.body.details).toBeDefined();
    expect(Array.isArray(response.body.details)).toBe(true);
    expect(response.body.details.length).toBeGreaterThan(0);
  });
});