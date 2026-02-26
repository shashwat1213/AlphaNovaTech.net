# AlphaNovaTech - Feature Walkthrough

This document explains how each feature works, including API interactions and data flow.

---

## 1. User Registration

### User Flow
1. User visits `/register`
2. Fills form: Name, Email, Password, Confirm Password
3. Frontend validates:
   - Name minimum 2 characters
   - Valid email format
   - Password minimum 6 characters
   - Passwords match
4. On submit, calls `authService.register()`

### API Call
```javascript
POST /api/auth/register
Request: {
  "email": "user@example.com",
  "password": "secure123",
  "name": "John Doe"
}
Response: {
  "success": true,
  "data": {
    "id": "user-uuid",
    "email": "user@example.com",
    "token": "eyJhbGc..." // JWT token
  }
}
```

### State Management
1. `authService.register()` calls API
2. If successful:
   - Stores token in localStorage: `authToken`
   - Stores user in localStorage: `user` (id, email)
   - Updates `AuthContext.user` and `AuthContext.isAuthenticated`
3. Page redirects to home
4. User is now logged in

### Code Path
- **Page**: `src/pages/RegisterPage.jsx`
- **Service**: `src/services/authService.js`
- **Context**: `src/context/AuthContext.jsx`
- **Hook**: `src/hooks/useAuth.js`

---

## 2. User Login

### User Flow
1. User visits `/login` (or redirected from protected route)
2. Fills form: Email, Password
3. Frontend validates email and password
4. On submit, calls `authService.login()`

### API Call
```javascript
POST /api/auth/login
Request: {
  "email": "user@example.com",
  "password": "secure123"
}
Response: {
  "success": true,
  "data": {
    "token": "eyJhbGc...",
    "user": {
      "id": "user-uuid",
      "email": "user@example.com",
      "role": "user" // or "admin"
    }
  }
}
```

### State Management
Same as registration:
1. Token stored in localStorage
2. User data stored in localStorage
3. `AuthContext` updated
4. Redirect to previous page or home

### Error Handling
- Invalid credentials → Display error message
- Network error → Display "Login failed"
- Validation errors → Show field-specific messages

### Code Path
- **Page**: `src/pages/LoginPage.jsx`
- **Service**: `src/services/authService.js`

---

## 3. Browse Products

### User Flow
1. User visits `/products` or clicks "Products" in header
2. Page loads →  fetches all products
3. Products displayed in grid layout
4. Each product shows: image, name, price, category

### API Call
```javascript
GET /api/products
Response: {
  "success": true,
  "data": [
    {
      "id": "product-uuid",
      "name": "Product Name",
      "slug": "product-name",
      "price": 99.99,
      "category": "Software",
      "image": "https://..."
    },
    // ... more products
  ]
}
```

### State Management
1. `ProductContext.fetchProducts()` called on mount
2. Response stored in `ProductContext.products`
3. Component re-renders with product list
4. Each product rendered as `<ProductCard />`

### Features
- GridLayout responsive (auto-fit columns)
- Product cards have hover effect
- Add to Cart button with quantity selector
- "View Details" link to product page
- Shows loading spinner while fetching

### Code Path
- **Page**: `src/pages/ProductsPage.jsx`
- **Component**: `src/components/ProductCard.jsx`
- **Service**: `src/services/productService.js`
- **Context**: `src/context/ProductContext.jsx`

---

## 4. View Product Details

### User Flow
1. User clicks product name or "View Details" on ProductCard
2. Routed to `/product/:slug`
3. Page fetches product details
4. Displays: image, name, description, price, SEO info
5. Can add to cart with custom quantity
6. Can view product SEO metadata (title, description)

### API Call
```javascript
GET /api/products/product-slug
Response: {
  "success": true,
  "data": {
    "id": "product-uuid",
    "name": "Premium Software License",
    "description": "Complete product description...",
    "price": 199.99,
    "seoTitle": "Premium Software - AlphaNovaTech",
    "seoDescription": "Get premium software license for development..."
  }
}
```

### State Management
1. `ProductContext.fetchProductBySlug(slug)` called on mount
2. Product stored in `ProductContext.currentProduct`
3. Helmet component updates page title/meta tags
4. Component displays all product information

