# AlphaNovaTech - Production-Grade Ecommerce Frontend

A modern, scalable ecommerce frontend platform built with clean architecture principles. The AlphaNovaTech frontend provides a complete shopping experience with user authentication, product browsing, cart management, and order processing.

## ✨ Features

- **User Authentication** - Secure registration and login with JWT tokens
- **Product Catalog** - Browse and search products with detailed information
- **Shopping Cart** - Add/remove products, persistent cart across sessions
- **Checkout Flow** - Complete order submission with confirmation
- **Order Management** - View order history and retrieve license keys
- **Responsive Design** - Mobile-friendly interface
- **SEO Optimized** - Meta tags and structured data for search engines
- **State Management** - Context API for global state
- **Error Handling** - Comprehensive error messages and recovery
- **Clean Architecture** - Production-ready code structure

## 🛠️ Tech Stack

**Frontend:**
- React 18 (Functional Components)
- Vite (Fast Build Tool)
- React Router v6 (Client-side Routing)
- Axios (HTTP Client)
- Context API (State Management)
- React Helmet Async (SEO)
- CSS (Custom Styling)

**Backend API:**
- PostgreSQL (Database)
- Express.js (REST API)
- Node.js (Runtime)

## 🚀 Quick Start

### Prerequisites
- Node.js >= 18.0.0
- npm >= 9.0.0

### Installation

```bash
# Clone the repository
cd c:\Users\Mangesh\Desktop\AlphaNovaTech.net

# Install dependencies
npm install

# Create environment file
copy .env.example .env.local

# Start development server
npm run dev
```

The application opens at `http://localhost:5173`

### Environment Configuration

Edit `.env.local`:
```env
VITE_API_BASE_URL=http://localhost:3000  # Your backend API URL
```

## 📁 Project Structure

```
src/
├── components/        # Reusable UI components
├── pages/            # Page components (routes)
├── context/          # Global state management
├── hooks/            # Custom React hooks
├── services/         # API service layer
├── layouts/          # Layout components
├── styles/           # Global CSS
├── App.jsx           # Root component with routing
└── main.jsx          # Entry point
```

## 📄 Pages

| Route | Page | Purpose |
|-------|------|---------|
| `/` | HomePage | Landing page with featured products |
| `/products` | ProductsPage | Product listing and browsing |
| `/product/:slug` | ProductDetailPage | Product details and purchase |
| `/cart` | CartPage | Shopping cart management |
| `/login` | LoginPage | User authentication |
| `/register` | RegisterPage | User registration |
| `/checkout` | CheckoutPage | Order submission (protected) |
| `/order-success/:orderId` | OrderSuccessPage | Order confirmation (protected) |
| `/orders` | OrdersPage | Order history (protected) |

## 🔐 Authentication

The application uses JWT-based authentication:

1. **Register** - Create new account with email and password
2. **Login** - Authenticate and receive JWT token
3. **Token Storage** - JWT stored in localStorage and auto-added to API requests
4. **Protected Routes** - Certain routes require authentication
5. **Auto-Logout** - 401 errors trigger logout and redirect to login

## 🛒 Shopping Flow

1. **Browse** - Visit `/products` to see all products
2. **Details** - Click product to view details and SEO info
3. **Add to Cart** - Add products with desired quantity
4. **Review Cart** - Go to `/cart` to review items
5. **Checkout** - Click "Proceed to Checkout" (requires login)
6. **Confirm** - Review order and click "Place Order"
7. **Success** - View order confirmation and license keys
8. **History** - Visit `/orders` to see all past purchases

## 🔗 API Integration

All endpoints match the provided API contract:

**Authentication:**
- `POST /api/auth/register` - Create new user
- `POST /api/auth/login` - Authenticate user

**Products:**
- `GET /api/products` - List all products
- `GET /api/products/:slug` - Get product details
- `POST /api/products` - Create product (admin)

**Orders:**
- `POST /api/orders` - Create order
- `GET /api/orders/me` - Get user's orders

**Licenses:**
- `GET /api/licenses/:orderId` - Get order licenses

## 📊 State Management

Global state managed via Context API:

| Context | Manages |
|---------|---------|
| AuthContext | User authentication and profile |
| ProductContext | Product data and details |
| CartContext | Shopping cart and items |
| OrderContext | Orders and checkouts |

Access via custom hooks:
```javascript
const { user, login } = useAuth();
const { products, fetchProducts } = useProduct();
const { cartItems, addToCart } = useCart();
const { orders, createOrder } = useOrder();
```

