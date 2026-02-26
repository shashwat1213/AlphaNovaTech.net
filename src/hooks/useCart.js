import { useContext } from 'react';
import { CartContext } from '../context/CartContext';

/**
 * Custom hook to use Cart Context
 * Ensures context is being used within CartProvider
 */
export const useCart = () => {
  const context = useContext(CartContext);
  
  if (!context) {
    throw new Error('useCart must be used within CartProvider');
  }
  
  return context;
};
