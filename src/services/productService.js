import axiosInstance from './api';

/**
 * Product API Service
 * Handles all product-related API calls
 */

const productService = {
  /**
   * Fetch all products with pagination/filtering
   * @param {Object} params - Query parameters (optional)
   * @returns {Promise} Response with products array
   */
  getAllProducts: async (params = {}) => {
    try {
      const response = await axiosInstance.get('/api/products', { params });
      return response.data;
    } catch (error) {
      throw {
        message: error.response?.data?.message || 'Failed to fetch products',
        status: error.response?.status,
        data: error.response?.data,
      };
    }
  },

  /**
   * Fetch product details by slug
   * @param {string} slug - Product slug
   * @returns {Promise} Response with product data
   */
  getProductBySlug: async (slug) => {
    try {
      const response = await axiosInstance.get(`/api/products/${slug}`);
      return response.data;
    } catch (error) {
      throw {
        message: error.response?.data?.message || 'Product not found',
        status: error.response?.status,
        data: error.response?.data,
      };
    }
  },

  /**
   * Create new product (Admin only)
   * @param {Object} productData - { name, slug, price, categoryId, description }
   * @returns {Promise} Response with created product
   */
  createProduct: async (productData) => {
    try {
      const response = await axiosInstance.post('/api/products', productData);
      return response.data;
    } catch (error) {
      throw {
        message: error.response?.data?.message || 'Failed to create product',
        status: error.response?.status,
        data: error.response?.data,
      };
    }
  },

  /**
   * Update product by ID (Admin only)
   * @param {string} productId - Product ID
   * @param {Object} productData - { name, slug, price, categoryId, description }
   * @returns {Promise} Response with updated product
   */
  updateProduct: async (productId, productData) => {
    try {
      const response = await axiosInstance.put(`/api/products/${productId}`, productData);
      return response.data;
    } catch (error) {
      throw {
        message: error.response?.data?.message || 'Failed to update product',
        status: error.response?.status,
        data: error.response?.data,
      };
    }
  },

  /**
   * Delete product by ID (Admin only)
   * @param {string} productId - Product ID
   * @returns {Promise} Response
   */
  deleteProduct: async (productId) => {
    try {
      const response = await axiosInstance.delete(`/api/products/${productId}`);
      return response.data;
    } catch (error) {
      throw {
        message: error.response?.data?.message || 'Failed to delete product',
        status: error.response?.status,
        data: error.response?.data,
      };
    }
  },
};

export default productService;
