import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../hooks/useAuth';
import CartSummary from '../components/CartSummary';

/**
 * Header Component
 * Main navigation header with auth links and cart
 */
const Header = () => {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate('/');
  };

  return (
    <header
      style={{
        backgroundColor: '#2c3e50',
        color: '#fff',
        padding: '1rem 2rem',
        boxShadow: '0 2px 4px rgba(0,0,0,0.1)',
      }}
    >
      <div
        style={{
          maxWidth: '1200px',
          margin: '0 auto',
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
        }}
      >
        {/* Logo */}
        <Link
          to="/"
          style={{
            fontSize: '1.5rem',
            fontWeight: 'bold',
            textDecoration: 'none',
            color: '#fff',
          }}
        >
          AlphaNovaTech
        </Link>

        {/* Navigation */}
        <nav style={{ display: 'flex', gap: '2rem', alignItems: 'center' }}>
          <Link
            to="/products"
            style={{
              textDecoration: 'none',
              color: '#fff',
              cursor: 'pointer',
            }}
          >
            Products
          </Link>

          {user ? (
            <>
              <span>{user.email}</span>
              <Link
                to="/orders"
                style={{
                  textDecoration: 'none',
                  color: '#fff',
                  cursor: 'pointer',
                }}
              >
                My Orders
              </Link>
              <button
                onClick={handleLogout}
                style={{
                  padding: '0.5rem 1rem',
                  backgroundColor: '#e74c3c',
                  color: '#fff',
                  border: 'none',
                  borderRadius: '4px',
                  cursor: 'pointer',
                  fontWeight: 'bold',
                }}
              >
                Logout
              </button>
            </>
          ) : (
            <>
              <Link
                to="/login"
                style={{
                  textDecoration: 'none',
                  color: '#fff',
                  cursor: 'pointer',
                }}
              >
                Login
              </Link>
              <Link
                to="/register"
                style={{
                  padding: '0.5rem 1rem',
                  backgroundColor: '#3498db',
                  color: '#fff',
                  textDecoration: 'none',
                  borderRadius: '4px',
                  cursor: 'pointer',
                  fontWeight: 'bold',
                }}
              >
                Register
              </Link>
            </>
          )}

          <Link
            to="/cart"
            style={{
              textDecoration: 'none',
              color: '#fff',
              cursor: 'pointer',
              padding: '0.5rem 1rem',
              backgroundColor: '#27ae60',
              borderRadius: '4px',
            }}
          >
            🛒 Cart
          </Link>
        </nav>
      </div>

      {/* Cart Summary */}
      <div
        style={{
          maxWidth: '1200px',
          margin: '1rem auto 0 auto',
          borderTop: '1px solid rgba(255,255,255,0.2)',
          paddingTop: '1rem',
        }}
      >
        <CartSummary />
      </div>
    </header>
  );
};

export default Header;