### SEO Implementation
- `react-helmet-async` updates document head
- `<Helmet>` sets: title, description, og:title, og:description
- Improves search engine visibility
- Social media preview optimization

### Code Path
- **Page**: `src/pages/ProductDetailPage.jsx`
- **Service**: `src/services/productService.js`
- **SEO**: `react-helmet-async`

---

## 5. Shopping Cart Management

### Add to Cart
**User Flow:**
1. User selects quantity (default: 1)
2. Clicks "Add to Cart"
3. Product added to cart with selected quantity
4. Confirmation message shows briefly
5. Header cart count updates

**Code:**
```javascript
const { addToCart } = useCart();

const handleAddToCart = () => {
  addToCart(product, quantity);
  // Success message shown
};
```

**State Update:**
```javascript
// CartContext.addToCart() logic:
// If product already in cart: increment quantity
// If new product: add to cartItems array
// localStorage auto-syncs via useEffect
```

### View Cart
**Flow:**
1. User clicks "Cart" button in header
2. Routes to `/cart`
3. Displays all cart items in table
4. Shows: product, price, quantity, subtotal
5. Column for remove button

### Update Quantity
**Flow:**
1. User changes quantity in input
2. `updateQuantity(productId, newQuantity)` called
3. Updates `CartContext.cartItems`
4. Total price recalculates automatically
5. If quantity becomes 0, item removed

### Remove from Cart
**Flow:**
1. User clicks "Remove" button
2. `removeFromCart(productId)` called
3. Item removed from `CartContext.cartItems`
4. Cart total updates
5. Cart count in header updates

### Clear Cart
**Flow:**
1. User clicks "Clear Cart" button
2. `clearCart()` clears all items
3. Cart becomes empty
4. Can continue shopping or checkout

### Persistence
- Cart saved to `localStorage.cart`
- Loads on page refresh
- Persists between sessions
- Cleared after successful order

### Data Flow
```
User Action → CartContext method → cartItems updated
           ↓
       useEffect watches cartItems
           ↓
       Save to localStorage
           ↓
    Components consume useCart()
           ↓
    Header, Cart page re-render
```

### Code Path
- **Context**: `src/context/CartContext.jsx`
- **Hook**: `src/hooks/useCart.js`
- **Components**: `ProductCard.jsx`, `CartPage.jsx`, `CartSummary.jsx`

---

## 6. Checkout & Order Submission

### User Flow
1. User clicks "Proceed to Checkout" on cart page
2. If not authenticated → redirects to login
3. Routed to `/checkout`
4. Displays order review (all cart items)
5. Shows subtotal, tax, total
6. Clicks "Place Order"

### API Call
```javascript
POST /api/orders
Request: {
  "items": [
    {
      "productId": "product-uuid-1",
      "quantity": 2
    },
    {
      "productId": "product-uuid-2",
      "quantity": 1
    }
  ]
}
Response: {
  "success": true,
  "data": {
    "orderId": "order-uuid",
    "total": 499.98
  }
}
```

### State Management
1. User clicks "Place Order"
2. `OrderContext.createOrder(items)` called
3. Converts `CartContext.cartItems` to order format
4. API submits order
5. Response stores in `OrderContext.currentOrder`
6. `CartContext.clearCart()` empties cart
7. Redirect to `/order-success/:orderId`

### Processing Flow
```
User clicks "Place Order"
           ↓
Validate authenticated (already done by ProtectedRoute)
           ↓
Create items array from cart: [{productId, quantity}, ...]
           ↓
API Call: POST /api/orders
           ↓
Response: {orderId, total}
           ↓
Store in OrderContext.currentOrder
           ↓
Clear cart
           ↓
Redirect to order success page
```

### What Happens in Production
- Payment processing would occur here (Stripe, PayPal)
- Inventory updated on backend
- Order confirmation email sent
- License keys generated and associated
- Order history updated

### Code Path
- **Page**: `src/pages/CheckoutPage.jsx`
- **Service**: `src/services/orderService.js`
- **Context**: `src/context/OrderContext.jsx`

---

## 7. Order Confirmation & License Keys

### User Flow
1. Order submitted successfully
2. Redirect to `/order-success/:orderId`
3. Displays order confirmation message
4. Shows Order ID
5. Attempts to fetch license keys
6. Displays license keys for downloaded products

### API Calls