## 🎨 Components

**Core Components:**
- `ProtectedRoute` - Auth-gated route wrapper
- `ErrorAlert` - Error message display
- `LoadingSpinner` - Loading indicator
- `ProductCard` - Product card with add-to-cart
- `CartSummary` - Cart overview

**Layout Components:**
- `Header` - Navigation header with auth and cart
- `Footer` - Application footer
- `MainLayout` - Main page wrapper

## 📚 Documentation

Comprehensive documentation included:

- **[ARCHITECTURE.md](ARCHITECTURE.md)** - Complete architecture and design
- **[SETUP.md](SETUP.md)** - Installation and deployment guide
- **[FEATURE_WALKTHROUGH.md](FEATURE_WALKTHROUGH.md)** - Feature descriptions
- **[IMPLEMENTATION_SUMMARY.md](IMPLEMENTATION_SUMMARY.md)** - Files and structure
- **[QUICK_REFERENCE.md](QUICK_REFERENCE.md)** - Quick developer guide

## 🔨 Development Commands

```bash
npm run dev        # Start development server (http://localhost:5173)
npm run build      # Create production build
npm run preview    # Preview production build locally
```

## 🌍 Deployment

### Build for Production
```bash
npm run build
```

### Deploy to Hosting
- **Vercel** - Connect GitHub repo, auto-deploys
- **Netlify** - Drag & drop `dist/` folder
- **AWS S3** - Upload `dist/` to S3 + CloudFront
- **Docker** - Containerize the build
- **Traditional Server** - Upload `dist/` files

### Environment Variables on Hosting
Set `VITE_API_BASE_URL` to production API URL:
```env
VITE_API_BASE_URL=https://api.alphanovaltech.com
```

## 🧪 Testing Checklist

- [ ] Register new user account
- [ ] Login with credentials
- [ ] Browse product catalog
- [ ] View product details and SEO info
- [ ] Add products to cart
- [ ] Update cart quantities
- [ ] Remove items from cart
- [ ] Proceed to checkout
- [ ] Submit order
- [ ] View order confirmation and license keys
- [ ] Access order history
- [ ] Logout successfully

## 🐛 Troubleshooting

### Cannot connect to backend
- Verify `VITE_API_BASE_URL` in `.env.local`
- Ensure backend is running
- Check backend CORS configuration

### Authentication errors
- Clear localStorage: `localStorage.clear()`
- Login again to get fresh token
- Check backend authentication configuration

### Cart not persisting
- Enable localStorage in browser
- Check Application tab in DevTools
- Verify `cart` key in localStorage

### Build fails
- Check for syntax errors: `npm run build`
- Verify all imports are correct
- Clear `node_modules` and reinstall: `rm -r node_modules && npm install`

## 🔒 Security Features

- JWT token-based authentication
- Automatic token injection in API headers
- Secure 401 error handling with re-authentication
- Form input validation before API calls
- XSS prevention via React
- CSRF protection via proper headers
- Environment variables for sensitive config

## 📈 Performance

- Code splitting with Vite
- Minification and optimization
- Lazy loading support
- Efficient state management
- Responsive images
- CSS optimization

## 📝 Code Quality

- Production-grade patterns
- Clean separation of concerns
- Reusable components and hooks
- Comprehensive error handling
- Consistent naming conventions
- JSDoc comments
- No inline styles (CSS-based)

## 🤝 Contributing

To add features:

1. Create new page in `src/pages/`
2. Add route in `src/App.jsx`
3. Use existing hooks and context
4. Follow established patterns
5. Update documentation

## 📖 Learning Resources

- [React Documentation](https://react.dev)
- [Vite Guide](https://vitejs.dev)
- [React Router](https://reactrouter.com)
- [Axios Documentation](https://axios-http.com)

## 📞 Support

For issues or questions:
1. Check the **Documentation** section
2. Review **SETUP.md** for setup issues
3. Check **FEATURE_WALKTHROUGH.md** for feature details
4. Review **ARCHITECTURE.md** for design questions

## 📄 License

Project created for AlphaNovaTech ecommerce platform.

## 🎉 Next Steps

1. **Install:** Follow quick start section
2. **Run:** `npm run dev`
3. **Explore:** Visit `http://localhost:5173`
4. **Read:** Check documentation files
5. **Build:** Create your customizations
6. **Deploy:** Follow deployment guide

---

**Built with ❤️ using React, Vite, and clean architecture principles.**

Start exploring: `npm run dev` 🚀
