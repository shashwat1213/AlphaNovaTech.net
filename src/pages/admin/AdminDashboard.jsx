import React, { useEffect, useState } from 'react';
import { Helmet } from 'react-helmet-async';
import AdminLayout from '../../layouts/AdminLayout';
import productService from '../../services/productService';

/**
 * AdminDashboard Component
 * Main admin dashboard page
 */
const AdminDashboard = () => {
  const [stats, setStats] = useState({
    totalProducts: 0,
    loading: true,
    error: null,
  });

  useEffect(() => {
    const fetchStats = async () => {
      try {
        const response = await productService.getAllProducts();
        setStats({
          totalProducts: response.data?.length || 0,
          loading: false,
          error: null,
        });
      } catch (err) {
        setStats({
          totalProducts: 0,
          loading: false,
          error: err.message,
        });
      }
    };

    fetchStats();
  }, []);

  const dashboardCardStyle = {
    backgroundColor: '#fff',
    padding: '2rem',
    borderRadius: '8px',
    boxShadow: '0 2px 4px rgba(0,0,0,0.1)',
    marginBottom: '1rem',
  };

  const cardTitleStyle = {
    margin: '0 0 0.5rem 0',
    color: '#2c3e50',
    fontSize: '0.9rem',
  };

  const cardValueStyle = {
    margin: '0',
    fontSize: '2rem',
    fontWeight: 'bold',
    color: '#3498db',
  };

  return (
    <>
      <Helmet>
        <title>Admin Dashboard | AlphaNovaTech</title>
        <meta name="description" content="Admin dashboard for managing products" />
      </Helmet>

      <AdminLayout>
        <div>
          <h1
            style={{
              margin: '0 0 2rem 0',
              color: '#2c3e50',
            }}
          >
            Dashboard
          </h1>

          <div
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))',
              gap: '1.5rem',
            }}
          >
            {/* Total Products Card */}
            <div style={dashboardCardStyle}>
              <p style={cardTitleStyle}>Total Products</p>
              <p style={cardValueStyle}>
                {stats.loading ? '...' : stats.totalProducts}
              </p>
            </div>

            {/* Quick Actions */}
            <div style={dashboardCardStyle}>
              <p style={cardTitleStyle}>Quick Actions</p>
              <div style={{ marginTop: '1rem' }}>
                <a
                  href="/admin/products"
                  style={{
                    display: 'block',
                    padding: '0.75rem 0',
                    color: '#3498db',
                    textDecoration: 'none',
                    borderBottom: '1px solid #ecf0f1',
                  }}
                  onMouseEnter={(e) => (e.target.style.color = '#2980b9')}
                  onMouseLeave={(e) => (e.target.style.color = '#3498db')}
                >
                  → View Products
                </a>
                <a
                  href="/admin/products/new"
                  style={{
                    display: 'block',
                    padding: '0.75rem 0',
                    color: '#3498db',
                    textDecoration: 'none',
                    borderBottom: '1px solid #ecf0f1',
                  }}
                  onMouseEnter={(e) => (e.target.style.color = '#2980b9')}
                  onMouseLeave={(e) => (e.target.style.color = '#3498db')}
                >
                  → Add New Product
                </a>
              </div>
            </div>
          </div>

          {stats.error && (
            <div
              style={{
                marginTop: '2rem',
                padding: '1rem',
                backgroundColor: '#f8d7da',
                color: '#721c24',
                borderRadius: '4px',
              }}
            >
              Error: {stats.error}
            </div>
          )}
        </div>
      </AdminLayout>
    </>
  );
};

export default AdminDashboard;
