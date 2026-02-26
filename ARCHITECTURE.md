# AlphaNovaTech Frontend Architecture

## Overview

This is a production-grade ecommerce frontend built with React, Vite, and modern architectural patterns. The application strictly adheres to the backend API contract and implements a clean, scalable structure.

---

## Project Structure

```
src/
├── components/              # Reusable UI components
│   ├── ProtectedRoute.jsx  # Auth-protected route wrapper
│   ├── ErrorAlert.jsx      # Error message display
│   ├── LoadingSpinner.jsx  # Loading indicator
│   ├── ProductCard.jsx     # Individual product card
│   └── CartSummary.jsx     # Cart overview display
├── pages/                  # Page components (routes)
│   ├── HomePage.jsx        # Landing page
│   ├── ProductsPage.jsx    # Product listing
│   ├── ProductDetailPage.jsx # Product details
│   ├── CartPage.jsx        # Shopping cart
│   ├── LoginPage.jsx       # User login
│   ├── RegisterPage.jsx    # User registration
│   ├── CheckoutPage.jsx    # Order checkout
│   ├── OrderSuccessPage.jsx # Order confirmation
│   └── OrdersPage.jsx      # User order history
├── context/                # Global state management
│   ├── AuthContext.jsx     # Authentication state
│   ├── ProductContext.jsx  # Product data state
│   ├── CartContext.jsx     # Shopping cart state
│   └── OrderContext.jsx    # Order management state
├── hooks/                  # Custom React hooks
│   ├── useAuth.js         # Access auth context
│   ├── useProduct.js      # Access product context
│   ├── useCart.js         # Access cart context
│   └── useOrder.js        # Access order context
├── services/              # API service layer
│   ├── api.js            # Axios configuration & interceptors
│   ├── authService.js    # Authentication API calls
│   ├── productService.js # Product API calls
│   └── orderService.js   # Order & license API calls
├── layouts/              # Layout components
│   ├── Header.jsx        # Navigation header
│   ├── Footer.jsx        # Application footer
│   └── MainLayout.jsx    # Main layout wrapper
├── styles/               # Global styles
│   └── index.css        # Global CSS
├── App.jsx              # Root app component with routing
└── main.jsx             # Application entry point
```

---

## Data Flow Architecture

### 1. **API Layer → Services**
```
Backend API → Axios Instance → Service Layer
     ↓                              ↓
   (with auth token             All API calls
   & error handling)            return {success, data}
```

**Files:** `src/services/api.js`, `src/services/*Service.js`

- Axios instance configured with base URL from `VITE_API_BASE_URL`
- Request interceptor adds JWT token from localStorage
- Response interceptor handles 401 errors (redirects to login)
- Services wrap API calls with error handling

### 2. **Services → Context**
```
Service Layer → Context Provider → Global State
     ↓                                    ↓
Call API                          Manage loading,
Get response                       error, data
→ Update context state
```

**Files:** `src/context/*.jsx`

All contexts follow this pattern:
- `useState` for data, loading, and error states
- `useCallback` for memoized action functions
- `useEffect` for side effects (fetching data)
- Export context and provider component

### 3. **Context → Components**
```
Global State (Context) → Custom Hooks → Components
        ↓                      ↓             ↓
    Contexts          ```useAuth()    Display data,
    Providers         useProduct()    handle actions
                      useCart()
                      useOrder()```
```

**Files:** `src/hooks/*.js`, `src/pages/*.jsx`, `src/components/*.jsx`

Components consume context via custom hooks, never directly accessing context.

### 4. **User Interaction Flow**
```
User Action → Component Handler → Service Call → API Endpoint
                                       ↓
                        Context Updated → Component Re-renders
```

**Example: Add to Cart**
1. User clicks "Add to Cart" on ProductCard
2. `handleAddToCart()` calls `addToCart()` from useCart hook
3. `useCart` updates CartContext state
4. Cart state is persisted to localStorage
5. Header CartSummary re-renders showing updated count

---

## State Management Strategy

### **Global State (Context API)**

#### **AuthContext** - Authentication State
Located: `src/context/AuthContext.jsx`

**State:**
- `user`: Current logged-in user object
- `isLoading`: Loading state for auth operations
- `error`: Error messages
- `isAuthenticated`: Boolean derived from user

**Actions:**
```javascript
register(email, password, name)  // Create new user
login(email, password)           // Login user
logout()                         // Logout user
clearError()                     // Clear error messages
```

**Data Stored in localStorage:**
- `authToken`: JWT token for API requests
- `user`: User object `{id, email, role}`

#### **ProductContext** - Product Data
Located: `src/context/ProductContext.jsx`

**State:**
- `products`: Array of all products
- `currentProduct`: Currently viewed product details
- `isLoading`: Loading state
- `error`: Error messages

