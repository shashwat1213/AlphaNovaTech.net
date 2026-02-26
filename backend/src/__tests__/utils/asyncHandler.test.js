/**
 * Async Handler Utility Tests
 * Tests the async error handler wrapper
 */

import { describe, test, expect } from '@jest/globals';
import asyncHandler from '../../utils/asyncHandler.js';
import { mockRequest, mockResponse, mockNext } from '../helpers.js';

describe('Async Handler Utility', () => {
  let req, res, next;

  beforeEach(() => {
    req = mockRequest();
    res = mockResponse();
    next = mockNext();
  });

  test('should call async function with req, res, next', async () => {
    const mockFn = jest.fn().mockResolvedValue();
    const wrappedFn = asyncHandler(mockFn);

    await wrappedFn(req, res, next);

    expect(mockFn).toHaveBeenCalledWith(req, res, next);
  });

  test('should handle successful async function', async () => {
    const mockFn = jest.fn(async (req, res) => {
      res.status(200).json({ success: true });
    });
    const wrappedFn = asyncHandler(mockFn);

    await wrappedFn(req, res, next);

    expect(mockFn).toHaveBeenCalled();
    expect(next).not.toHaveBeenCalled();
  });

  test('should catch errors and pass to next', async () => {
    const error = new Error('Test error');
    const mockFn = jest.fn().mockRejectedValue(error);
    const wrappedFn = asyncHandler(mockFn);

    await wrappedFn(req, res, next);

    expect(next).toHaveBeenCalledWith(error);
  });

  test('should handle synchronous errors', async () => {
    const error = new Error('Sync error');
    const mockFn = jest.fn(() => {
      throw error;
    });
    const wrappedFn = asyncHandler(mockFn);

    await wrappedFn(req, res, next);

    expect(next).toHaveBeenCalledWith(error);
  });

  test('should return a function', () => {
    const mockFn = jest.fn();
    const wrappedFn = asyncHandler(mockFn);

    expect(typeof wrappedFn).toBe('function');
  });

  test('should not call next if no error occurs', async () => {
    const mockFn = jest.fn().mockResolvedValue();
    const wrappedFn = asyncHandler(mockFn);

    await wrappedFn(req, res, next);

    expect(next).not.toHaveBeenCalled();
  });
});
