/**
 * Error Handler Middleware Tests
 * Tests the global error handler middleware
 */

import { describe, test, expect, jest } from '@jest/globals';
import errorHandler from '../../middleware/errorHandler.js';
import { mockRequest, mockResponse, mockNext } from '../helpers.js';

describe('Error Handler Middleware', () => {
  let req, res, next;

  beforeEach(() => {
    req = mockRequest();
    res = mockResponse();
    next = mockNext();
    // Mock console.error to avoid cluttering test output
    jest.spyOn(console, 'error').mockImplementation(() => {});
  });

  afterEach(() => {
    jest.restoreAllMocks();
  });

  test('should return 500 status by default', () => {
    const error = new Error('Test error');
    errorHandler(error, req, res, next);

    expect(res.status).toHaveBeenCalledWith(500);
  });

  test('should return custom status code if provided', () => {
    const error = new Error('Test error');
    error.statusCode = 404;
    errorHandler(error, req, res, next);

    expect(res.status).toHaveBeenCalledWith(404);
  });

  test('should return error response structure', () => {
    const error = new Error('Test error message');
    errorHandler(error, req, res, next);

    expect(res.json).toHaveBeenCalled();
    const response = res.json.mock.calls[0][0];
    expect(response).toHaveProperty('success');
    expect(response).toHaveProperty('error');
    expect(response.success).toBe(false);
  });

  test('should include error message in response', () => {
    const errorMessage = 'Custom error message';
    const error = new Error(errorMessage);
    errorHandler(error, req, res, next);

    const response = res.json.mock.calls[0][0];
    expect(response.error).toBe(errorMessage);
  });

  test('should include stack trace in development mode', () => {
    const originalEnv = process.env.NODE_ENV;
    process.env.NODE_ENV = 'development';

    const error = new Error('Test error');
    errorHandler(error, req, res, next);

    const response = res.json.mock.calls[0][0];
    expect(response).toHaveProperty('stack');

    process.env.NODE_ENV = originalEnv;
  });

  test('should not include stack trace in production mode', () => {
    const originalEnv = process.env.NODE_ENV;
    process.env.NODE_ENV = 'production';

    const error = new Error('Test error');
    errorHandler(error, req, res, next);

    const response = res.json.mock.calls[0][0];
    expect(response).not.toHaveProperty('stack');

    process.env.NODE_ENV = originalEnv;
  });

  test('should handle error without message', () => {
    const error = new Error();
    errorHandler(error, req, res, next);

    const response = res.json.mock.calls[0][0];
    expect(response.error).toBeDefined();
  });

  test('should log error details', () => {
    const error = new Error('Test error');
    req.path = '/test/path';
    req.method = 'GET';

    errorHandler(error, req, res, next);

    expect(console.error).toHaveBeenCalled();
  });
});
