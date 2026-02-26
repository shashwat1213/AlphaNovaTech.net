import React from 'react';
import { useCart } from '../hooks/useCart';

/**
 * CartSummary Component
 * Displays cart item count and total
 */
const CartSummary = () => {
  const { cartItems, getTotal, getItemCount } = useCart();

  const itemCount = getItemCount();
  const total = getTotal();

  return (
    <div style={{ display: 'flex', gap: '1rem', alignItems: 'center' }}>
      <div
        style={{
          padding: '0.5rem 1rem',
          backgroundColor: '#ecf0f1',
          borderRadius: '4px',
          fontWeight: 'bold',
        }}
      >
        Items: {itemCount}
      </div>
      <div
        style={{
          padding: '0.5rem 1rem',
          backgroundColor: '#ecf0f1',
          borderRadius: '4px',
          fontWeight: 'bold',
        }}
      >
        Total: ${total.toFixed(2)}
      </div>
    </div>
  );
};

export default CartSummary;
