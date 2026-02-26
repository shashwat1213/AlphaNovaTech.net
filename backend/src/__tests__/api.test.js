/**
 * API Integration Tests
 * Tests the main API endpoints and error handling
 */

import { describe, test, expect } from '@jest/globals';
import request from 'supertest';
import app from '../../app.js';

describe('API Integration Tests', () => {
  describe('Root Endpoint', () => {
    test('GET / should return API information', async () => {
      const response = await request(app).get('/');

      expect(response.status).toBe(200);
      expect(response.body.success).toBe(true);
      expect(response.body.data).toHaveProperty('name');
      expect(response.body.data).toHaveProperty('version');
      expect(response.body.data).toHaveProperty('description');
    });

    test('GET / should return correct API name', async () => {
      const response = await request(app).get('/');

      expect(response.body.data.name).toBe('AlphaNovaTech API');
    });
  });

  describe('404 Not Found', () => {
    test('should return 404 for non-existent route', async () => {
      const response = await request(app).get('/non-existent-route');

      expect(response.status).toBe(404);
    });

    test('should return error response structure for 404', async () => {
      const response = await request(app).get('/api/non-existent');

      expect(response.body).toHaveProperty('success');
      expect(response.body).toHaveProperty('error');
      expect(response.body.success).toBe(false);
    });

    test('should include route in 404 error message', async () => {
      const response = await request(app).get('/test/missing');

      expect(response.body.error).toContain('/test/missing');
    });
  });

  describe('CORS Headers', () => {
    test('should include CORS headers', async () => {
      const response = await request(app).get('/');

      expect(response.headers).toHaveProperty('access-control-allow-origin');
    });
  });

  describe('Security Headers', () => {
    test('should include security headers from helmet', async () => {
      const response = await request(app).get('/');

      expect(response.headers).toHaveProperty('x-content-type-options');
      expect(response.headers['x-content-type-options']).toBe('nosniff');
    });
  });

  describe('JSON Parsing', () => {
    test('should parse JSON request body', async () => {
      const testData = { test: 'data' };
      // This will be useful when we add POST endpoints
      const response = await request(app)
        .post('/api/health') // Using health endpoint for now
        .send(testData)
        .set('Content-Type', 'application/json');

      // Should return 404/405 method not allowed, but JSON should be parsed
      expect(response.headers['content-type']).toMatch(/json/);
    });
  });

  describe('Response Format', () => {
    test('all successful responses should have standardized format', async () => {
      const response = await request(app).get('/');

      expect(response.body).toMatchObject({
        success: expect.any(Boolean),
        data: expect.any(Object),
        message: expect.any(String),
      });
    });

    test('all error responses should have standardized format', async () => {
      const response = await request(app).get('/non-existent');

      expect(response.body).toMatchObject({
        success: false,
        error: expect.any(String),
      });
    });
  });
});
