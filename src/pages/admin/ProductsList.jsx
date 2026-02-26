import React, { useEffect, useState } from 'react';
import { Helmet } from 'react-helmet-async';
import { Link } from 'react-router-dom';
import AdminLayout from '../../layouts/AdminLayout';
import productService from '../../services/productService';

/**
 * ProductsList Component
 * Admin page to view and manage all products
 */
const ProductsList = () => {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [deleteError, setDeleteError] = useState(null);

  useEffect(() => {
    const fetchProducts = async () => {
      try {
        setLoading(true);
        const response = await productService.getAllProducts();
        setProducts(response.data || []);
        setError(null);
      } catch (err) {
        setError(err.message);
        setProducts([]);
      } finally {
        setLoading(false);
      }
    };

    fetchProducts();
  }, []);

  const handleDelete = async (productId) => {
    if (!window.confirm('Are you sure you want to delete this product?')) {
      return;
    }

    try {
      await productService.deleteProduct(productId);
      setProducts(products.filter((p) => p.id !== productId));
      setDeleteError(null);
    } catch (err) {
      setDeleteError(err.message);
    }
  };

  const tableStyle = {
    width: '100%',
    borderCollapse: 'collapse',
    backgroundColor: '#fff',
    boxShadow: '0 2px 4px rgba(0,0,0,0.1)',
    borderRadius: '8px',
    overflow: 'hidden',
  };

  const thStyle = {
    padding: '1rem',
    textAlign: 'left',
    backgroundColor: '#34495e',
    color: '#fff',
    fontWeight: 'bold',
    borderBottom: '2px solid #2c3e50',
  };

  const tdStyle = {
    padding: '1rem',
    borderBottom: '1px solid #ecf0f1',
  };

  const actionButtonStyle = {
    padding: '0.5rem 1rem',
    marginRight: '0.5rem',
    border: 'none',
    borderRadius: '4px',
    cursor: 'pointer',
    fontSize: '0.85rem',
    transition: 'all 0.3s ease',
  };

  return (
    <>
      <Helmet>
        <title>Manage Products | Admin | AlphaNovaTech</title>
        <meta name="description" content="Manage products in admin panel" />
      </Helmet>

      <AdminLayout>
        <div>
          <div
            style={{
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'center',
              marginBottom: '2rem',
            }}
          >
            <h1 style={{ margin: '0', color: '#2c3e50' }}>Products</h1>
            <Link
              to="/admin/products/new"
              style={{
                padding: '0.75rem 1.5rem',
                backgroundColor: '#27ae60',
                color: '#fff',
                textDecoration: 'none',
                borderRadius: '4px',
                transition: 'background-color 0.3s ease',
              }}
              onMouseEnter={(e) => (e.target.style.backgroundColor = '#229954')}
              onMouseLeave={(e) => (e.target.style.backgroundColor = '#27ae60')}
            >
              + Add Product
            </Link>
          </div>

          {error && (
            <div
              style={{
                marginBottom: '1rem',
                padding: '1rem',
                backgroundColor: '#f8d7da',
                color: '#721c24',
                borderRadius: '4px',
              }}
            >
              Error: {error}
            </div>
          )}

          {deleteError && (
            <div
              style={{
                marginBottom: '1rem',
                padding: '1rem',
                backgroundColor: '#f8d7da',
                color: '#721c24',
                borderRadius: '4px',
              }}
            >
              Error: {deleteError}
            </div>
          )}

          {loading ? (
            <div style={{ textAlign: 'center', padding: '2rem' }}>Loading...</div>
          ) : products.length === 0 ? (
            <div
              style={{
                backgroundColor: '#fff',
                padding: '2rem',
                textAlign: 'center',
                color: '#7f8c8d',
                borderRadius: '8px',
              }}
            >
              No products found.{' '}
              <Link
                to="/admin/products/new"
                style={{ color: '#3498db', textDecoration: 'none' }}
              >
                Create one
              </Link>
            </div>
          ) : (
            <div style={{ overflowX: 'auto' }}>
              <table style={tableStyle}>
                <thead>
                  <tr>
                    <th style={thStyle}>Name</th>
                    <th style={thStyle}>Slug</th>
                    <th style={thStyle}>Price</th>
                    <th style={thStyle}>Category</th>
                    <th style={thStyle}>Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {products.map((product) => (
                    <tr key={product.id}>
                      <td style={tdStyle}>{product.name}</td>
                      <td style={tdStyle}>{product.slug}</td>
                      <td style={tdStyle}>${product.price}</td>
                      <td style={tdStyle}>{product.category}</td>
                      <td style={tdStyle}>
                        <Link
                          to={`/admin/products/edit/${product.id}`}
                          style={{
                            ...actionButtonStyle,
                            backgroundColor: '#3498db',
                            color: '#fff',
                          }}
                          onMouseEnter={(e) =>
                            (e.target.style.backgroundColor = '#2980b9')
                          }
                          onMouseLeave={(e) =>
                            (e.target.style.backgroundColor = '#3498db')
                          }
                        >
                          Edit
                        </Link>
                        <button
                          onClick={() => handleDelete(product.id)}
                          style={{
                            ...actionButtonStyle,
                            backgroundColor: '#e74c3c',
                            color: '#fff',
                          }}
                          onMouseEnter={(e) =>
                            (e.target.style.backgroundColor = '#c0392b')
                          }
                          onMouseLeave={(e) =>
                            (e.target.style.backgroundColor = '#e74c3c')
                          }
                        >
                          Delete
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>
      </AdminLayout>
    </>
  );
};

export default ProductsList;
