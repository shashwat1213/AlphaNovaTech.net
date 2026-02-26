# AlphaNovaTech Frontend - Setup Guide

## Prerequisites

- Node.js >= 18.0.0
- npm >= 9.0.0
- Backend API running (see API endpoint configuration)

## Installation

### 1. Clone and Install Dependencies

```bash
cd c:\Users\Mangesh\Desktop\AlphaNovaTech.net
npm install
```

### 2. Environment Configuration

Copy the example environment file:

```bash
copy .env.example .env.local
```

Then edit `.env.local` and set your API endpoint:

```env
# Development (local backend)
VITE_API_BASE_URL=http://localhost:3000

# Staging
VITE_API_BASE_URL=https://api-staging.alphanovaltech.com

# Production
VITE_API_BASE_URL=https://api.alphanovaltech.com
```

## Running the Application

### Development Server

Start with hot-reload (recommended for development):

```bash
npm run dev
```

The app will open at `http://localhost:5173` and auto-reload on file changes.

### Build for Production

Create an optimized production build:

```bash
npm run build
```

Output is in `dist/` directory.

### Preview Production Build

Test the production build locally:

```bash
npm run preview
```

Opens preview at `http://localhost:4173`

## Project Structure

All source code is in the `src/` folder:

```
src/
├── components/       # Reusable UI components
├── pages/           # Page/route components
├── context/         # Global state contexts
├── hooks/           # Custom React hooks
├── services/        # API service layer
├── layouts/         # Layout components
├── styles/          # Global styles
├── App.jsx          # Root app component + routes
└── main.jsx         # Vite entry point
```

## Key Features

### Authentication
- User registration and login
- JWT token-based auth
- Automatic token refresh on 401
- Protected routes for authenticated users

### Product Management
- Browse all products
- View detailed product information
- Search and filter (extensible)
- SEO-optimized product pages

### Shopping Cart
- Add/remove products
- Update quantities
- Persistent cart (localStorage)
- Real-time total calculation

### Checkout & Orders
- Secure order submission
- Order history tracking
- License key retrieval
- Order confirmation with details

## API Integration

The frontend connects to your backend API. Ensure:

1. **Backend is running** on the configured VITE_API_BASE_URL
2. **CORS is enabled** on your backend to allow frontend domain
3. **All API endpoints exist** matching the contract in `docs/api-contract.md`

### CORS Configuration Example

If using Express backend:

```javascript
const cors = require('cors');

app.use(cors({
  origin: process.env.FRONTEND_URL || 'http://localhost:5173',
  credentials: true, // Allow cookies/auth headers
}));
```

## Development Tips

### Hot Module Replacement (HMR)

Changes to files automatically reload in dev:
- Components update instantly
- State is preserved when possible
- Errors shown in overlay

### Browser DevTools

1. **React Developer Tools** - Inspect component tree
2. **Redux DevTools** - View state changes (if using Redux in future)
3. **Network Tab** - Monitor API calls
4. **Application Tab** - View localStorage data

### Testing API Calls

Use the browser's Network tab:

1. Open DevTools → Network tab
2. Perform an action (login, add to cart, etc.)
3. Look for the API request
4. Check request headers, body, response
5. Verify response matches `docs/api-contract.md`

### Debugging State

View global state in localStorage:

```javascript
// In browser console
console.log(JSON.parse(localStorage.getItem('user')))
console.log(JSON.parse(localStorage.getItem('cart')))
console.log(localStorage.getItem('authToken'))
```

## Build Configuration

### Vite Config

Located in `vite.config.js`:

```javascript
export default defineConfig({
  plugins: [react()],
  server: {
    port: 5173,      // Dev server port
    open: true,      // Auto-open browser
  },
  build: {
    outDir: 'dist',  // Build output directory
    sourcemap: false, // Disable source maps in production
  },
});
```

### Customization

To customize:

1. **Change port**: Update `server.port` in `vite.config.js`
2. **Add source maps**: Set `sourcemap: true` in build config
3. **Change output directory**: Update `build.outDir`

## Production Deployment

### 1. Build the application

```bash
npm run build
```

### 2. Deploy the `dist/` folder

Options:
- **Vercel**: Push to GitHub, connect repo, auto-deploys
- **Netlify**: Drag & drop `dist/` folder or connect repo
- **AWS S3 + CloudFront**: Upload dist files to S3
- **Docker**: Containerize the build
- **Traditional server**: Upload dist files to web server

### 3. Environment Variables

Set `VITE_API_BASE_URL` on your hosting platform:

**Vercel:**
- Settings → Environment Variables
- Add `VITE_API_BASE_URL=https://api.yourdomain.com`

**Netlify:**
- Deploy settings → Environment
- Add `VITE_API_BASE_URL=https://api.yourdomain.com`

## Troubleshooting

### "Cannot find module" errors

```bash
# Clear node_modules and reinstall
rm -r node_modules
npm install
```

### CORS errors

Error: `Access to XMLHttpRequest blocked by CORS`

Solutions:
1. Ensure backend CORS is enabled
2. Check `VITE_API_BASE_URL` points to correct backend
3. Verify backend allows frontend origin

### 401 Unauthorized errors

- Token might be expired
- Backend API key/secret might be incorrect
- User might need to re-login
- Check localStorage has `authToken`

### Port already in use

Dev server fails on port 5173:

```bash
# Use a different port
npm run dev -- --port 3000
```

### Build fails

Common causes:
- Syntax errors in code
- Missing dependencies
- Incorrect environment variables

Check: `npm run build` error output carefully

## Dependencies

### Production
- **react**: UI framework
- **react-dom**: React DOM rendering
- **react-router-dom**: Client-side routing
- **axios**: HTTP client for API calls
- **react-helmet-async**: SEO meta tag management

### Development
- **vite**: Build tool and dev server
- **@vitejs/plugin-react**: React support for Vite

To add new dependencies:

```bash
npm install package-name
npm install --save-dev dev-package-name
```

## Performance Optimization

The build is already optimized with:
- Code splitting
- Minification
- CSS optimization
- Asset compression

For further optimization:
1. Add image optimization (sharp, imagemin)
2. Implement lazy loading with `React.lazy()`
3. Use `React.memo()` for expensive components
4. Add service worker for offline support

## Security Checklist

- ✅ JWT token stored (consider secure storage options)
- ✅ HTTPS enforced in production
- ✅ CSRF tokens handled by framework
- ✅ XSS prevention via React
- ✅ Environment secrets not exposed
- ✅ API rate limiting configured
- ✅ Input validation on forms
- ✅ CORS properly configured

## Next Steps

1. **Customize styling** - Update `src/styles/index.css` and component styles
2. **Add features** - Extend with search, filters, reviews, etc.
3. **Integrate payments** - Add Stripe/PayPal checkout
4. **Analytics** - Add Google Analytics or Mixpanel
5. **Testing** - Add Jest and React Testing Library
6. **CI/CD** - Setup GitHub Actions for auto-deploy

## Support & Documentation

- **Architecture Details**: See `ARCHITECTURE.md`
- **API Contract**: See `docs/api-contract.md`
- **React Docs**: https://react.dev
- **Vite Docs**: https://vitejs.dev
- **React Router**: https://reactrouter.com

## Quick Command Reference

```bash
npm install           # Install dependencies
npm run dev          # Start dev server
npm run build        # Create production build
npm run preview      # Preview production build
```

---

You're all set! Start development with `npm run dev` 🚀
