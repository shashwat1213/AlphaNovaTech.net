/**
 * Health Endpoint Integration Tests
 * Tests the /api/health endpoint
 */

import { describe, test, expect } from '@jest/globals';
import request from 'supertest';
import app from '../../app.js';

describe('Health Endpoint', () => {
  describe('GET /api/health', () => {
    test('should return 200 status code', async () => {
      const response = await request(app).get('/api/health');
      expect(response.status).toBe(200);
    });

    test('should return success response structure', async () => {
      const response = await request(app).get('/api/health');
      
      expect(response.body).toHaveProperty('success');
      expect(response.body).toHaveProperty('data');
      expect(response.body).toHaveProperty('message');
      expect(response.body.success).toBe(true);
    });

    test('should return health data with required fields', async () => {
      const response = await request(app).get('/api/health');
      
      const { data } = response.body;
      expect(data).toHaveProperty('status');
      expect(data).toHaveProperty('timestamp');
      expect(data).toHaveProperty('uptime');
      expect(data).toHaveProperty('environment');
      expect(data).toHaveProperty('database');
    });

    test('should return correct data types', async () => {
      const response = await request(app).get('/api/health');
      
      const { data } = response.body;
      expect(typeof data.status).toBe('string');
      expect(typeof data.timestamp).toBe('string');
      expect(typeof data.uptime).toBe('number');
      expect(typeof data.environment).toBe('string');
      expect(typeof data.database).toBe('string');
    });

    test('should have status "ok"', async () => {
      const response = await request(app).get('/api/health');
      expect(response.body.data.status).toBe('ok');
    });

    test('should have valid timestamp', async () => {
      const response = await request(app).get('/api/health');
      const timestamp = new Date(response.body.data.timestamp);
      expect(timestamp.toString()).not.toBe('Invalid Date');
    });

    test('should have positive uptime', async () => {
      const response = await request(app).get('/api/health');
      expect(response.body.data.uptime).toBeGreaterThan(0);
    });

    test('should return test environment', async () => {
      const response = await request(app).get('/api/health');
      expect(response.body.data.environment).toBe('test');
    });

    test('should return database status', async () => {
      const response = await request(app).get('/api/health');
      expect(['connected', 'disconnected']).toContain(response.body.data.database);
    });

    test('should return JSON content type', async () => {
      const response = await request(app).get('/api/health');
      expect(response.headers['content-type']).toMatch(/json/);
    });
  });
});
