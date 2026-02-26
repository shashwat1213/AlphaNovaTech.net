import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { useCart } from '../hooks/useCart';

/**
 * ProductCard Component
 * Displays a product in card format
 */
const ProductCard = ({ product }) => {
  const { addToCart } = useCart();
  const [quantity, setQuantity] = useState(1);

  const handleAddToCart = () => {
    addToCart(product, quantity);
    setQuantity(1); // Reset quantity after adding
  };

  return (
    <div
      style={{
        border: '1px solid #ddd',
        borderRadius: '8px',
        overflow: 'hidden',
        boxShadow: '0 2px 4px rgba(0,0,0,0.1)',
        transition: 'transform 0.2s, box-shadow 0.2s',
      }}
      onMouseEnter={(e) => {
        e.currentTarget.style.transform = 'translateY(-4px)';
        e.currentTarget.style.boxShadow = '0 4px 8px rgba(0,0,0,0.15)';
      }}
      onMouseLeave={(e) => {
        e.currentTarget.style.transform = 'translateY(0)';
        e.currentTarget.style.boxShadow = '0 2px 4px rgba(0,0,0,0.1)';
      }}
    >
      {/* Product Image */}
      {product.image && (
        <div
          style={{
            width: '100%',
            height: '200px',
            backgroundColor: '#f5f5f5',
            overflow: 'hidden',
          }}
        >
          <img
            src={product.image}
            alt={product.name}
            style={{
              width: '100%',
              height: '100%',
              objectFit: 'cover',
            }}
          />
        </div>
      )}

      {/* Product Info */}
      <div style={{ padding: '1rem' }}>
        <Link
          to={`/product/${product.slug}`}
          style={{
            textDecoration: 'none',
            color: '#333',
          }}
        >
          <h3 style={{ margin: '0 0 0.5rem 0', fontSize: '1.1rem' }}>
            {product.name}
          </h3>
        </Link>

        {product.category && (
          <p style={{ margin: '0.5rem 0', color: '#666', fontSize: '0.9rem' }}>
            {product.category}
          </p>
        )}

        <p style={{ margin: '1rem 0', fontSize: '1.5rem', color: '#3498db', fontWeight: 'bold' }}>
          ${product.price.toFixed(2)}
        </p>

        {/* Add to Cart Section */}
        <div style={{ display: 'flex', gap: '0.5rem', marginTop: '1rem' }}>
          <select
            value={quantity}
            onChange={(e) => setQuantity(parseInt(e.target.value))}
            style={{
              padding: '0.5rem',
              border: '1px solid #ddd',
              borderRadius: '4px',
              backgroundColor: '#fff',
            }}
          >
            {[1, 2, 3, 4, 5, 10].map((q) => (
              <option key={q} value={q}>
                {q}
              </option>
            ))}
          </select>
          <button
            onClick={handleAddToCart}
            style={{
              flex: 1,
              padding: '0.5rem',
              backgroundColor: '#3498db',
              color: '#fff',
              border: 'none',
              borderRadius: '4px',
              cursor: 'pointer',
              fontWeight: 'bold',
            }}
          >
            Add to Cart
          </button>
        </div>

        {/* View Details Link */}
        <Link
          to={`/product/${product.slug}`}
          style={{
            display: 'block',
            marginTop: '0.5rem',
            textAlign: 'center',
            color: '#3498db',
            textDecoration: 'none',
            fontSize: '0.9rem',
          }}
        >
          View Details →
        </Link>
      </div>
    </div>
  );
};

export default ProductCard;
