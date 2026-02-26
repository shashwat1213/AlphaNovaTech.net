import React, { useEffect } from 'react';
import { Link } from 'react-router-dom';
import { Helmet } from 'react-helmet-async';
import { useOrder } from '../hooks/useOrder';
import LoadingSpinner from '../components/LoadingSpinner';
import ErrorAlert from '../components/ErrorAlert';
import MainLayout from '../layouts/MainLayout';
import ProtectedRoute from '../components/ProtectedRoute';

/**
 * Orders Page
 * Displays user's order history
 */
const OrdersPageContent = () => {
  const { orders, isLoading, error, fetchUserOrders, clearError } = useOrder();

  // Fetch user orders on mount
  useEffect(() => {
    fetchUserOrders();
  }, []);

  return (
    <MainLayout>
      <Helmet>
        <title>My Orders - AlphaNovaTech</title>
        <meta name="description" content="View your order history" />
      </Helmet>

      <h1>My Orders</h1>

      {error && <ErrorAlert message={error} onClose={clearError} />}

      {isLoading ? (
        <LoadingSpinner />
      ) : orders.length === 0 ? (
        <div style={{ textAlign: 'center', padding: '3rem' }}>
          <p style={{ fontSize: '1.1rem', color: '#666' }}>
            You haven't placed any orders yet.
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
            Start Shopping
          </Link>
        </div>
      ) : (
        <div
          style={{
            display: 'grid',
            gap: '1.5rem',
          }}
        >
          {orders.map((order) => (
            <div
              key={order.id || order.orderId}
              style={{
                border: '1px solid #ddd',
                borderRadius: '8px',
                padding: '1.5rem',
                backgroundColor: '#f9f9f9',
              }}
            >
              <div
                style={{
                  display: 'grid',
                  gridTemplateColumns: '1fr 1fr 1fr 150px',
                  gap: '1rem',
                  alignItems: 'center',
                  marginBottom: '1rem',
                }}
              >
                <div>
                  <p style={{ fontSize: '0.9rem', color: '#666', margin: '0 0 0.25rem 0' }}>
                    Order ID
                  </p>
                  <p style={{ fontWeight: 'bold', margin: 0 }}>
                    {order.id || order.orderId}
                  </p>
                </div>
                <div>
                  <p style={{ fontSize: '0.9rem', color: '#666', margin: '0 0 0.25rem 0' }}>
                    Order Date
                  </p>
                  <p style={{ fontWeight: 'bold', margin: 0 }}>
                    {order.createdAt
                      ? new Date(order.createdAt).toLocaleDateString()
                      : 'N/A'}
                  </p>
                </div>
                <div>
                  <p style={{ fontSize: '0.9rem', color: '#666', margin: '0 0 0.25rem 0' }}>
                    Total
                  </p>
                  <p style={{ fontWeight: 'bold', margin: 0, fontSize: '1.1rem', color: '#3498db' }}>
                    ${(order.total || 0).toFixed(2)}
                  </p>
                </div>
                <div>
                  <p style={{ fontSize: '0.9rem', color: '#666', margin: '0 0 0.25rem 0' }}>
                    Status
                  </p>
                  <span
                    style={{
                      display: 'inline-block',
                      padding: '0.25rem 0.75rem',
                      backgroundColor: '#d4edda',
                      color: '#155724',
                      borderRadius: '4px',
                      fontSize: '0.85rem',
                      fontWeight: 'bold',
                    }}
                  >
                    {order.status || 'Completed'}
                  </span>
                </div>
              </div>

              {/* Order Items */}
              {order.items && order.items.length > 0 && (
                <div style={{ marginBottom: '1rem', paddingTop: '1rem', borderTop: '1px solid #ddd' }}>
                  <p style={{ fontSize: '0.9rem', fontWeight: 'bold', color: '#666', margin: '0 0 0.5rem 0' }}>
                    Items ({order.items.length})
                  </p>
                  <ul style={{ margin: 0, paddingLeft: '1.5rem' }}>
                    {order.items.map((item, idx) => (
                      <li key={idx} style={{ color: '#555', margin: '0.25rem 0' }}>
                        {item.name || item.productName} x{item.quantity}
                      </li>
                    ))}
                  </ul>
                </div>
              )}

              {/* Actions */}
              <div
                style={{
                  display: 'flex',
                  gap: '0.5rem',
                  paddingTop: '1rem',
                  borderTop: '1px solid #ddd',
                }}
              >
                <Link
                  to={`/order-success/${order.id || order.orderId}`}
                  style={{
                    padding: '0.5rem 1rem',
                    backgroundColor: '#3498db',
                    color: '#fff',
                    textDecoration: 'none',
                    borderRadius: '4px',
                    cursor: 'pointer',
                    fontSize: '0.9rem',
                    fontWeight: 'bold',
                  }}
                >
                  View Details
                </Link>
                <button
                  style={{
                    padding: '0.5rem 1rem',
                    backgroundColor: '#95a5a6',
                    color: '#fff',
                    border: 'none',
                    borderRadius: '4px',
                    cursor: 'pointer',
                    fontSize: '0.9rem',
                  }}
                  onClick={() => {
                    alert('Download feature would be implemented in production');
                  }}
                >
                  Download Invoice
                </button>
              </div>
            </div>
          ))}
        </div>
      )}
    </MainLayout>
  );
};

/**
 * Orders Page with Protected Route
 */
const OrdersPage = () => {
  return (
    <ProtectedRoute>
      <OrdersPageContent />
    </ProtectedRoute>
  );
};

export default OrdersPage;
