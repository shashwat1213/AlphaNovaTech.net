import { useContext } from 'react';
import { ProductContext } from '../context/ProductContext';

/**
 * Custom hook to use Product Context
 * Ensures context is being used within ProductProvider
 */
export const useProduct = () => {
  const context = useContext(ProductContext);
  
  if (!context) {
    throw new Error('useProduct must be used within ProductProvider');
  }
  
  return context;
};
