import request from 'supertest';
import { app } from '../index';

describe('API Integration Tests', () => {
  describe('Health Check', () => {
    it('GET /health should return status ok', async () => {
      const response = await request(app).get('/health');
      expect(response.status).toBe(200);
      expect(response.body).toEqual({ status: 'ok' });
    });
  });

  describe('Users API', () => {
    it('GET /api/users should return empty array initially', async () => {
      const response = await request(app).get('/api/users');
      expect(response.status).toBe(200);
      expect(Array.isArray(response.body)).toBe(true);
      expect(response.body).toEqual([]);
    });

    it('should have Content-Type application/json', async () => {
      const response = await request(app).get('/api/users');
      expect(response.type).toMatch(/json/);
    });
  });

  describe('Not Found Routes', () => {
    it('should return 404 for undefined routes', async () => {
      const response = await request(app).get('/api/undefined-route');
      expect(response.status).toBe(404);
    });
  });
});
