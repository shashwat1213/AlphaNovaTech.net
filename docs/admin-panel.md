# Admin Panel Documentation

## Overview
A modular admin panel system has been added to the AlphaNovaTech application for managing products. The admin panel is role-based and only accessible to users with `admin` role.

## Architecture

### File Structure
```
src/
├── pages/admin/
│   ├── AdminDashboard.jsx      # Main admin dashboard
│   ├── ProductsList.jsx        # View/edit/delete products
│   ├── AddProduct.jsx          # Create new product
│   └── EditProduct.jsx         # Edit existing product
├── layouts/
│   └── AdminLayout.jsx         # Admin-specific layout with sidebar
├── components/
│   └── ProtectedRoute.jsx      # Role-based access control wrapper
└── services/
    └── productService.js       # Extended with update/delete methods
```

### Routes

| Path | Component | Purpose |
|------|-----------|---------|
| `/admin` | AdminDashboard | Dashboard overview |
| `/admin/products` | ProductsList | View all products, delete |
| `/admin/products/new` | AddProduct | Create new product |
| `/admin/products/edit/:id` | EditProduct | Edit product details |

## Components

### ProtectedRoute
Wrapper component that enforces role-based access control.

```jsx
<ProtectedRoute requiredRole="admin">
  <AdminPage />
</ProtectedRoute>
```

- Redirects unauthenticated users to `/login`
- Redirects non-admin users to `/`
- Shows loading state while checking authentication

### AdminLayout
Main layout for all admin pages with sidebar navigation.

**Features:**
- Persistent sidebar navigation
- Quick action links
- User info display
- Logout button
- Responsive design

### AdminDashboard
Overview page showing:
- Total product count
- Quick action links
- Statistics card layout

### ProductsList
Displays all products in a table with:
- Product name, slug, price, category
- Edit and delete actions
- "Add Product" button
- Error handling

### AddProduct
Form to create new product with fields:
- Product Name (required)
- Product Slug (required)
- Price (required, numeric)
- Category ID (optional)
- Description (required)

**Validation:**
- All required fields must be filled
- Price must be numeric and positive
- Form disables during submission

### EditProduct
Form to update existing product. Same fields as `AddProduct`.

## Service Layer Extensions

### productService Methods

#### updateProduct
```javascript
await productService.updateProduct(productId, {
  name: 'string',
  slug: 'string',
  price: number,
  categoryId: 'uuid',
  description: 'string'
});
```

#### deleteProduct
```javascript
await productService.deleteProduct(productId);
```

Both methods follow the existing error handling pattern with structured error responses.

## Authentication & Authorization

### User Role
The auth system stores user role during login:
```javascript
{
  id: 'uuid',
  email: 'string',
  role: 'admin|user'
}
```

### Protected Routes
Admin pages are wrapped with `ProtectedRoute` component that:
1. Checks if user is authenticated
2. Verifies user has `admin` role
3. Redirects unauthorized users

## Styling

- **No inline CSS frameworks** - Uses inline styles for consistency
- **Color scheme:**
  - Primary: #2c3e50 (dark blue-gray)
  - Success: #27ae60 (green)
  - Danger: #e74c3c (red)
  - Info: #3498db (blue)
  - Background: #ecf0f1 (light gray)

- **Components:**
  - Sidebar: Fixed, dark background
  - Forms: Clean, modern with proper spacing
  - Tables: Striped rows with hover effects
  - Buttons: Color-coded with hover states

## Usage

### To Access Admin Panel
1. Login with admin account
2. User must have `role: 'admin'`
3. Navigate to `/admin`

### To Add a Product
1. Go to `/admin/products`
2. Click "+ Add Product" button
3. Fill in form with product details
4. Submit to create product

### To Edit a Product
1. Go to `/admin/products`
2. Click "Edit" button for desired product
3. Update the form
4. Click "Update Product"

### To Delete a Product
1. Go to `/admin/products`
2. Click "Delete" button for desired product
3. Confirm deletion in popup

## API Integration

The admin panel integrates with your backend API:

### POST /api/products (Create)
**Request:** Product data object
**Response:** Created product data

### PUT /api/products/:id (Update)
**Request:** Updated product data
**Response:** Updated product data

### DELETE /api/products/:id (Delete)
**Request:** None (ID in URL)
**Response:** Success confirmation

**Note:** Update and Delete endpoints follow your existing API contract pattern.

## Error Handling

- Form validation with user-friendly messages
- API error capture and display
- Loading states during operations
- Success notifications with redirect
- Network error handling

## Future Enhancements

Possible improvements (not included in current implementation):
- Product image upload
- Bulk product operations
- Advanced filtering/search
- Product categories management
- Order management admin panel
- User management admin panel
- Analytics dashboard
- Audit logs

## Configuration

### Environment Variables
Uses existing `VITE_API_BASE_URL` from your `.env.local` file.

No additional environment variables required for admin panel.

## Browser Support
- Modern browsers (Chrome, Firefox, Safari, Edge)
- Responsive design for desktop and tablet
- Mobile optimization: Sidebar collapses on small screens

