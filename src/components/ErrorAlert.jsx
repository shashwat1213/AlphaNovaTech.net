import React from 'react';

/**
 * ErrorAlert Component
 * Displays error messages with close functionality
 */
const ErrorAlert = ({ message, onClose }) => {
  if (!message) return null;

  return (
    <div
      style={{
        padding: '1rem',
        marginBottom: '1rem',
        backgroundColor: '#fee',
        border: '1px solid #fcc',
        borderRadius: '4px',
        color: '#c33',
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'center',
      }}
    >
      <span>{message}</span>
      {onClose && (
        <button
          onClick={onClose}
          style={{
            background: 'none',
            border: 'none',
            cursor: 'pointer',
            fontSize: '1.2rem',
            color: '#c33',
          }}
        >
          ×
        </button>
      )}
    </div>
  );
};

export default ErrorAlert;
