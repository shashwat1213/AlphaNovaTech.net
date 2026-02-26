import React, { useState } from 'react';
import { Helmet } from 'react-helmet-async';
import { useNavigate } from 'react-router-dom';
import AdminLayout from '../../layouts/AdminLayout';
import productService from '../../services/productService';

/**
 * AddProduct Component
 * Admin page to create new product
 */
const AddProduct = () => {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    name: '',
    slug: '',
    price: '',
    categoryId: '',
    description: '',
  });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [success, setSuccess] = useState(false);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: name === 'price' ? parseFloat(value) || '' : value,
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError(null);

    try {
      // Validate required fields
      if (
        !formData.name ||
        !formData.slug ||
        !formData.price ||
        !formData.description
      ) {
        setError('All fields are required');
        setLoading(false);
        return;
      }

      await productService.createProduct(formData);
      setSuccess(true);
      setTimeout(() => {
        navigate('/admin/products');
      }, 1500);
    } catch (err) {
      setError(err.message || 'Failed to create product');
    } finally {
      setLoading(false);
    }
  };

  const formStyle = {
    backgroundColor: '#fff',
    padding: '2rem',
    borderRadius: '8px',
    boxShadow: '0 2px 4px rgba(0,0,0,0.1)',
    maxWidth: '600px',
  };

  const formGroupStyle = {
    marginBottom: '1rem',
  };

  const labelStyle = {
    display: 'block',
    marginBottom: '0.5rem',
    fontWeight: 'bold',
    color: '#2c3e50',
  };

  const inputStyle = {
    width: '100%',
    padding: '0.75rem',
    border: '1px solid #bdc3c7',
    borderRadius: '4px',
    fontSize: '1rem',
    fontFamily: 'inherit',
    boxSizing: 'border-box',
  };

  const buttonStyle = {
    padding: '0.75rem 2rem',
    marginRight: '1rem',
    border: 'none',
    borderRadius: '4px',
    cursor: 'pointer',
    fontSize: '1rem',
    transition: 'all 0.3s ease',
  };

  return (
    <>
      <Helmet>
        <title>Add Product | Admin | AlphaNovaTech</title>
        <meta name="description" content="Add new product to catalog" />
      </Helmet>

      <AdminLayout>
        <div>
          <h1 style={{ margin: '0 0 2rem 0', color: '#2c3e50' }}>
            Add New Product
          </h1>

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
              {error}
            </div>
          )}

          {success && (
            <div
              style={{
                marginBottom: '1rem',
                padding: '1rem',
                backgroundColor: '#d4edda',
                color: '#155724',
                borderRadius: '4px',
              }}
            >
              Product created successfully! Redirecting...
            </div>
          )}

          <form onSubmit={handleSubmit} style={formStyle}>
            <div style={formGroupStyle}>
              <label htmlFor="name" style={labelStyle}>
                Product Name *
              </label>
              <input
                type="text"
                id="name"
                name="name"
                value={formData.name}
                onChange={handleChange}
                placeholder="Enter product name"
                style={inputStyle}
                disabled={loading}
              />
            </div>

            <div style={formGroupStyle}>
              <label htmlFor="slug" style={labelStyle}>
                Product Slug *
              </label>
              <input
                type="text"
                id="slug"
                name="slug"
                value={formData.slug}
                onChange={handleChange}
                placeholder="Enter product slug (URL-friendly)"
                style={inputStyle}
                disabled={loading}
              />
            </div>

            <div style={formGroupStyle}>
              <label htmlFor="price" style={labelStyle}>
                Price *
              </label>
              <input
                type="number"
                id="price"
                name="price"
                value={formData.price}
                onChange={handleChange}
                placeholder="Enter price"
                step="0.01"
                min="0"
                style={inputStyle}
                disabled={loading}
              />
            </div>

            <div style={formGroupStyle}>
              <label htmlFor="categoryId" style={labelStyle}>
                Category ID
              </label>
              <input
                type="text"
                id="categoryId"
                name="categoryId"
                value={formData.categoryId}
                onChange={handleChange}
                placeholder="Enter category ID (UUID)"
                style={inputStyle}
                disabled={loading}
              />
            </div>

            <div style={formGroupStyle}>
              <label htmlFor="description" style={labelStyle}>
                Description *
              </label>
              <textarea
                id="description"
                name="description"
                value={formData.description}
                onChange={handleChange}
                placeholder="Enter product description"
                rows="5"
                style={{ ...inputStyle, fontFamily: 'inherit' }}
                disabled={loading}
              />
            </div>

            <div>
              <button
                type="submit"
                disabled={loading}
                style={{
                  ...buttonStyle,
                  backgroundColor: '#27ae60',
                  color: '#fff',
                  opacity: loading ? 0.7 : 1,
                  cursor: loading ? 'not-allowed' : 'pointer',
                }}
                onMouseEnter={(e) => {
                  if (!loading) e.target.style.backgroundColor = '#229954';
                }}
                onMouseLeave={(e) => {
                  if (!loading) e.target.style.backgroundColor = '#27ae60';
                }}
              >
                {loading ? 'Creating...' : 'Create Product'}
              </button>
              <button
                type="button"
                onClick={() => navigate('/admin/products')}
                disabled={loading}
                style={{
                  ...buttonStyle,
                  backgroundColor: '#95a5a6',
                  color: '#fff',
                  opacity: loading ? 0.7 : 1,
                  cursor: loading ? 'not-allowed' : 'pointer',
                }}
                onMouseEnter={(e) => {
                  if (!loading) e.target.style.backgroundColor = '#7f8c8d';
                }}
                onMouseLeave={(e) => {
                  if (!loading) e.target.style.backgroundColor = '#95a5a6';
                }}
              >
                Cancel
              </button>
            </div>
          </form>
        </div>
      </AdminLayout>
    </>
  );
};

export default AddProduct;
