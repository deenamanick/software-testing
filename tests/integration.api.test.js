const request = require('supertest');
const app = require('../src/app');
const store = require('../src/store');

describe('Wallet API Integration Tests', () => {
  beforeEach(() => {
    store.clear();
  });

  test('GET /api/health should return OK', async () => {
    const res = await request(app).get('/api/health');
    expect(res.statusCode).toBe(200);
    expect(res.body.status).toBe('OK');
  });

  test('POST /api/users should create user', async () => {
    const res = await request(app)
      .post('/api/users')
      .send({ userId: 'tester' });
    expect(res.statusCode).toBe(201);
    expect(res.body.id).toBe('tester');
  });

  // TODO: Students - fix this incomplete test
  test('POST /api/deposit should update balance', async () => {
    // 1. Create user first
    await request(app).post('/api/users').send({ userId: 'alice' });
    
    // 2. Perform deposit
    const res = await request(app)
      .post('/api/deposit')
      .send({ userId: 'alice', amount: 50 });

    // 3. Add expectations here
    // expect(res.statusCode).toBe(200);
    // ...
  });
});
