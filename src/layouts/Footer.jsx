import React from 'react';

/**
 * Footer Component
 * Application footer
 */
const Footer = () => {
  return (
    <footer
      style={{
        backgroundColor: '#2c3e50',
        color: '#fff',
        padding: '2rem',
        marginTop: '3rem',
        borderTop: '1px solid #34495e',
      }}
    >
      <div
        style={{
          maxWidth: '1200px',
          margin: '0 auto',
        }}
      >
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))',
            gap: '2rem',
            marginBottom: '2rem',
          }}
        >
          <div>
            <h4>About AlphaNovaTech</h4>
            <p>
              A modern ecommerce platform built with clean architecture
              and production-grade standards.
            </p>
          </div>

          <div>
            <h4>Quick Links</h4>
            <ul style={{ listStyle: 'none', padding: 0 }}>
              <li><a href="/" style={{ color: '#ecf0f1', textDecoration: 'none' }}>Home</a></li>
              <li><a href="/products" style={{ color: '#ecf0f1', textDecoration: 'none' }}>Products</a></li>
              <li><a href="/orders" style={{ color: '#ecf0f1', textDecoration: 'none' }}>Orders</a></li>
            </ul>
          </div>

          <div>
            <h4>Support</h4>
            <ul style={{ listStyle: 'none', padding: 0 }}>
              <li><a href="#" style={{ color: '#ecf0f1', textDecoration: 'none' }}>Contact Us</a></li>
              <li><a href="#" style={{ color: '#ecf0f1', textDecoration: 'none' }}>FAQ</a></li>
              <li><a href="#" style={{ color: '#ecf0f1', textDecoration: 'none' }}>Terms & Conditions</a></li>
            </ul>
          </div>
        </div>

        <div
          style={{
            borderTop: '1px solid #34495e',
            paddingTop: '2rem',
            textAlign: 'center',
            color: '#95a5a6',
          }}
        >
          <p>&copy; 2026 AlphaNovaTech. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