**Actions:**
```javascript
fetchProducts(params)        // Get all products
fetchProductBySlug(slug)     // Get single product
clearCurrentProduct()        // Clear selected product
clearError()                 // Clear errors
```

#### **CartContext** - Shopping Cart
Located: `src/context/CartContext.jsx`

**State:**
- `cartItems`: Array of cart items

**Actions:**
```javascript
addToCart(product, quantity)     // Add product to cart
removeFromCart(productId)        // Remove product
updateQuantity(productId, qty)   // Update quantity
clearCart()                      // Clear entire cart
getTotal()                       // Calculate total price
getItemCount()                   // Count total items
```

**Data Stored in localStorage:**
- `cart`: Serialized cart items array

#### **OrderContext** - Order Management
Located: `src/context/OrderContext.jsx`

**State:**
- `orders`: Array of user's orders
- `currentOrder`: Order being processed
- `isLoading`: Loading state
- `error`: Error messages

**Actions:**
```javascript
createOrder(items)              // Submit order
fetchUserOrders()               // Get order history
fetchOrderLicenses(orderId)     // Get licenses for order
clearCurrentOrder()             // Clear current order
clearError()                    // Clear errors
```

---

## API Integration Points

### **Authentication Endpoints**

**POST /api/auth/register**
```javascript
// Service: authService.register({email, password, name})
// Request: {email: string, password: string, name: string}
// Response: {success: true, data: {id, email, token}}
// Context: AuthContext updates user state, stores token
```

**POST /api/auth/login**
```javascript
// Service: authService.login({email, password})
// Request: {email: string, password: string}
// Response: {success: true, data: {token, user: {id, email, role}}}
// Context: AuthContext updates user state, stores token
```

### **Product Endpoints**

**GET /api/products**
```javascript
// Service: productService.getAllProducts(params)
// Context: ProductContext.products = response.data
// Used in: ProductsPage, HomePage
```

**GET /api/products/:slug**
```javascript
// Service: productService.getProductBySlug(slug)
// Context: ProductContext.currentProduct = response.data
// Used in: ProductDetailPage
```

### **Order Endpoints**

**POST /api/orders**
```javascript
// Service: orderService.createOrder({items: [{productId, quantity}]})
// Action: Users clicks "Place Order" on CheckoutPage
// Flow: CartContext.cartItems → OrderContext.createOrder()
// Response: {success: true, data: {orderId, total}}
// Next: Redirect to OrderSuccessPage
```

**GET /api/orders/me**
```javascript
// Service: orderService.getUserOrders()
// Context: OrderContext.orders = response.data
// Used in: OrdersPage (protected route)
```

**GET /api/licenses/:orderId**
```javascript
// Service: orderService.getOrderLicenses(orderId)
// Context: OrderContext (individual fetch, not stored)
// Used in: OrderSuccessPage
```

---

## Error Handling Strategy

### **API Level**
- Axios request interceptor adds auth token
- Axios response interceptor catches 401 errors → redirects to login
- All services wrap API calls in try/catch
- Services throw standardized error object:
```javascript
{
  message: "User-friendly error message",
  status: 400,
  data: {}  // Raw API response
}
```

### **Context Level**
- Each context maintains `error` state
- Action functions catch service errors and update context.error
- Context exposes `clearError()` to reset error state

### **Component Level**
- Components access error via hook: `const { error, clearError } = useAuth()`
- ErrorAlert component displays error with close button
- Form validation happens before API call
- Loading spinners show during API requests
- User receives clear feedback on all operations

### **Example: Login Error Flow**
```
LoginPage Input → validateForm() → Form errors displayed
                                 ↓
                        (User fixes & submits)
                                 ↓
useAuth().login() → authService.login() → API error received
                                 ↓
                        throw standardized error
                                 ↓
                        AuthContext.error updated
                                 ↓
                        ErrorAlert component renders
                                 ↓
                        User clicks close → clearError()
```

---

## Loading State Handling

### **Patterns**

**1. Component-level Loading**
```javascript
const { isLoading } = useProduct();

if (isLoading) {
  return <LoadingSpinner />;
}
```

**2. Action-level Loading (with optimistic UI)**
```javascript
const { isLoading } = useAuth();

<button disabled={isLoading}>
  {isLoading ? 'Logging in...' : 'Login'}
</button>
```

**3. Conditional Rendering**
```javascript
{isLoading ? (
  <LoadingSpinner />
) : data.length === 0 ? (
  <EmptyState />
) : (
  <DataDisplay />
)}
```

---

## Route Structure

### **Public Routes**
- `/` - HomePage
- `/products` - Product listing
- `/product/:slug` - Product details
- `/cart` - Shopping cart
- `/login` - Login page
- `/register` - Registration page

### **Protected Routes** (Requires Authentication)
- `/checkout` - Order checkout (ProtectedRoute wrapper)
- `/order-success/:orderId` - Order confirmation
- `/orders` - User's order history (ProtectedRoute wrapper)

