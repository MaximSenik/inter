const request = require('supertest');
const app = require('../index');

describe('Stock Controller', () => {
  test('should add a stock', async () => {
    const response = await request(app)
      .post('/api/stocks/add')
      .send({ symbol: 'AAPL', name: 'Apple Inc.' });
    expect(response.statusCode).toBe(201);
    expect(response.body.message).toBe('Stock added successfully');
    expect(response.body.symbol).toBe('AAPL');
  });

  test('should get stock list', async () => {
    const response = await request(app).get('/api/stocks/list');
    expect(response.statusCode).toBe(200);
    expect(response.body.stocks).toBeDefined();
  });
});
