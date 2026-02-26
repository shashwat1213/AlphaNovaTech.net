import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Helmet } from 'react-helmet-async';
import { useCart } from '../hooks/useCart';
import { useAuth } from '../hooks/useAuth';
import MainLayout from '../layouts/MainLayout';

/**
 * Cart Page
 * Displays shopping cart and allows checkout
 */
const CartPage = () => {
  const navigate = useNavigate();
  const { cartItems, removeFromCart, updateQuantity, clearCart, getTotal } = useCart();
  const { isAuthenticated } = useAuth();

  const handleCheckout = () => {
    if (!isAuthenticated) {
      navigate('/login');
      return;
    }
    navigate('/checkout');
  };

  const total = getTotal();

  return (
    <MainLayout>
      <Helmet>
        <title>Shopping Cart - AlphaNovaTech</title>
        <meta name="description" content="Review and manage your shopping cart" />
      </Helmet>

      <h1>Shopping Cart</h1>

      {cartItems.length === 0 ? (
        <div style={{ textAlign: 'center', padding: '3rem' }}>
          <p style={{ fontSize: '1.1rem', color: '#666' }}>
            Your cart is empty
          </p>
          <Link
            to="/products"
            style={{
              display: 'inline-block',
              marginTop: '1rem',
              padding: '0.5rem 1.5rem',
              backgroundColor: '#3498db',
              color: '#fff',
              textDecoration: 'none',
              borderRadius: '4px',
              fontWeight: 'bold',
            }}
          >
            Continue Shopping
          </Link>
        </div>
      ) : (
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 300px', gap: '2rem' }}>
          {/* Cart Items */}
          <div>
            <table
              style={{
                width: '100%',
                borderCollapse: 'collapse',
                marginBottom: '2rem',
              }}
            >
              <thead>
                <tr style={{ borderBottom: '2px solid #ddd' }}>
                  <th style={{ textAlign: 'left', padding: '1rem' }}>Product</th>
                  <th style={{ textAlign: 'center', padding: '1rem' }}>Price</th>
                  <th style={{ textAlign: 'center', padding: '1rem' }}>Quantity</th>
                  <th style={{ textAlign: 'right', padding: '1rem' }}>Total</th>
                  <th style={{ textAlign: 'center', padding: '1rem' }}>Action</th>
                </tr>
              </thead>
              <tbody>
                {cartItems.map((item) => (
                  <tr
                    key={item.productId}
                    style={{ borderBottom: '1px solid #eee' }}
                  >
                    <td style={{ padding: '1rem' }}>
                      <Link
                        to={`/product/${item.slug}`}
                        style={{
                          color: '#3498db',
                          textDecoration: 'none',
                        }}
                      >
                        {item.name}
                      </Link>
                    </td>
                    <td style={{ textAlign: 'center', padding: '1rem' }}>
                      ${item.price.toFixed(2)}
                    </td>
                    <td style={{ textAlign: 'center', padding: '1rem' }}>
                      <input
                        type="number"
                        min="1"
                        value={item.quantity}
                        onChange={(e) =>
                          updateQuantity(
                            item.productId,
                            Math.max(1, parseInt(e.target.value) || 1)
                          )
                        }
                        style={{
                          width: '60px',
                          padding: '0.25rem',
                          border: '1px solid #ddd',
                          borderRadius: '4px',
                          textAlign: 'center',
                        }}
                      />
                    </td>
                    <td
                      style={{
                        textAlign: 'right',
                        padding: '1rem',
                        fontWeight: 'bold',
                      }}
                    >
                      ${(item.price * item.quantity).toFixed(2)}
                    </td>
                    <td style={{ textAlign: 'center', padding: '1rem' }}>
                      <button
                        onClick={() => removeFromCart(item.productId)}
                        style={{
                          padding: '0.25rem 0.75rem',
                          backgroundColor: '#e74c3c',
                          color: '#fff',
                          border: 'none',
                          borderRadius: '4px',
                          cursor: 'pointer',
                          fontSize: '0.9rem',
                        }}
                      >
                        Remove
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>

            <button
              onClick={() => clearCart()}
              style={{
                padding: '0.5rem 1rem',
                backgroundColor: '#95a5a6',
                color: '#fff',
                border: 'none',
                borderRadius: '4px',
                cursor: 'pointer',
              }}
            >
              Clear Cart
            </button>
          </div>

          {/* Cart Summary */}
          <div
            style={{
              border: '1px solid #ddd',
              borderRadius: '8px',
              padding: '1.5rem',
              backgroundColor: '#f9f9f9',
              height: 'fit-content',
            }}
          >
            <h3>Order Summary</h3>

            <div
              style={{
                marginBottom: '1rem',
                paddingBottom: '1rem',
                borderBottom: '1px solid #ddd',
              }}
            >
              <div
                style={{
                  display: 'flex',
                  justifyContent: 'space-between',
                  marginBottom: '0.5rem',
                }}
              >
                <span>Items:</span>
                <span>{cartItems.length}</span>
              </div>
              <div
                style={{
                  display: 'flex',
                  justifyContent: 'space-between',
                  marginBottom: '0.5rem',
                }}
              >
                <span>Subtotal:</span>
                <span>${total.toFixed(2)}</span>
              </div>
            </div>

            <div
              style={{
                fontSize: '1.2rem',
                fontWeight: 'bold',
                marginBottom: '1.5rem',
                display: 'flex',
                justifyContent: 'space-between',
              }}
            >
              <span>Total:</span>
              <span>${total.toFixed(2)}</span>
            </div>

            <button
              onClick={handleCheckout}
              style={{
                width: '100%',
                padding: '1rem',
                backgroundColor: '#27ae60',
                color: '#fff',
                border: 'none',
                borderRadius: '4px',
                cursor: 'pointer',
                fontWeight: 'bold',
                fontSize: '1rem',
              }}
            >
              Proceed to Checkout
            </button>

            {!isAuthenticated && (
              <p
                style={{
                  marginTop: '1rem',
                  padding: '0.5rem',
                  backgroundColor: '#fff3cd',
                  color: '#856404',
                  borderRadius: '4px',
                  fontSize: '0.9rem',
                  textAlign: 'center',
                }}
              >
                Please log in to proceed with checkout
              </p>
            )}
          </div>
        </div>
      )}
    </MainLayout>
  );
};

export default CartPage;
