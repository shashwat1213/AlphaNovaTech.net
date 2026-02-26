import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Helmet } from 'react-helmet-async';
import { useCart } from '../hooks/useCart';
import { useOrder } from '../hooks/useOrder';
import { useAuth } from '../hooks/useAuth';
import ErrorAlert from '../components/ErrorAlert';
import LoadingSpinner from '../components/LoadingSpinner';
import MainLayout from '../layouts/MainLayout';

/**
 * Checkout Page
 * Final order submission page
 */
const CheckoutPage = () => {
  const navigate = useNavigate();
  const { cartItems, getTotal, clearCart } = useCart();
  const { createOrder, isLoading, error, clearError, currentOrder } = useOrder();
  const { isAuthenticated } = useAuth();
  const [isProcessing, setIsProcessing] = useState(false);

  // Redirect if not authenticated or cart is empty
  React.useEffect(() => {
    if (!isAuthenticated) {
      navigate('/login');
    }
    if (cartItems.length === 0 && !currentOrder) {
      navigate('/cart');
    }
  }, []);

  const handlePlaceOrder = async () => {
    clearError();
    setIsProcessing(true);

    try {
      // Prepare order items from cart
      const items = cartItems.map((item) => ({
        productId: item.productId,
        quantity: item.quantity,
      }));

      // Create order
      const response = await createOrder(items);

      // Clear cart after successful order
      clearCart();

      // Redirect to order success page
      setTimeout(() => {
        navigate(`/order-success/${response.data.orderId}`);
      }, 1000);
    } catch (err) {
      // Error is displayed via ErrorAlert component
      setIsProcessing(false);
    }
  };

  if (currentOrder) {
    return (
      <MainLayout>
        <div style={{ textAlign: 'center', padding: '3rem' }}>
          <LoadingSpinner />
          <p>Processing your order...</p>
        </div>
      </MainLayout>
    );
  }

  const total = getTotal();

  return (
    <MainLayout>
      <Helmet>
        <title>Checkout - AlphaNovaTech</title>
        <meta name="description" content="Complete your purchase" />
      </Helmet>

      <h1>Checkout</h1>

      {error && <ErrorAlert message={error} onClose={clearError} />}

      <div style={{ display: 'grid', gridTemplateColumns: '1fr 350px', gap: '2rem' }}>
        {/* Order Review */}
        <div>
          <h2>Order Review</h2>

          <div
            style={{
              border: '1px solid #ddd',
              borderRadius: '8px',
              overflow: 'hidden',
            }}
          >
            <table
              style={{
                width: '100%',
                borderCollapse: 'collapse',
              }}
            >
              <thead>
                <tr style={{ backgroundColor: '#f5f5f5', borderBottom: '1px solid #ddd' }}>
                  <th style={{ textAlign: 'left', padding: '1rem' }}>Product</th>
                  <th style={{ textAlign: 'center', padding: '1rem' }}>Qty</th>
                  <th style={{ textAlign: 'right', padding: '1rem' }}>Price</th>
                  <th style={{ textAlign: 'right', padding: '1rem' }}>Total</th>
                </tr>
              </thead>
              <tbody>
                {cartItems.map((item) => (
                  <tr key={item.productId} style={{ borderBottom: '1px solid #eee' }}>
                    <td style={{ padding: '1rem' }}>{item.name}</td>
                    <td style={{ textAlign: 'center', padding: '1rem' }}>
                      {item.quantity}
                    </td>
                    <td style={{ textAlign: 'right', padding: '1rem' }}>
                      ${item.price.toFixed(2)}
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
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          {/* Shipping Info Placeholder */}
          <div
            style={{
              marginTop: '2rem',
              padding: '1.5rem',
              backgroundColor: '#ecf0f1',
              borderRadius: '8px',
            }}
          >
            <h3>Shipping Information</h3>
            <p style={{ color: '#666' }}>
              In a real application, you would collect shipping address, 
              payment information, and other details here.
            </p>
            <p style={{ color: '#666', fontSize: '0.9rem', fontStyle: 'italic' }}>
              This demo focuses on the frontend architecture. Payment processing 
              would require additional backend integration.
            </p>
          </div>
        </div>

        {/* Order Summary */}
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
            <div
              style={{
                display: 'flex',
                justifyContent: 'space-between',
                marginBottom: '0.5rem',
              }}
            >
              <span>Shipping:</span>
              <span>Free</span>
            </div>
            <div
              style={{
                display: 'flex',
                justifyContent: 'space-between',
              }}
            >
              <span>Tax:</span>
              <span>${(total * 0.1).toFixed(2)}</span>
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
            <span>${(total * 1.1).toFixed(2)}</span>
          </div>

          <button
            onClick={handlePlaceOrder}
            disabled={isProcessing || isLoading}
            style={{
              width: '100%',
              padding: '1rem',
              backgroundColor:
                isProcessing || isLoading ? '#95a5a6' : '#27ae60',
              color: '#fff',
              border: 'none',
              borderRadius: '4px',
              cursor: isProcessing || isLoading ? 'not-allowed' : 'pointer',
              fontWeight: 'bold',
              fontSize: '1rem',
            }}
          >
            {isProcessing || isLoading ? 'Processing...' : 'Place Order'}
          </button>

          <button
            onClick={() => navigate('/cart')}
            style={{
              width: '100%',
              marginTop: '0.5rem',
              padding: '0.75rem',
              backgroundColor: '#95a5a6',
              color: '#fff',
              border: 'none',
              borderRadius: '4px',
              cursor: 'pointer',
            }}
          >
            Back to Cart
          </button>
        </div>
      </div>
    </MainLayout>
  );
};

export default CheckoutPage;
