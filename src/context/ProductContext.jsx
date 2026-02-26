import React, { createContext, useState, useCallback } from 'react';
import productService from '../services/productService';

/**
 * Product Context
 * Manages product data globally
 */
export const ProductContext = createContext();

export const ProductProvider = ({ children }) => {
  const [products, setProducts] = useState([]);
  const [currentProduct, setCurrentProduct] = useState(null);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState(null);

  /**
   * Fetch all products
   */
  const fetchProducts = useCallback(async (params = {}) => {
    setIsLoading(true);
    setError(null);
    try {
      const response = await productService.getAllProducts(params);
      setProducts(response.data);
      return response;
    } catch (err) {
      setError(err.message);
      throw err;
    } finally {
      setIsLoading(false);
    }
  }, []);

  /**
   * Fetch single product by slug
   */
  const fetchProductBySlug = useCallback(async (slug) => {
    setIsLoading(true);
    setError(null);
    try {
      const response = await productService.getProductBySlug(slug);
      setCurrentProduct(response.data);
      return response;
    } catch (err) {
      setError(err.message);
      throw err;
    } finally {
      setIsLoading(false);
    }
  }, []);

  /**
   * Clear current product
   */
  const clearCurrentProduct = useCallback(() => {
    setCurrentProduct(null);
  }, []);

  /**
   * Clear error
   */
  const clearError = useCallback(() => {
    setError(null);
  }, []);

  const value = {
    products,
    currentProduct,
    isLoading,
    error,
    fetchProducts,
    fetchProductBySlug,
    clearCurrentProduct,
    clearError,
  };

  return (
    <ProductContext.Provider value={value}>
      {children}
    </ProductContext.Provider>
  );
};
