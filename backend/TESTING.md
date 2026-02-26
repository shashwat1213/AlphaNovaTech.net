# Testing Guide

## Overview

This project uses **Jest** as the testing framework and **Supertest** for API endpoint testing. The test suite ensures code quality, catches bugs early, and maintains reliability across deployments.

## Why Testing?

### Benefits:
1. **Catch Bugs Early** - Find issues before production
2. **Confidence in Refactoring** - Change code without fear
3. **Documentation** - Tests show how code should work
4. **Regression Prevention** - Ensure old bugs don't return
5. **Better Design** - Testable code is usually better code

## Test Types

### 1. Unit Tests
Test individual functions/modules in isolation.

**Example:** Testing the `asyncHandler` utility
```javascript
test('should catch errors and pass to next', async () => {
  const error = new Error('Test error');
  const mockFn = jest.fn().mockRejectedValue(error);
  const wrappedFn = asyncHandler(mockFn);
  
  await wrappedFn(req, res, next);
  expect(next).toHaveBeenCalledWith(error);
});
```

### 2. Integration Tests
Test how multiple components work together.

**Example:** Testing API endpoints with database
```javascript
test('GET /api/health should return database status', async () => {
  const response = await request(app).get('/api/health');
  expect(response.body.data.database).toBe('connected');
});
```

### 3. End-to-End Tests
Test complete user workflows (to be added later).

## Running Tests

```bash
# Run all tests once
npm test

# Run tests in watch mode (re-runs on file changes)
npm run test:watch

# Run tests with coverage report
npm run test:coverage

# Run specific test file
npm test -- health.test.js

# Run tests matching a pattern
npm test -- --testNamePattern="Health Endpoint"
```

## Test Structure

### Test File Naming
- `*.test.js` - Test files
- `*.spec.js` - Alternative test file extension
- Place in `__tests__` folder or next to source file

### Test Organization

```javascript
describe('Feature/Component Name', () => {
  // Setup before each test
  beforeEach(() => {
    // Initialize variables, mock functions
  });

  // Cleanup after each test
  afterEach(() => {
    // Restore mocks, clear data
  });

  describe('Specific Functionality', () => {
    test('should do something specific', () => {
      // Arrange - Set up test data
      // Act - Execute the code
      // Assert - Verify results
    });
  });
});
```

## Writing Tests

### 1. Test Middleware

```javascript
import { mockRequest, mockResponse, mockNext } from '../helpers.js';
import myMiddleware from '../../middleware/myMiddleware.js';

test('middleware should do something', () => {
  const req = mockRequest({ body: { data: 'test' } });
  const res = mockResponse();
  const next = mockNext();
  
  myMiddleware(req, res, next);
  
  expect(next).toHaveBeenCalled();
  expect(res.status).toHaveBeenCalledWith(200);
});
```

### 2. Test API Endpoints

```javascript
import request from 'supertest';
import app from '../../app.js';

test('POST /api/users should create user', async () => {
  const userData = {
    email: 'test@example.com',
    password: 'password123'
  };
  
  const response = await request(app)
    .post('/api/users')
    .send(userData)
    .expect(201);
  
  expect(response.body.success).toBe(true);
  expect(response.body.data).toHaveProperty('id');
});
```

### 3. Test Async Functions

```javascript
test('async function should handle errors', async () => {
  const mockFn = jest.fn().mockRejectedValue(new Error('Async error'));
  
  await expect(mockFn()).rejects.toThrow('Async error');
});
```

### 4. Mock Database Calls

```javascript
import { jest } from '@jest/globals';
import pool from '../../config/database.js';

// Mock the database query
jest.spyOn(pool, 'query').mockResolvedValue({
  rows: [{ id: 1, name: 'Test' }],
  rowCount: 1
});

test('should fetch data from database', async () => {
  const result = await someService.getData();
  
  expect(pool.query).toHaveBeenCalled();
  expect(result).toEqual({ id: 1, name: 'Test' });
});
```

## Test Coverage

### Viewing Coverage

```bash
npm run test:coverage
```

This generates a report showing:
- **Statements** - % of statements executed
- **Branches** - % of conditional branches tested
- **Functions** - % of functions called
- **Lines** - % of lines executed

Coverage reports are saved in `coverage/` directory.

### Coverage Thresholds

