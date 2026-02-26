import React, { useEffect, useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { Helmet } from 'react-helmet-async';
import { useOrder } from '../hooks/useOrder';
import LoadingSpinner from '../components/LoadingSpinner';
import ErrorAlert from '../components/ErrorAlert';
import MainLayout from '../layouts/MainLayout';

/**
 * Order Success Page
 * Displays order confirmation and license keys if available
 */
const OrderSuccessPage = () => {
  const { orderId } = useParams();
  const { fetchOrderLicenses, isLoading, error, clearError } = useOrder();
  const [licenses, setLicenses] = useState([]);
  const [hasError, setHasError] = useState(false);

  // Fetch licenses for the order
  useEffect(() => {
    const getLicenses = async () => {
      try {
        const data = await fetchOrderLicenses(orderId);
        setLicenses(data);
      } catch (err) {
        setHasError(true);
      }
    };

    if (orderId) {
      getLicenses();
    }
  }, [orderId]);

  return (
    <MainLayout>
      <Helmet>
        <title>Order Confirmation - AlphaNovaTech</title>
        <meta name="description" content="Your order has been confirmed" />
      </Helmet>

      <div
        style={{
          maxWidth: '600px',
          margin: '3rem auto',
          padding: '2rem',
          backgroundColor: '#d4edda',
          border: '1px solid #c3e6cb',
          borderRadius: '8px',
          textAlign: 'center',
        }}
      >
        <h1 style={{ color: '#155724', marginTop: 0 }}>✓ Order Confirmed!</h1>
        <p style={{ color: '#155724', fontSize: '1.1rem' }}>
          Thank you for your purchase. Your order has been successfully created.
        </p>
        <p style={{ color: '#155724', fontSize: '0.95rem' }}>
          Order ID: <strong>{orderId}</strong>
        </p>
      </div>

      {error && <ErrorAlert message={error} onClose={clearError} />}

      {/* Licenses Section */}
      {!hasError && (
        <div
          style={{
            maxWidth: '600px',
            margin: '2rem auto',
            padding: '2rem',
            backgroundColor: '#f9f9f9',
            border: '1px solid #ddd',
            borderRadius: '8px',
          }}
        >
          <h2>Your License Keys</h2>

          {isLoading ? (
            <LoadingSpinner />
          ) : licenses.length === 0 ? (
            <p style={{ color: '#666' }}>
              No license keys available for this order. Please check back later or contact support.
            </p>
          ) : (
            <div>
              {licenses.map((license, index) => (
                <div
                  key={index}
                  style={{
                    padding: '1rem',
                    marginBottom: '1rem',
                    backgroundColor: '#fff',
                    border: '1px solid #ddd',
                    borderRadius: '4px',
                  }}
                >
                  <h4 style={{ marginTop: 0, marginBottom: '0.5rem' }}>
                    {license.productName}
                  </h4>
                  <p style={{ margin: '0.5rem 0' }}>
                    <strong>License Key:</strong>
                  </p>
                  <code
                    style={{
                      display: 'block',
                      padding: '0.75rem',
                      backgroundColor: '#f5f5f5',
                      border: '1px solid #eee',
                      borderRadius: '4px',
                      wordBreak: 'break-all',
                      fontFamily: 'monospace',
                      fontSize: '0.9rem',
                    }}
                  >
                    {license.licenseKey}
                  </code>
                  <button
                    onClick={() => {
                      navigator.clipboard.writeText(license.licenseKey);
                      alert('License key copied to clipboard!');
                    }}
                    style={{
                      marginTop: '0.5rem',
                      padding: '0.5rem 1rem',
                      backgroundColor: '#3498db',
                      color: '#fff',
                      border: 'none',
                      borderRadius: '4px',
                      cursor: 'pointer',
                      fontSize: '0.9rem',
                    }}
                  >
                    Copy License Key
                  </button>
                </div>
              ))}
            </div>
          )}
        </div>
      )}

      {/* Next Steps */}
      <div
        style={{
          maxWidth: '600px',
          margin: '2rem auto',
          padding: '2rem',
          backgroundColor: '#ecf0f1',
          borderRadius: '8px',
        }}
      >
        <h2>What's Next?</h2>
        <ul style={{ textAlign: 'left', color: '#555' }}>
          <li>Check your email for order confirmation and license details</li>
          <li>Download your purchased products from your account</li>
          <li>Save your license keys in a secure location</li>
          <li>Contact support if you have any questions</li>
        </ul>
      </div>

      {/* Actions */}
      <div style={{ textAlign: 'center', margin: '2rem 0' }}>
        <Link
          to="/products"
          style={{
            display: 'inline-block',
            marginRight: '1rem',
            padding: '0.75rem 1.5rem',
            backgroundColor: '#3498db',
            color: '#fff',
            textDecoration: 'none',
            borderRadius: '4px',
            fontWeight: 'bold',
          }}
        >
          Continue Shopping
        </Link>
        <Link
          to="/orders"
          style={{
            display: 'inline-block',
            padding: '0.75rem 1.5rem',
            backgroundColor: '#27ae60',
            color: '#fff',
            textDecoration: 'none',
            borderRadius: '4px',
            fontWeight: 'bold',
          }}
        >
          View My Orders
        </Link>
      </div>
    </MainLayout>
  );
};

export default OrderSuccessPage;
