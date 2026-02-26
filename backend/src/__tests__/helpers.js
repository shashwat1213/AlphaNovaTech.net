/**
 * Test helper utilities
 * Common functions used across test files
 */

/**
 * Create a mock request object
 */
export const mockRequest = (data = {}) => {
  return {
    body: data.body || {},
    params: data.params || {},
    query: data.query || {},
    headers: data.headers || {},
    user: data.user || null,
    ...data,
  };
};

/**
 * Create a mock response object
 */
export const mockResponse = () => {
  const res = {};
  res.status = jest.fn().mockReturnValue(res);
  res.json = jest.fn().mockReturnValue(res);
  res.send = jest.fn().mockReturnValue(res);
  res.sendStatus = jest.fn().mockReturnValue(res);
  return res;
};

/**
 * Create a mock next function
 */
export const mockNext = () => jest.fn();

/**
 * Validate standard API response structure
 */
export const validateSuccessResponse = (response) => {
  expect(response).toHaveProperty('success');
  expect(response).toHaveProperty('data');
  expect(response.success).toBe(true);
};

/**
 * Validate error response structure
 */
export const validateErrorResponse = (response) => {
  expect(response).toHaveProperty('success');
  expect(response).toHaveProperty('error');
  expect(response.success).toBe(false);
};

/**
 * Wait for a specified time (for async operations)
 */
export const wait = (ms) => new Promise((resolve) => setTimeout(resolve, ms));
