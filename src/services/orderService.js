import axiosInstance from './api';

/**
 * Order API Service
 * Handles all order-related API calls
 */

const orderService = {
  /**
   * Create a new order
   * @param {Object} orderData - { items: [{ productId, quantity }] }
   * @returns {Promise} Response with orderId and total
   */
  createOrder: async (orderData) => {
    try {
      const response = await axiosInstance.post('/api/orders', orderData);
      return response.data;
    } catch (error) {
      throw {
        message: error.response?.data?.message || 'Failed to create order',
        status: error.response?.status,
        data: error.response?.data,
      };
    }
  },

  /**
   * Fetch user's order history
   * @returns {Promise} Response with orders array
   */
  getUserOrders: async () => {
    try {
      const response = await axiosInstance.get('/api/orders/me');
      return response.data;
    } catch (error) {
      throw {
        message: error.response?.data?.message || 'Failed to fetch orders',
        status: error.response?.status,
        data: error.response?.data,
      };
    }
  },

  /**
   * Get licenses for an order
   * @param {string} orderId - Order ID
   * @returns {Promise} Response with licenses array
   */
  getOrderLicenses: async (orderId) => {
    try {
      const response = await axiosInstance.get(`/api/licenses/${orderId}`);
      return response.data;
    } catch (error) {
      throw {
        message: error.response?.data?.message || 'Failed to fetch licenses',
        status: error.response?.status,
        data: error.response?.data,
      };
    }
  },
};

export default orderService;
