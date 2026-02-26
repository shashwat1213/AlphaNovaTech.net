import axiosInstance from './api';

/**
 * Auth API Service
 * Handles all authentication-related API calls
 */

const authService = {
  /**
   * Register a new user
   * @param {Object} credentials - { email, password, name }
   * @returns {Promise} Response with user data and token
   */
  register: async (credentials) => {
    try {
      const response = await axiosInstance.post('/api/auth/register', credentials);
      if (response.data.success) {
        // Store token and user data
        localStorage.setItem('authToken', response.data.data.token);
        localStorage.setItem('user', JSON.stringify({
          id: response.data.data.id,
          email: response.data.data.email,
        }));
      }
      return response.data;
    } catch (error) {
      throw {
        message: error.response?.data?.message || 'Registration failed',
        status: error.response?.status,
        data: error.response?.data,
      };
    }
  },

  /**
   * Login user
   * @param {Object} credentials - { email, password }
   * @returns {Promise} Response with token and user data
   */
  login: async (credentials) => {
    try {
      const response = await axiosInstance.post('/api/auth/login', credentials);
      if (response.data.success) {
        // Store token and user data
        localStorage.setItem('authToken', response.data.data.token);
        localStorage.setItem('user', JSON.stringify({
          id: response.data.data.user.id,
          email: response.data.data.user.email,
          role: response.data.data.user.role,
        }));
      }
      return response.data;
    } catch (error) {
      throw {
        message: error.response?.data?.message || 'Login failed',
        status: error.response?.status,
        data: error.response?.data,
      };
    }
  },

  /**
   * Logout user
   */
  logout: () => {
    localStorage.removeItem('authToken');
    localStorage.removeItem('user');
  },

  /**
   * Get current user from local storage
   * @returns {Object|null} User object or null if not authenticated
   */
  getCurrentUser: () => {
    const user = localStorage.getItem('user');
    return user ? JSON.parse(user) : null;
  },

  /**
   * Check if user is authenticated
   * @returns {boolean}
   */
  isAuthenticated: () => {
    return !!localStorage.getItem('authToken');
  },
};

export default authService;