**Protection:**
ProtectedRoute component checks `isAuthenticated` from AuthContext. If false, redirects to `/login`.

---

## Security Implementation

### **Authentication**
- JWT tokens stored in localStorage (with access consideration)
- Token automatically added to all API requests via axios interceptor
- Logout clears both token and user from localStorage
- 401 responses trigger automatic logout + redirect to login

### **Request/Response Handling**
- Content-Type always set to application/json
- All user input is validated before API call
- Error responses never expose sensitive data to UI
- Each endpoint matches exact API contract format

### **CORS & API Base URL**
- API base URL from environment variable `VITE_API_BASE_URL`
- Supports different environments (dev/staging/production)
- Backend should configure CORS to allow frontend URL

---

## Development Workflow

### **Setup**
```bash
npm install
cp .env.example .env.local
# Edit VITE_API_BASE_URL in .env.local
npm run dev
```

### **Building for Production**
```bash
npm run build
npm run preview  # Preview production build
```

### **Environment Variables**
```env
VITE_API_BASE_URL=http://localhost:3000  # Dev
VITE_API_BASE_URL=https://api.alphanovatch.com  # Production
```

---

## Component Responsibilities

### **Layout Components**
- **Header**: Navigation, auth links, cart summary
- **Footer**: Static footer with links
- **MainLayout**: Wraps pages with Header/Footer + main container

### **Feature Components**
- **ProductCard**: Renders single product, handles add-to-cart
- **CartSummary**: Displays cart count and total
- **ErrorAlert**: Displays and dismisses error messages
- **LoadingSpinner**: Animated loading indicator
- **ProtectedRoute**: Auth-gated route wrapper

### **Page Components**
- Each page is full-screen route
- Implements specific feature (list, detail, auth, etc.)
- Owns its data fetching via context hooks
- Handles page-specific state (form input, filters)

---

## Key Architectural Principles

### **1. Separation of Concerns**
- API logic → Services
- State management → Context
- UI logic → Components
- Business logic → Hooks/Utils

### **2. Scalability**
- Modular component structure
- Reusable hooks for logic sharing
- Context for global state (not overused)
- CSS not coupled to components (no inline styles except for dynamic layouts)

### **3. Maintainability**
- Single responsibility principle per component
- Clear naming conventions
- Consistent patterns across codebase
- JSDoc comments on functions

### **4. Testability**
- Services are pure (easy to mock)
- Context hooks can be tested independently
- Components rely on hooks (easy to test with mocks)

### **5. Performance**
- useCallback memoization on context actions
- localStorage caching for cart
- Lazy route loading (via React Router)
- Optimized re-renders via proper state management

---

## API Contract Compliance

This frontend strictly follows the provided API contract:

### **Request/Response Formats**
Every service method matches exact endpoint specifications:
```javascript
// Matches: POST /api/auth/login required fields
await authService.login({ email, password })

// Matches: POST /api/orders required structure
await orderService.createOrder({ items: [{ productId, quantity }] })

// Matches: GET response format
const { success, data } = response
```

### **No Additional APIs**
- Frontend only calls endpoints specified in contract
- No invented endpoints
- No assumptions about backend behavior

### **Error Handling**
- Graceful handling of API errors
- User-friendly error messages
- Validation errors shown before API call
- 401 errors trigger re-authentication

---

## Future Enhancements

1. **Pagination** - Add pagination to product listing
2. **Search/Filters** - Product search and category filters
3. **Payment Integration** - Stripe/PayPal integration
4. **User Profile** - User account management page
5. **Reviews** - Product review system
6. **Wishlist** - Save favorite products
7. **Analytics** - User behavior tracking
8. **Caching Layer** - React Query for advanced caching
9. **PWA** - Progressive web app capabilities
10. **i18n** - Multi-language support

---

## Troubleshooting

### **"useAuth must be used within AuthProvider"**
- Ensure App.jsx wraps all routes with AuthProvider
- Component must be inside Auth context tree

### **401 Errors Keep Occurring**
- Check `VITE_API_BASE_URL` environment variable
- Verify backend is running and accessible
- Check localStorage has valid token (browser DevTools)

### **Cart Persists Between Sessions**
- Expected behavior - cart stored in localStorage
- Clear localStorage to reset: `localStorage.clear()`
- Logout clears only authToken and user, not cart

### **Products Not Loading**
- Verify API endpoint is correct and backend running
- Check network tab in DevTools for API errors
- Verify response matches contract format

---

## Summary

This is a production-ready ecommerce frontend that:
- ✅ Follows React best practices
- ✅ Implements clean architecture patterns
- ✅ Strictly adheres to API contract
- ✅ Handles errors gracefully
- ✅ Manages state efficiently
- ✅ Provides excellent user experience
- ✅ Scales for future features

The architecture prioritizes maintainability, scalability, and developer experience while delivering a seamless user experience.
