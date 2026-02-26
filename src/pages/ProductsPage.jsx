import React, { useEffect } from 'react';
import { Helmet } from 'react-helmet-async';
import { useProduct } from '../hooks/useProduct';
import ProductCard from '../components/ProductCard';
import LoadingSpinner from '../components/LoadingSpinner';
import ErrorAlert from '../components/ErrorAlert';
import MainLayout from '../layouts/MainLayout';

/**
 * Products Page
 * Lists all products from the API
 */
const ProductsPage = () => {
  const { products, isLoading, error, fetchProducts, clearError } = useProduct();

  // Fetch products on mount
  useEffect(() => {
    fetchProducts();
  }, []);

  return (
    <MainLayout>
      <Helmet>
        <title>Products - AlphaNovaTech</title>
        <meta
          name="description"
          content="Browse our complete catalog of products"
        />
      </Helmet>

      <div style={{ marginBottom: '2rem' }}>
        <h1>Our Products</h1>
        <p style={{ color: '#666' }}>
          Browse and purchase from our extensive product catalog
        </p>
      </div>

      {error && <ErrorAlert message={error} onClose={clearError} />}

      {isLoading ? (
        <LoadingSpinner />
      ) : products.length === 0 ? (
        <div style={{ textAlign: 'center', padding: '3rem' }}>
          <p>No products available at the moment.</p>
        </div>
      ) : (
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fill, minmax(280px, 1fr))',
            gap: '2rem',
          }}
        >
          {products.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      )}
    </MainLayout>
  );
};

export default ProductsPage;