Current project thresholds (in jest.config.js):
```javascript
coverageThresholds: {
  global: {
    branches: 70,
    functions: 70,
    lines: 70,
    statements: 70,
  }
}
```

## Common Testing Patterns

### Testing Success Cases
```javascript
test('should return success response', async () => {
  const response = await request(app).get('/api/endpoint');
  
  expect(response.status).toBe(200);
  expect(response.body.success).toBe(true);
  expect(response.body.data).toBeDefined();
});
```

### Testing Error Cases
```javascript
test('should return 400 for invalid input', async () => {
  const response = await request(app)
    .post('/api/endpoint')
    .send({ invalid: 'data' });
  
  expect(response.status).toBe(400);
  expect(response.body.success).toBe(false);
  expect(response.body.error).toBeDefined();
});
```

### Testing Authentication
```javascript
test('should require authentication', async () => {
  const response = await request(app)
    .get('/api/protected')
    .expect(401);
  
  expect(response.body.error).toContain('authentication');
});

test('should allow authenticated requests', async () => {
  const token = 'valid-jwt-token';
  const response = await request(app)
    .get('/api/protected')
    .set('Authorization', `Bearer ${token}`)
    .expect(200);
});
```

## Jest Matchers

### Common Matchers
```javascript
// Equality
expect(value).toBe(expected);           // Strict equality (===)
expect(value).toEqual(expected);        // Deep equality
expect(value).not.toBe(expected);       // Negation

// Truthiness
expect(value).toBeTruthy();
expect(value).toBeFalsy();
expect(value).toBeDefined();
expect(value).toBeNull();

// Numbers
expect(value).toBeGreaterThan(3);
expect(value).toBeLessThan(10);
expect(value).toBeCloseTo(0.3, 1);     // Floating point

// Strings
expect(string).toMatch(/pattern/);
expect(string).toContain('substring');

// Arrays/Objects
expect(array).toContain(item);
expect(object).toHaveProperty('key');
expect(object).toMatchObject({ key: 'value' });

// Functions
expect(fn).toThrow();
expect(fn).toHaveBeenCalled();
expect(fn).toHaveBeenCalledWith(arg1, arg2);
```

## Best Practices

### ✅ DO:
- Write tests for all new features
- Test both success and error cases
- Use descriptive test names
- Keep tests simple and focused
- Mock external dependencies (database, APIs)
- Test edge cases and boundary conditions
- Maintain high test coverage (>70%)

### ❌ DON'T:
- Test implementation details
- Write overly complex tests
- Share state between tests
- Depend on test execution order
- Test third-party libraries
- Ignore failing tests

## Debugging Tests

### Run Single Test
```bash
npm test -- --testNamePattern="specific test name"
```

### Run Single File
```bash
npm test -- health.test.js
```

### Use `test.only` for Focus
```javascript
test.only('this test will run alone', () => {
  // Only this test runs
});
```

### Use `test.skip` to Skip
```javascript
test.skip('skip this test temporarily', () => {
  // This test won't run
});
```

### Add Console Logs
```javascript
test('debug test', () => {
  console.log('Debug data:', someVariable);
  expect(someVariable).toBe(expected);
});
```

## CI/CD Integration

Tests should run automatically in your CI/CD pipeline:

### GitHub Actions Example
```yaml
- name: Run tests
  run: npm test
  
- name: Upload coverage
  run: npm run test:coverage
```

### Pre-commit Hook
```json
// package.json
"husky": {
  "hooks": {
    "pre-commit": "npm test"
  }
}
```

## Testing Checklist

Before pushing code, ensure:

- [ ] All tests pass: `npm test`
- [ ] Coverage meets threshold: `npm run test:coverage`
- [ ] New features have tests
- [ ] Edge cases are covered
- [ ] Error handling is tested
- [ ] No test.only or test.skip left in code

## Resources

- [Jest Documentation](https://jestjs.io/docs/getting-started)
- [Supertest Documentation](https://github.com/visionmedia/supertest)
- [Testing Best Practices](https://testingjavascript.com/)

## Need Help?

If tests are failing:
1. Read the error message carefully
2. Check if environment variables are set (.env.test)
3. Ensure database is accessible (for integration tests)
4. Look at test logs for detailed information
5. Run tests individually to isolate issues

Happy Testing! 🧪
