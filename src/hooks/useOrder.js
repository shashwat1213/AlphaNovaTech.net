import { useContext } from 'react';
import { OrderContext } from '../context/OrderContext';

/**
 * Custom hook to use Order Context
 * Ensures context is being used within OrderProvider
 */
export const useOrder = () => {
  const context = useContext(OrderContext);
  
  if (!context) {
    throw new Error('useOrder must be used within OrderProvider');
  }
  
  return context;
};
