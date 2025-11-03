import React, { useState, useEffect } from 'react';

const CartPopup = ({ message, isVisible, onClose }) => {
  useEffect(() => {
    if (isVisible) {
      const timer = setTimeout(() => {
        onClose();
      }, 3000); // Auto close after 3 seconds

      return () => clearTimeout(timer);
    }
  }, [isVisible, onClose]);

  if (!isVisible) return null;

  return (
    <div className="cart-popup">
      <div className="cart-popup-content">
        <div className="cart-popup-icon">✓</div>
        <div className="cart-popup-message">{message}</div>
        <button className="cart-popup-close" onClick={onClose}>×</button>
      </div>
    </div>
  );
};

export default CartPopup;