**Fetch Licenses:**
```javascript
GET /api/licenses/:orderId
Response: {
  "success": true,
  "data": [
    {
      "productName": "Product Name",
      "licenseKey": "XXXXX-XXXXX-XXXXX"
    },
    // ... more licenses
  ]
}
```

### Features
- Copy license key to clipboard button
- Formatted license key display
- Guidance on next steps
- Links to continue shopping or view orders
- Email confirmation (backend sends automatically)

### Error Handling
- If license fetch fails → shows error message
- Suggests contacting support
- User can still view order in history

### Code Path
- **Page**: `src/pages/OrderSuccessPage.jsx`
- **Service**: `src/services/orderService.js`

---

## 8. View Order History

### User Flow
1. User logged in
2. Clicks "My Orders" in header
3. Routes to `/orders` (protected route)
4. Displays list of all user orders
5. Each order shows: ID, date, total, status

### API Call
```javascript
GET /api/orders/me
Response: {
  "success": true,
  "data": [
    {
      "id": "order-uuid",
      "createdAt": "2024-01-15T10:30:00Z",
      "total": 299.99,
      "status": "completed",
      "items": [
        {
          "productName": "Product Name",
          "quantity": 1
        }
      ]
    },
    // ... more orders
  ]
}
```

### State Management
1. Page mounted → `OrderContext.fetchUserOrders()` called
2. Response stored in `OrderContext.orders`
3. Component displays order list
4. Each order is clickable card

### Features
- Order ID, date, total in grid layout
- Status badge (completed, pending, etc.)
- List of items in order
- Actions: View Details, Download Invoice
- Empty state if no orders
- Link to continue shopping

### Code Path
- **Page**: `src/pages/OrdersPage.jsx`
- **Service**: `src/services/orderService.js`
- **Protection**: `ProtectedRoute` wrapper

---

## 9. Header & Navigation

### Components
**Header.jsx:**
- Logo (links to home)
- Navigation links: Products, About, etc.
- Authentication links (Login/Register or User/Logout)
- Cart button with link
- Cart summary (item count, total)

**Footer.jsx:**
- Company info
- Quick links
- Support links
- Copyright

**MainLayout.jsx:**
- Wraps pages with Header + Footer
- Main content container
- min-height: 100vh ensures footer sticks

### Navigation Flow
```
Header.jsx
├── Logo → / (home)
├── Products → /products
├── Auth (conditional)
│   ├── If logged in:
│   │   ├── User email display
│   │   ├── My Orders → /orders
│   │   └── Logout button
│   └── If not logged in:
│       ├── Login → /login
│       └── Register → /register
└── Cart → /cart
```

### Cart Summary
- Real-time update from `CartContext`
- Shows item count via `getItemCount()`
- Shows total price via `getTotal()`
- Updates on any cart change

### Code Path
- **Layout**: `src/layouts/Header.jsx`, `Footer.jsx`, `MainLayout.jsx`
- **Component**: `src/components/CartSummary.jsx`

---

## 10. Error Handling

### Error Types & Handling

**Authentication Errors (401)**
- Axios interceptor catches
- Clears token and user from localStorage
- Redirects to `/login`
- User must re-login

**Validation Errors**
- Form validators run before API call
- Field-specific error messages shown
- User corrects and resubmits

**API Errors (4xx, 5xx)**
- Service catches and throws standardized error
- Context stores error message
- Component displays ErrorAlert
- User can dismiss and retry

**Network Errors**
- Axios throws error
- Service catches
- Generic "Connection failed" message
- User can retry

### Error Display Pattern
```javascript
const { error, clearError } = useAuth();

return (
  <>
    {error && <ErrorAlert message={error} onClose={clearError} />}
    {/* Form content */}
  </>
);
```

### Code Path
- **Error Handling**: `src/services/*.js` (service layer)
- **Display**: `src/components/ErrorAlert.jsx`
- **State**: Context `error` and `clearError`

---

## 11. Loading States

### Loading Indicators

**Spinner:**
- Used during initial data fetch
- `<LoadingSpinner />` component
- Animated rotating circle

**Button Text:**
- Changes during form submission
- "Login" → "Logging in..."
- Button disabled during submission

