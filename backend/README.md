# AlphaNovaTech Backend

Production-ready backend for a digital software license ecommerce platform.

## Tech Stack

- **Runtime:** Node.js (ES Modules)
- **Framework:** Express.js
- **Database:** PostgreSQL (with pg Pool)
- **Authentication:** JWT (JSON Web Tokens)
- **Validation:** Zod
- **Security:** Helmet, CORS
- **Logging:** Morgan

## Architecture

Clean layered architecture following best practices:

```
backend/
├── src/
│   ├── config/          # Configuration files (database, etc.)
│   ├── routes/          # API route definitions
│   ├── controllers/     # Request handlers
│   ├── services/        # Business logic
│   ├── models/          # Database models
│   ├── middleware/      # Custom middleware
│   ├── validations/     # Zod validation schemas
│   ├── utils/           # Helper functions
│   ├── app.js           # Express app configuration
│   └── server.js        # Server entry point
├── .env.example         # Environment variables template
├── .gitignore
└── package.json
```

## Setup Instructions

### 1. Install Dependencies

```bash
npm install
```

### 2. Configure Environment Variables

Copy `.env.example` to `.env` and update with your values:

```bash
cp .env.example .env
```

**Required Environment Variables:**

- `DATABASE_URL` - PostgreSQL connection string
- `JWT_SECRET` - Secret key for JWT tokens
- `PORT` - Server port (default: 3000)
- `NODE_ENV` - Environment (development/production)

### 3. Database Setup

Connect to an external PostgreSQL database (Railway, Neon, Supabase, etc.) by setting the `DATABASE_URL` in your `.env` file.

Example format:
```
DATABASE_URL=postgresql://username:password@host:port/database
```

### 4. Run the Server

**Development mode (with auto-restart):**
```bash
npm run dev
```

**Production mode:**
```bash
npm start
```

The server will start on `http://0.0.0.0:3000` (or your configured PORT).

## API Endpoints

### Health Check
- **GET** `/api/health` - Check server and database status

### Root
- **GET** `/` - API information

## Response Structure

### Success Response
```json
{
  "success": true,
  "data": { ... },
  "message": "Optional message"
}
```

### Error Response
```json
{
  "success": false,
  "error": "Error message"
}
```

## Testing

This project includes a comprehensive test suite using **Jest** and **Supertest**.

### Running Tests

```bash
# Run all tests
npm test

# Run tests in watch mode (for development)
npm run test:watch

# Run tests with coverage report
npm run test:coverage
```

### Test Structure

```
src/
├── __tests__/
│   ├── setup.js              # Test configuration
│   ├── helpers.js            # Test utilities
│   ├── health.test.js        # Health endpoint tests
│   ├── api.test.js           # API integration tests
│   ├── middleware/
│   │   ├── errorHandler.test.js
│   │   └── notFound.test.js
│   └── utils/
│       └── asyncHandler.test.js
```

### What Gets Tested

✅ **API Endpoints** - Request/response validation  
✅ **Middleware** - Error handling, 404 handling  
✅ **Utilities** - Async handler wrapper  
✅ **Response Format** - Standardized response structure  
✅ **Integration** - Full request flow  
✅ **Security Headers** - CORS, Helmet  

### Test Coverage

Run `npm run test:coverage` to generate a coverage report. The project maintains:

- **70%+ code coverage** across all files
- Unit tests for utilities and middleware
- Integration tests for API endpoints
- Error handling scenarios

### Writing Tests

Use the helper functions in `__tests__/helpers.js`:

```javascript
import { mockRequest, mockResponse, mockNext } from './__tests__/helpers.js';

test('example test', () => {
  const req = mockRequest({ body: { test: 'data' } });
  const res = mockResponse();
  const next = mockNext();
  
  // Your test logic here
});
```

### Test Environment

Tests use a separate `.env.test` file with test-specific configuration. Make sure to:

1. Use a separate test database or mock database calls
2. Use different JWT secrets for testing
3. Run tests on a different port (e.g., 3001)

## Deployment

This backend is production-ready and can be deployed to:

- **cPanel Node.js**
- **Railway**
- **Render**
- **Heroku**
- **DigitalOcean**
- **AWS EC2**
- Any platform supporting Node.js

### Deployment Checklist

✅ Server listens on `0.0.0.0` (not localhost)  
✅ Uses `process.env.PORT`  
✅ No hardcoded credentials  
✅ ES Modules enabled  
✅ Security middleware (Helmet, CORS)  
✅ Error handling middleware  
✅ Database connection pooling  
✅ Graceful shutdown handling  

## Scripts

- `npm start` - Start production server
- `npm run dev` - Start development server with nodemon
- `npm test` - Run test suite
- `npm run test:watch` - Run tests in watch mode
- `npm run test:coverage` - Run tests with coverage report

## Features

- ✅ Production-ready architecture
- ✅ PostgreSQL connection pooling
- ✅ Centralized error handling
- ✅ Async/await error catching
- ✅ Security headers (Helmet)
- ✅ CORS enabled
- ✅ Request logging (Morgan)
- ✅ Environment-based configuration
- ✅ Health check endpoint
- ✅ Graceful shutdown
- ✅ Comprehensive test suite (Jest)
- ✅ 70%+ test coverage

## Security

- Uses Helmet for security headers
- CORS configured for cross-origin requests
- JWT for authentication (to be implemented)
- Environment variables for sensitive data
- Input validation with Zod (to be implemented)
- SQL injection protection via parameterized queries

## License

ISC
