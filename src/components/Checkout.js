import React, { useContext, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { CartContext } from '../context/CartContext';
import apiService from '../services/api';
import './Checkout.css';

function Checkout() {
  const { cartItems, updateQuantity, removeFromCart, user } = useContext(CartContext);
  const navigate = useNavigate();
  
  const [paymentMethod, setPaymentMethod] = useState('cod');
  const [shippingAddress, setShippingAddress] = useState({
    street: '',
    city: '',
    state: '',
    pincode: '',
    country: 'India'
  });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');

  const total = cartItems.reduce((sum, item) => sum + item.price * item.quantity, 0);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setSuccess('');
    setLoading(true);

    try {
      // Create order
      const order = {
        userId: user?.email || 'guest',
        items: cartItems,
        total,
        paymentMethod,
        shippingAddress,
        status: 'pending',
        date: new Date().toISOString()
      };

      // Send to server
      const result = await apiService.createOrder(order);
      
      if (result.success) {
        setSuccess('Order placed successfully!');
        
        // Clear cart
        cartItems.forEach(item => removeFromCart(item.id));
        
        setTimeout(() => {
          navigate('/orders');
        }, 2000);
      } else {
        setError(result.error || 'Failed to place order. Please try again.');
      }
    } catch (error) {
      setError('Failed to place order. Please try again.');
      console.error('Error:', error);
    } finally {
      setLoading(false);
    }
  };

  if (cartItems.length === 0) {
    return (
      <div className="checkout-container">
        <div className="checkout-card">
          <h2>Your cart is empty</h2>
          <button onClick={() => navigate(-1)} className="btn-primary">Continue Shopping</button>
        </div>
      </div>
    );
  }

  return (
    <>
      <div className="category-header">
        <button onClick={() => navigate(-1)} className="back-btn">
          <span className="back-icon">←</span>
        </button>
        <div className="category-title-section">
          <h1>Checkout</h1>
          <p>Complete your purchase</p>
        </div>
      </div>

      <div className="checkout-container">
        <div className="checkout-grid">
          {/* Order Summary */}
          <div className="checkout-section order-summary">
            <h2>Order Summary</h2>
            <div className="order-items">
              {cartItems.map((item) => (
                <div key={item.id} className="order-item">
                  <img src={item.image} alt={item.title} />
                  <div className="order-item-info">
                    <h4>{item.title}</h4>
                    <p>₹{item.price} × {item.quantity}</p>
                  </div>
                  <div className="order-item-total">
                    ₹{(item.price * item.quantity).toFixed(2)}
                  </div>
                </div>
              ))}
            </div>
            <div className="order-total">
              <div className="total-line">
                <span>Subtotal:</span>
                <span>₹{total.toFixed(2)}</span>
              </div>
              <div className="total-line">
                <span>Shipping:</span>
                <span>₹50.00</span>
              </div>
              <div className="total-line final-total">
                <span>Total:</span>
                <span>₹{(total + 50).toFixed(2)}</span>
              </div>
            </div>
          </div>

          {/* Checkout Form */}
          <div className="checkout-section checkout-form">
            <h2>Shipping & Payment</h2>
            
            <form onSubmit={handleSubmit}>
              <div className="form-section">
                <h3>Shipping Address</h3>
                <div className="form-group">
                  <label>Street Address</label>
                  <input
                    type="text"
                    value={shippingAddress.street}
                    onChange={(e) => setShippingAddress({...shippingAddress, street: e.target.value})}
                    required
                    placeholder="123 Main Street"
                  />
                </div>
                <div className="form-row">
                  <div className="form-group">
                    <label>City</label>
                    <input
                      type="text"
                      value={shippingAddress.city}
                      onChange={(e) => setShippingAddress({...shippingAddress, city: e.target.value})}
                      required
                      placeholder="City"
                    />
                  </div>
                  <div className="form-group">
                    <label>State</label>
                    <input
                      type="text"
                      value={shippingAddress.state}
                      onChange={(e) => setShippingAddress({...shippingAddress, state: e.target.value})}
                      required
                      placeholder="State"
                    />
                  </div>
                </div>
                <div className="form-row">
                  <div className="form-group">
                    <label>Pincode</label>
                    <input
                      type="text"
                      value={shippingAddress.pincode}
                      onChange={(e) => setShippingAddress({...shippingAddress, pincode: e.target.value})}
                      required
                      placeholder="123456"
                    />
                  </div>
                  <div className="form-group">
                    <label>Country</label>
                    <input
                      type="text"
                      value={shippingAddress.country}
                      onChange={(e) => setShippingAddress({...shippingAddress, country: e.target.value})}
                      required
                      placeholder="Country"
                    />
                  </div>
                </div>
              </div>

              <div className="form-section">
                <h3>Payment Method</h3>
                <div className="payment-methods">
                  <label className={`payment-option ${paymentMethod === 'cod' ? 'selected' : ''}`}>
                    <input
                      type="radio"
                      name="payment"
                      value="cod"
                      checked={paymentMethod === 'cod'}
                      onChange={(e) => setPaymentMethod(e.target.value)}
                    />
                    <div className="payment-details">
                      <div className="payment-icon">💵</div>
                      <div>
                        <div className="payment-title">Cash on Delivery</div>
                        <div className="payment-desc">Pay when you receive</div>
                      </div>
                    </div>
                  </label>

                  <label className={`payment-option ${paymentMethod === 'card' ? 'selected' : ''}`}>
                    <input
                      type="radio"
                      name="payment"
                      value="card"
                      checked={paymentMethod === 'card'}
                      onChange={(e) => setPaymentMethod(e.target.value)}
                    />
                    <div className="payment-details">
                      <div className="payment-icon">💳</div>
                      <div>
                        <div className="payment-title">Credit/Debit Card</div>
                        <div className="payment-desc">Secure payment</div>
                      </div>
                    </div>
                  </label>
                </div>

                {paymentMethod === 'card' && (
                  <div className="card-details">
                    <div className="form-group">
                      <label>Card Number</label>
                      <input
                        type="text"
                        maxLength="16"
                        placeholder="1234 5678 9012 3456"
                      />
                    </div>
                    <div className="form-row">
                      <div className="form-group">
                        <label>Expiry Date</label>
                        <input
                          type="text"
                          placeholder="MM/YY"
                          maxLength="5"
                        />
                      </div>
                      <div className="form-group">
                        <label>CVV</label>
                        <input
                          type="text"
                          maxLength="3"
                          placeholder="123"
                        />
                      </div>
                    </div>
                  </div>
                )}
              </div>

              {error && <div className="error-message">{error}</div>}
              {success && <div className="success-message">{success}</div>}

              <button
                type="submit"
                className="btn-place-order"
                disabled={loading}
              >
                {loading ? 'Processing...' : `Place Order - ₹${(total + 50).toFixed(2)}`}
              </button>
            </form>
          </div>
        </div>
      </div>
    </>
  );
}

export default Checkout;

