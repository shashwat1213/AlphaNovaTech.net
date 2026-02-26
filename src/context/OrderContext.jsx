import React, { createContext, useState, useCallback } from 'react';
import orderService from '../services/orderService';

/**
 * Order Context
 * Manages order state and operations
 */
export const OrderContext = createContext();

export const OrderProvider = ({ children }) => {
  const [orders, setOrders] = useState([]);
  const [currentOrder, setCurrentOrder] = useState(null);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState(null);

  /**
   * Create new order
   * @param {Array} items - Array of { productId, quantity }
   */
  const createOrder = useCallback(async (items) => {
    setIsLoading(true);
    setError(null);
    try {
      const response = await orderService.createOrder({ items });
      setCurrentOrder(response.data);
      return response;
    } catch (err) {
      setError(err.message);
      throw err;
    } finally {
      setIsLoading(false);
    }
  }, []);

  /**
   * Fetch user's orders
   */
  const fetchUserOrders = useCallback(async () => {
    setIsLoading(true);
    setError(null);
    try {
      const response = await orderService.getUserOrders();
      setOrders(response.data);
      return response;
    } catch (err) {
      setError(err.message);
      throw err;
    } finally {
      setIsLoading(false);
    }
  }, []);

  /**
   * Get licenses for an order
   * @param {string} orderId - Order ID
   */
  const fetchOrderLicenses = useCallback(async (orderId) => {
    setIsLoading(true);
    setError(null);
    try {
      const response = await orderService.getOrderLicenses(orderId);
      return response.data;
    } catch (err) {
      setError(err.message);
      throw err;
    } finally {
      setIsLoading(false);
    }
  }, []);

  /**
   * Clear current order
   */
  const clearCurrentOrder = useCallback(() => {
    setCurrentOrder(null);
  }, []);

  /**
   * Clear error
   */
  const clearError = useCallback(() => {
    setError(null);
  }, []);

  const value = {
    orders,
    currentOrder,
    isLoading,
    error,
    createOrder,
    fetchUserOrders,
    fetchOrderLicenses,
    clearCurrentOrder,
    clearError,
  };

  return (
    <OrderContext.Provider value={value}>
      {children}
    </OrderContext.Provider>
  );
};
