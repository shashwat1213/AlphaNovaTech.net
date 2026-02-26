import React, { useEffect } from 'react';
import { Link } from 'react-router-dom';
import { Helmet } from 'react-helmet-async';
import { useProduct } from '../hooks/useProduct';
import ProductCard from '../components/ProductCard';
import LoadingSpinner from '../components/LoadingSpinner';
import MainLayout from '../layouts/MainLayout';

/**
 * Home Page
 * Landing page with featured products
 */
const HomePage = () => {
  const { products, isLoading, fetchProducts } = useProduct();

  // Fetch products on mount
  useEffect(() => {
    fetchProducts();
  }, []);

  // Get featured products (first 6)
  const featuredProducts = products.slice(0, 6);

  return (
    <MainLayout>
      <Helmet>
        <title>AlphaNovaTech - Modern Ecommerce Platform</title>
        <meta
          name="description"
          content="Discover amazing products on AlphaNovaTech, a production-grade ecommerce platform"
        />
        <meta property="og:title" content="AlphaNovaTech - Modern Ecommerce Platform" />
        <meta
          property="og:description"
          content="Discover amazing products on AlphaNovaTech"
        />
      </Helmet>

      {/* Hero Section */}
      <section
        style={{
          backgroundColor: '#3498db',
          color: '#fff',
          padding: '4rem 2rem',
          borderRadius: '8px',
          textAlign: 'center',
          marginBottom: '3rem',
        }}
      >
        <h1 style={{ marginTop: 0, fontSize: '2.5rem' }}>Welcome to AlphaNovaTech</h1>
        <p style={{ fontSize: '1.2rem', marginBottom: '2rem' }}>
          A production-grade ecommerce platform built with clean architecture
        </p>
        <Link
          to="/products"
          style={{
            display: 'inline-block',
            padding: '0.75rem 2rem',
            backgroundColor: '#fff',
            color: '#3498db',
            textDecoration: 'none',
            borderRadius: '4px',
            fontWeight: 'bold',
            fontSize: '1.1rem',
          }}
        >
          Shop Now
        </Link>
      </section>

      {/* Features Section */}
      <section style={{ marginBottom: '3rem' }}>
        <h2 style={{ textAlign: 'center', marginBottom: '2rem' }}>Why Choose Us?</h2>
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))',
            gap: '2rem',
          }}
        >
          {[
            {
              title: '🏗️ Clean Architecture',
              description: 'Built with modern React patterns and best practices',
            },
            {
              title: '🔐 Secure Authentication',
              description: 'JWT-based auth with secure token storage',
            },
            {
              title: '📱 Responsive Design',
              description: 'Perfect experience on any device',
            },
            {
              title: '⚡ High Performance',
              description: 'Optimized for speed and user experience',
            },
            {
              title: '🔄 State Management',
              description: 'Centralized state with Context API',
            },
            {
              title: '🎨 Scalable UI',
              description: 'Modular components for easy maintenance',
            },
          ].map((feature, index) => (
            <div
              key={index}
              style={{
                padding: '1.5rem',
                border: '1px solid #ddd',
                borderRadius: '8px',
                backgroundColor: '#f9f9f9',
                textAlign: 'center',
              }}
            >
              <h3 style={{ marginTop: 0 }}>{feature.title}</h3>
              <p style={{ color: '#666' }}>{feature.description}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Featured Products */}
      <section>
        <h2 style={{ marginBottom: '2rem' }}>Featured Products</h2>

        {isLoading ? (
          <LoadingSpinner />
        ) : featuredProducts.length === 0 ? (
          <div style={{ textAlign: 'center', padding: '2rem' }}>
            <p>No products available at the moment.</p>
          </div>
        ) : (
          <div
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fill, minmax(280px, 1fr))',
              gap: '2rem',
              marginBottom: '2rem',
            }}
          >
            {featuredProducts.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        )}

        <div style={{ textAlign: 'center' }}>
          <Link
            to="/products"
            style={{
              display: 'inline-block',
              padding: '0.75rem 2rem',
              backgroundColor: '#3498db',
              color: '#fff',
              textDecoration: 'none',
              borderRadius: '4px',
              fontWeight: 'bold',
            }}
          >
            View All Products
          </Link>
        </div>
      </section>

      {/* CTA Section */}
      <section
        style={{
          backgroundColor: '#ecf0f1',
          padding: '3rem 2rem',
          borderRadius: '8px',
          marginTop: '3rem',
          textAlign: 'center',
        }}
      >
        <h2>Ready to Get Started?</h2>
        <p style={{ fontSize: '1.1rem', color: '#555' }}>
          Create an account and start shopping today
        </p>
        <Link
          to="/register"
          style={{
            display: 'inline-block',
            padding: '0.75rem 2rem',
            backgroundColor: '#27ae60',
            color: '#fff',
            textDecoration: 'none',
            borderRadius: '4px',
            fontWeight: 'bold',
            fontSize: '1.1rem',
          }}
        >
          Sign Up Free
        </Link>
      </section>
    </MainLayout>
  );
};

export default HomePage;