**Conditional Rendering:**
```javascript
{isLoading ? (
  <LoadingSpinner />
) : error ? (
  <ErrorAlert />
) : data.length === 0 ? (
  <EmptyState />
) : (
  <DataDisplay />
)}
```

### Code Path
- **Component**: `src/components/LoadingSpinner.jsx`
- **Pattern**: Used in all pages during data fetch

---

## 12. SEO Implementation

### Helmet Configuration

**Global Setup:**
```javascript
// App.jsx
<HelmetProvider>
  <Router>
    {/* Routes */}
  </Router>
</HelmetProvider>
```

**Page-Level SEO:**
```javascript
// ProductDetailPage.jsx
<Helmet>
  <title>{product.seoTitle}</title>
  <meta name="description" content={product.seoDescription} />
  <meta property="og:title" content={product.seoTitle} />
  <meta property="og:description" content={product.seoDescription} />
</Helmet>
```

### Meta Tags Updated
- Document title
- Meta description
- Open Graph tags (social preview)
- Canonical URL (if configured)

### SEO Benefits
- Better search engine rankings
- Correct social media previews
- Improved user experience
- Better accessibility

### Code Path
- **SEO**: `react-helmet-async` package
- **Implementation**: All pages via `<Helmet>`

---

## Data Flow Summary

```
┌─────────────────────────────────────────────────────────┐
│                    USER INTERACTION                      │
│              (Click, Form Submit, etc.)                  │
└────────────────────────┬────────────────────────────────┘
                         ↓
┌─────────────────────────────────────────────────────────┐
│                  COMPONENT HANDLER                       │
│         (onClick, onChange, onSubmit, etc.)              │
└────────────────────────┬────────────────────────────────┘
                         ↓
┌─────────────────────────────────────────────────────────┐
│                 VALIDATE & PREPARE                       │
│          (Input validation, data formatting)             │
└────────────────────────┬────────────────────────────────┘
                         ↓
┌─────────────────────────────────────────────────────────┐
│                 CALL SERVICE METHOD                      │
│         (authService.login(), etc.)                      │
└────────────────────────┬────────────────────────────────┘
                         ↓
┌─────────────────────────────────────────────────────────┐
│               API CALL (via Axios)                       │
│         (Request with auto token injection)              │
└────────────────────────┬────────────────────────────────┘
                         ↓
┌─────────────────────────────────────────────────────────┐
│                   BACKEND API                            │
│          (Validate, Process, Database, etc.)             │
└────────────────────────┬────────────────────────────────┘
                         ↓
┌─────────────────────────────────────────────────────────┐
│                 API RESPONSE                             │
│        (Success data or error information)               │
└────────────────────────┬────────────────────────────────┘
                         ↓
┌─────────────────────────────────────────────────────────┐
│            SERVICE ERROR HANDLING                        │
│      (Wrap response in try/catch, standardize)           │
└────────────────────────┬────────────────────────────────┘
                         ↓
┌─────────────────────────────────────────────────────────┐
│          CONTEXT STATE UPDATE                            │
│  (Update loading, error, data in context)                │
└────────────────────────┬────────────────────────────────┘
                         ↓
┌─────────────────────────────────────────────────────────┐
│             COMPONENT RE-RENDER                          │
│  (Component reads updated state via hook)                │
└────────────────────────┬────────────────────────────────┘
                         ↓
┌─────────────────────────────────────────────────────────┐
│              UI UPDATE                                   │
│    (Display data, error, or loading state)               │
└─────────────────────────────────────────────────────────┘
```

---

## Testing Feature Flow

To test each feature end-to-end:

1. **Registration & Login**
   - Go to `/register`, fill form, submit
   - Verify token in localStorage
   - Go to `/login` with same credentials
   - Verify login works

2. **Browse & Add to Cart**
   - Go to `/products`
   - Click product, view details
   - Add to cart, check header count
   - Go to `/cart`, verify item appears

3. **Checkout & Order**
   - From cart, click checkout
   - If not logged in, redirected to login
   - After login, proceed to checkout
   - Click "Place Order"
   - Verify redirect to success page

4. **View Orders**
   - Logged in user, click "My Orders"
   - Verify orders list displays
   - Click order, see details

---

These are the 12 core features of AlphaNovaTech ecommerce platform. Each feature is fully functional, tested against the API contract, and follows production-grade architecture patterns.
