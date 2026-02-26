import React from 'react';
import Header from './Header';
import Footer from './Footer';

/**
 * MainLayout Component
 * Main application layout wrapper with header and footer
 */
const MainLayout = ({ children }) => {
  return (
    <div style={{ display: 'flex', flexDirection: 'column', minHeight: '100vh' }}>
      <Header />
      <main
        style={{
          flex: 1,
          maxWidth: '1200px',
          width: '100%',
          margin: '0 auto',
          padding: '2rem',
        }}
      >
        {children}
      </main>
      <Footer />
    </div>
  );
};

export default MainLayout;
