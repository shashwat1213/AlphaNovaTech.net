# AlphaNovaTech Frontend - Quick Reference

## 🚀 Quick Start

```bash
npm install
npm run dev
# Opens http://localhost:5173
```

---

## 📁 Key Folders

| Folder | Purpose |
|--------|---------|
| `src/pages/` | Full-screen route components |
| `src/components/` | Reusable UI components |
| `src/context/` | Global state management |
| `src/services/` | API service layer |
| `src/hooks/` | Custom React hooks |
| `src/layouts/` | Layout wrapper components |

---

## 🔗 API Endpoints

| Method | Endpoint | Service | Used In |
|--------|----------|---------|---------|
| POST | `/api/auth/register` | `authService.register()` | RegisterPage |
| POST | `/api/auth/login` | `authService.login()` | LoginPage |
| GET | `/api/products` | `productService.getAllProducts()` | ProductsPage, HomePage |
| GET | `/api/products/:slug` | `productService.getProductBySlug()` | ProductDetailPage |
| POST | `/api/orders` | `orderService.createOrder()` | CheckoutPage |
| GET | `/api/orders/me` | `orderService.getUserOrders()` | OrdersPage |
| GET | `/api/licenses/:orderId` | `orderService.getOrderLicenses()` | OrderSuccessPage |

---

## 🎣 Using Hooks

### useAuth
```javascript
const { user, isAuthenticated, error, login, register, logout } = useAuth();
```

### useProduct
```javascript
const { products, currentProduct, isLoading, error, fetchProducts, fetchProductBySlug } = useProduct();
```

### useCart
```javascript
const { cartItems, addToCart, removeFromCart, updateQuantity, getTotal, getItemCount } = useCart();
```

### useOrder
```javascript
const { orders, currentOrder, isLoading, error, createOrder, fetchUserOrders } = useOrder();
```

---

## 📄 Pages at a Glance

| Page | Route | Protected | Purpose |
|------|-------|-----------|---------|
| HomePage | `/` | No | Landing page |
| ProductsPage | `/products` | No | Product catalog |
| ProductDetailPage | `/product/:slug` | No | Product details |
| CartPage | `/cart` | No | Shopping cart |
| LoginPage | `/login` | No | User login |
| RegisterPage | `/register` | No | User signup |
| CheckoutPage | `/checkout` | Yes | Order submission |
| OrderSuccessPage | `/order-success/:orderId` | Yes | Confirmation |
| OrdersPage | `/orders` | Yes | Order history |

---

## 🔐 Protected Routes

Wrap page in `ProtectedRoute`:
```javascript
const OrdersPage = () => {
  return (
    <ProtectedRoute>
      <OrdersPageContent />
    </ProtectedRoute>
  );
};
```

---

## 💾 Data Persistence

| Key | Stored By | Cleared On |
|-----|-----------|-----------|
| `authToken` | authService.login/register | authService.logout |
| `user` | authService.login/register | authService.logout |
| `cart` | CartContext useEffect | clearCart() or logout |

---

## 🎨 Common Patterns

### Fetch Data on Mount
```javascript
useEffect(() => {
  fetchData();
}, []);
```

### Display Loading/Error/Data
```javascript
{isLoading ? (
  <LoadingSpinner />
) : error ? (
  <ErrorAlert message={error} onClose={clearError} />
) : (
  <Content />
)}
```

### Form Validation
```javascript
const validateForm = () => {
  const errors = {};
  if (!email) errors.email = 'Email required';
  if (password.length < 6) errors.password = 'Min 6 chars';
  return errors;
};
```

### Error Handling
```javascript
try {
  await service.callAPI();
} catch (err) {
  setError(err.message);
}
```

---

## 🔄 Authentication Flow

1. User enters credentials → Form validated
2. Service called → `authService.register/login(credentials)`
3. API request with Axios → Server responds
4. Token & user stored in localStorage
5. AuthContext updated
6. User redirected to home
7. Header shows user email & logout button

---

## 🛒 Cart Flow

1. **Add** → `addToCart(product, qty)` → Updates CartContext → localStorage synced
2. **View** → Navigate to `/cart` → CartContext.cartItems displayed
3. **Update** → `updateQuantity(productId, qty)` → Total recalculates
4. **Remove** → `removeFromCart(productId)` → Item deleted
5. **Checkout** → Create order from cartItems → Clear cart on success

