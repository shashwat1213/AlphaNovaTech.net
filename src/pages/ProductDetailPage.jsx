import React, { useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { Helmet } from 'react-helmet-async';
import { useProduct } from '../hooks/useProduct';
import { useCart } from '../hooks/useCart';
import LoadingSpinner from '../components/LoadingSpinner';
import ErrorAlert from '../components/ErrorAlert';
import MainLayout from '../layouts/MainLayout';

/**
 * ProductDetail Page
 * Displays detailed information about a single product
 */
const ProductDetailPage = () => {
  const { slug } = useParams();
  const navigate = useNavigate();
  const { currentProduct, isLoading, error, fetchProductBySlug, clearError } = useProduct();
  const { addToCart } = useCart();
  const [quantity, setQuantity] = useState(1);
  const [addedToCart, setAddedToCart] = useState(false);

  // Fetch product details on mount or when slug changes
  useEffect(() => {
    if (slug) {
      fetchProductBySlug(slug).catch(() => {
        navigate('/products');
      });
    }
  }, [slug]);

  const handleAddToCart = () => {
    if (currentProduct) {
      addToCart(currentProduct, quantity);
      setAddedToCart(true);
      setTimeout(() => setAddedToCart(false), 2000);
    }
  };

  return (
    <MainLayout>
      <Helmet>
        <title>
          {currentProduct?.name || 'Product'} - AlphaNovaTech
        </title>
        <meta
          name="description"
          content={currentProduct?.seoDescription || currentProduct?.description}
        />
        <meta property="og:title" content={currentProduct?.seoTitle || currentProduct?.name} />
        <meta property="og:description" content={currentProduct?.seoDescription} />
      </Helmet>

      {error && <ErrorAlert message={error} onClose={clearError} />}

      {isLoading ? (
        <LoadingSpinner />
      ) : !currentProduct ? (
        <div style={{ textAlign: 'center', padding: '3rem' }}>
          <h2>Product not found</h2>
          <button
            onClick={() => navigate('/products')}
            style={{
              marginTop: '1rem',
              padding: '0.5rem 1rem',
              backgroundColor: '#3498db',
              color: '#fff',
              border: 'none',
              borderRadius: '4px',
              cursor: 'pointer',
              fontWeight: 'bold',
            }}
          >
            Back to Products
          </button>
        </div>
      ) : (
        <div>
          <button
            onClick={() => navigate('/products')}
            style={{
              padding: '0.5rem 1rem',
              marginBottom: '1rem',
              backgroundColor: '#95a5a6',
              color: '#fff',
              border: 'none',
              borderRadius: '4px',
              cursor: 'pointer',
            }}
          >
            ← Back to Products
          </button>

          <div
            style={{
              display: 'grid',
              gridTemplateColumns: '1fr 1fr',
              gap: '3rem',
              marginTop: '2rem',
            }}
          >
            {/* Product Image */}
            <div
              style={{
                backgroundColor: '#f5f5f5',
                borderRadius: '8px',
                overflow: 'hidden',
                minHeight: '400px',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
              }}
            >
              {currentProduct.image ? (
                <img
                  src={currentProduct.image}
                  alt={currentProduct.name}
                  style={{
                    maxWidth: '100%',
                    maxHeight: '100%',
                    objectFit: 'contain',
                  }}
                />
              ) : (
                <p style={{ color: '#999' }}>No image available</p>
              )}
            </div>

            {/* Product Info */}
            <div>
              <h1 style={{ marginTop: 0 }}>{currentProduct.name}</h1>

              <div
                style={{
                  fontSize: '1.8rem',
                  color: '#3498db',
                  fontWeight: 'bold',
                  margin: '1rem 0',
                }}
              >
                ${currentProduct.price.toFixed(2)}
              </div>

              <div style={{ marginBottom: '2rem', lineHeight: '1.6' }}>
                <h3>Description</h3>
                <p>{currentProduct.description}</p>
              </div>

              {/* Add to Cart Section */}
              <div
                style={{
                  border: '1px solid #ddd',
                  borderRadius: '8px',
                  padding: '1.5rem',
                  backgroundColor: '#f9f9f9',
                }}
              >
                <div style={{ marginBottom: '1rem' }}>
                  <label
                    htmlFor="quantity"
                    style={{ display: 'block', marginBottom: '0.5rem', fontWeight: 'bold' }}
                  >
                    Quantity:
                  </label>
                  <input
                    id="quantity"
                    type="number"
                    min="1"
                    value={quantity}
                    onChange={(e) => setQuantity(Math.max(1, parseInt(e.target.value) || 1))}
                    style={{
                      width: '100%',
                      padding: '0.5rem',
                      border: '1px solid #ddd',
                      borderRadius: '4px',
                      maxWidth: '150px',
                    }}
                  />
                </div>

                <button
                  onClick={handleAddToCart}
                  style={{
                    width: '100%',
                    padding: '1rem',
                    backgroundColor: '#27ae60',
                    color: '#fff',
                    border: 'none',
                    borderRadius: '4px',
                    cursor: 'pointer',
                    fontWeight: 'bold',
                    fontSize: '1rem',
                  }}
                >
                  Add to Cart
                </button>

                {addedToCart && (
                  <p
                    style={{
                      marginTop: '1rem',
                      padding: '0.5rem',
                      backgroundColor: '#d4edda',
                      color: '#155724',
                      borderRadius: '4px',
                      textAlign: 'center',
                    }}
                  >
                    ✓ Added to cart successfully!
                  </p>
                )}
              </div>

              {/* SEO Info */}
              <div style={{ marginTop: '2rem', padding: '1rem', backgroundColor: '#ecf0f1', borderRadius: '4px' }}>
                <h4>Product Details</h4>
                {currentProduct.seoTitle && (
                  <p>
                    <strong>SEO Title:</strong> {currentProduct.seoTitle}
                  </p>
                )}
                {currentProduct.seoDescription && (
                  <p>
                    <strong>SEO Description:</strong> {currentProduct.seoDescription}
                  </p>
                )}
              </div>
            </div>
          </div>
        </div>
      )}
    </MainLayout>
  );
};

export default ProductDetailPage;
