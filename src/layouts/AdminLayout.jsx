import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../hooks/useAuth';

/**
 * AdminLayout Component
 * Admin panel layout with sidebar navigation
 */
const AdminLayout = ({ children }) => {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate('/');
  };

  return (
    <div style={{ display: 'flex', minHeight: '100vh' }}>
      {/* Sidebar */}
      <aside
        style={{
          width: '250px',
          backgroundColor: '#2c3e50',
          color: '#fff',
          padding: '2rem 0',
          boxShadow: '2px 0 4px rgba(0,0,0,0.1)',
        }}
      >
        <div style={{ padding: '0 1.5rem', marginBottom: '2rem' }}>
          <h2 style={{ margin: '0', fontSize: '1.5rem' }}>Admin Panel</h2>
        </div>

        <nav>
          <Link
            to="/admin"
            style={{
              display: 'block',
              padding: '1rem 1.5rem',
              color: '#fff',
              textDecoration: 'none',
              borderLeft: '4px solid transparent',
              transition: 'all 0.3s ease',
            }}
            onMouseEnter={(e) => {
              e.target.style.backgroundColor = 'rgba(52, 73, 94, 0.7)';
              e.target.style.borderLeftColor = '#3498db';
            }}
            onMouseLeave={(e) => {
              e.target.style.backgroundColor = 'transparent';
              e.target.style.borderLeftColor = 'transparent';
            }}
          >
            📊 Dashboard
          </Link>
          <Link
            to="/admin/products"
            style={{
              display: 'block',
              padding: '1rem 1.5rem',
              color: '#fff',
              textDecoration: 'none',
              borderLeft: '4px solid transparent',
              transition: 'all 0.3s ease',
            }}
            onMouseEnter={(e) => {
              e.target.style.backgroundColor = 'rgba(52, 73, 94, 0.7)';
              e.target.style.borderLeftColor = '#3498db';
            }}
            onMouseLeave={(e) => {
              e.target.style.backgroundColor = 'transparent';
              e.target.style.borderLeftColor = 'transparent';
            }}
          >
            📦 Manage Products
          </Link>
        </nav>

        <div
          style={{
            position: 'absolute',
            bottom: '2rem',
            left: 0,
            right: 0,
            padding: '0 1.5rem',
          }}
        >
          <div style={{ fontSize: '0.9rem', marginBottom: '1rem' }}>
            <p style={{ margin: '0 0 0.5rem 0' }}>Logged in as:</p>
            <p style={{ margin: '0', fontWeight: 'bold' }}>{user?.email}</p>
          </div>
          <button
            onClick={handleLogout}
            style={{
              width: '100%',
              padding: '0.75rem',
              backgroundColor: '#e74c3c',
              color: '#fff',
              border: 'none',
              borderRadius: '4px',
              cursor: 'pointer',
              fontSize: '0.9rem',
              transition: 'background-color 0.3s ease',
            }}
            onMouseEnter={(e) => {
              e.target.style.backgroundColor = '#c0392b';
            }}
            onMouseLeave={(e) => {
              e.target.style.backgroundColor = '#e74c3c';
            }}
          >
            Logout
          </button>
        </div>
      </aside>

      {/* Main Content */}
      <main
        style={{
          flex: 1,
          padding: '2rem',
          backgroundColor: '#ecf0f1',
          overflowY: 'auto',
        }}
      >
        {children}
      </main>
    </div>
  );
};

export default AdminLayout;