---

## 📝 Common Tasks

### Add New Page
1. Create file: `src/pages/MyNewPage.jsx`
2. Add route in `src/App.jsx`
3. Use Layout & Helmet for consistency
4. Use hooks for context data

### Add New Component
1. Create file: `src/components/MyComponent.jsx`
2. Make reusable (accept props)
3. Export as default
4. Import in pages that need it

### Add New Context
1. Create context file: `src/context/MyContext.jsx`
2. Create custom hook: `src/hooks/useMyContext.js`
3. Add provider in `App.jsx`
4. Use hook in components

### Add API Endpoint
1. Create method in service: `src/services/myService.js`
2. Wrap with error handling
3. Call from context action
4. Store result in context
5. Use via hook in component

---

## 🐛 Debugging Tips

### Check if Auth Working
```javascript
// Browser console
localStorage.getItem('authToken')
localStorage.getItem('user')
```

### Check Cart Data
```javascript
JSON.parse(localStorage.getItem('cart'))
```

### Monitor API Calls
- Open DevTools → Network tab
- Perform action
- Click request in Network
- Check Headers, Request, Response

### View React Component Tree
- Install: React Developer Tools extension
- Open DevTools → Components tab
- Inspect component props and state

### Check Router
- Inspect URL in address bar
- Verify route matches `App.jsx`
- Check if ProtectedRoute wraps page

---

## 📚 Documentation Files

| File | Content |
|------|---------|
| `ARCHITECTURE.md` | Complete system design |
| `SETUP.md` | Installation & deployment |
| `FEATURE_WALKTHROUGH.md` | Feature-by-feature guide |
| `IMPLEMENTATION_SUMMARY.md` | Files created & checklist |
| `QUICK_REFERENCE.md` | This file |

---

## 🚨 Common Issues & Fixes

### "Cannot GET /products" 
- **Cause:** Axios baseURL incorrect
- **Fix:** Check `VITE_API_BASE_URL` in `.env.local`

### 401 Unauthorized
- **Cause:** Token expired or invalid
- **Fix:** Login again, token auto-injected

### Page redirects to login
- **Cause:** Not authenticated, route is protected
- **Fix:** Login/register first

### Cart empty after reload
- **Cause:** localStorage cleared or not syncing
- **Fix:** Check browser allows localStorage

### "useAuth must be within AuthProvider"
- **Cause:** Component outside AuthProvider
- **Fix:** Verify nesting in App.jsx

---

## 📦 Install New Package

```bash
npm install package-name
npm install --save-dev dev-package-name
```

---

## 🔧 Environment Setup

Create `.env.local`:
```env
VITE_API_BASE_URL=http://localhost:3000
```

For production:
```env
VITE_API_BASE_URL=https://api.alphanovaltech.com
```

---

## ⚡ Performance Tips

- Use `useCallback` for expensive functions
- Lazy load routes with `React.lazy()`
- Optimize images
- Use `React.memo()` for expensive components
- Minimize re-renders with proper state management

---

## 🧪 Testing Checklist

- [ ] Register new user
- [ ] Login with credentials
- [ ] Browse products
- [ ] View product details
- [ ] Add product to cart
- [ ] Update cart quantity
- [ ] Proceed to checkout
- [ ] Submit order
- [ ] View license keys
- [ ] Check order history
- [ ] Logout and verify redirect

---

## 🎯 Next Steps

1. **Run the app:** `npm run dev`
2. **Test features:** Go through testing checklist
3. **Read docs:** Start with ARCHITECTURE.md
4. **Customize:** Add your branding/features
5. **Deploy:** Follow SETUP.md deployment section

---

## 💡 Pro Tips

- Check browser DevTools Network tab to monitor API calls
- Use `console.log()` with clear message prefixes
- Test with different screen sizes (responsive)
- Clear localStorage if you get unexpected state
- Check API response matches contract documentation
- Use Postman/Insomnia to test backend separately

---

**Enjoy building with AlphaNovaTech! 🚀**

For detailed info, refer to the full documentation files.
