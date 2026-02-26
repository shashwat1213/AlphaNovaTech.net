/**
 * Not Found Middleware Tests
 * Tests the 404 handler middleware
 */

import { describe, test, expect } from '@jest/globals';
import notFound from '../../middleware/notFound.js';
import { mockRequest, mockResponse, mockNext } from '../helpers.js';

describe('Not Found Middleware', () => {
  let req, res, next;

  beforeEach(() => {
    req = mockRequest();
    res = mockResponse();
    next = mockNext();
  });

  test('should call next with an error', () => {
    req.originalUrl = '/non-existent-route';
    notFound(req, res, next);

    expect(next).toHaveBeenCalled();
    expect(next).toHaveBeenCalledWith(expect.any(Error));
  });

  test('should create error with 404 status code', () => {
    req.originalUrl = '/non-existent-route';
    notFound(req, res, next);

    const error = next.mock.calls[0][0];
    expect(error.statusCode).toBe(404);
  });

  test('should include route in error message', () => {
    const testRoute = '/api/non-existent';
    req.originalUrl = testRoute;
    notFound(req, res, next);

    const error = next.mock.calls[0][0];
    expect(error.message).toContain(testRoute);
  });

  test('should include "Not Found" in error message', () => {
    req.originalUrl = '/test';
    notFound(req, res, next);

    const error = next.mock.calls[0][0];
    expect(error.message).toContain('Not Found');
  });
});
