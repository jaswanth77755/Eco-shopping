// components/Orders.js
import React, { useState, useEffect, useContext } from 'react';
import { CartContext } from '../context/CartContext';
import apiService from '../services/api';
import './Orders.css';

function Orders() {
  const { user } = useContext(CartContext);
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);
  const [activeTab, setActiveTab] = useState('all'); // 'all' or 'delivered'

  useEffect(() => {
    fetchOrders();
    
    // Set up tracking updates every hour
    const trackingInterval = setInterval(() => {
      updateOrderTracking();
    }, 3600000); // 1 hour

    // Initial tracking update after 1 hour
    const initialUpdate = setTimeout(() => {
      updateOrderTracking();
    }, 3600000);

    return () => {
      clearInterval(trackingInterval);
      clearTimeout(initialUpdate);
    };
  }, [user]);

  const fetchOrders = async () => {
    if (!user?.email) {
      setLoading(false);
      return;
    }

    try {
      const result = await apiService.getUserOrders(user.email);
      if (result.success) {
        setOrders(result.data || []);
      }
    } catch (error) {
      console.error('Error fetching orders:', error);
    } finally {
      setLoading(false);
    }
  };

  const updateOrderTracking = async () => {
    if (!user?.email) return;

    try {
      const result = await apiService.getUserOrders(user.email);
      if (result.success) {
        const updatedOrders = result.data || [];
        
        // Simulate tracking updates for orders placed within last 24 hours
        const now = new Date();
        const oneDayAgo = new Date(now.getTime() - 24 * 60 * 60 * 1000);
        
        for (const order of updatedOrders) {
          const orderDate = new Date(order.createdAt);
          if (orderDate >= oneDayAgo && order.status !== 'delivered' && order.status !== 'cancelled') {
            // Auto-update tracking status based on time elapsed
            const hoursSinceOrder = (now - orderDate) / (1000 * 60 * 60);
            
            let newStatus = order.status;
            let newTrackingStatus = order.trackingStatus;

            if (hoursSinceOrder >= 20) {
              newStatus = 'delivered';
              newTrackingStatus = 'delivered';
            } else if (hoursSinceOrder >= 12) {
              newStatus = 'shipped';
              newTrackingStatus = 'out_for_delivery';
            } else if (hoursSinceOrder >= 6) {
              newStatus = 'processing';
              newTrackingStatus = 'shipped';
            } else if (hoursSinceOrder >= 2) {
              newStatus = 'confirmed';
              newTrackingStatus = 'processing';
            }

            if (newStatus !== order.status || newTrackingStatus !== order.trackingStatus) {
              // Update order in backend (you might want to implement this)
              // For now, just update locally
              setOrders(prevOrders => 
                prevOrders.map(o => 
                  o._id === order._id 
                    ? { ...o, status: newStatus, trackingStatus: newTrackingStatus }
                    : o
                )
              );
            }
          }
        }
      }
    } catch (error) {
      console.error('Error updating tracking:', error);
    }
  };

  const getTrackingLabel = (status) => {
    const labels = {
      'order_placed': 'Order Placed',
      'processing': 'Processing',
      'confirmed': 'Confirmed',
      'shipped': 'Shipped',
      'out_for_delivery': 'Out for Delivery',
      'delivered': 'Delivered',
      'cancelled': 'Cancelled'
    };
    return labels[status] || status;
  };

  const getStatusColor = (status) => {
    const colors = {
      'pending': '#ffa500',
      'confirmed': '#4169e1',
      'processing': '#9370db',
      'shipped': '#00bcd4',
      'delivered': '#4caf50',
      'cancelled': '#f44336'
    };
    return colors[status] || '#666';
  };

  const filteredOrders = orders.filter(order => {
    if (activeTab === 'delivered') {
      return order.status === 'delivered';
    }
    return true;
  });

  if (loading) {
    return (
      <div className="orders-container">
        <div className="loading">Loading your orders...</div>
      </div>
    );
  }

  if (!user?.email) {
    return (
      <div className="orders-container">
        <header>
          <h1>Your Orders</h1>
          <p>Please login to view your orders</p>
        </header>
      </div>
    );
  }

  return (
    <>
      <header className="orders-header">
        <h1>Your Orders</h1>
        <p>Track your sustainable purchases and their impact</p>
      </header>
      
      <div className="orders-container">
        <div className="orders-tabs">
          <button 
            className={`tab-btn ${activeTab === 'all' ? 'active' : ''}`}
            onClick={() => setActiveTab('all')}
          >
            All Orders
          </button>
          <button 
            className={`tab-btn ${activeTab === 'delivered' ? 'active' : ''}`}
            onClick={() => setActiveTab('delivered')}
          >
            Delivered
          </button>
        </div>

        {filteredOrders.length === 0 ? (
          <div className="empty-msg">
            {activeTab === 'delivered' 
              ? "You don't have any delivered orders yet."
              : "You haven't placed any orders yet."}
          </div>
        ) : (
          <div className="orders-list">
            {filteredOrders.map((order) => (
              <div key={order._id || order.id} className="order-card">
                <div className="order-header">
                  <div className="order-info">
                    <h3>Order #{order._id?.slice(-8) || order.id?.slice(-8) || 'N/A'}</h3>
                    <p className="order-date">
                      Placed on {new Date(order.createdAt).toLocaleDateString()}
                    </p>
                  </div>
                  <div className="order-status">
                    <span 
                      className="status-badge"
                      style={{ backgroundColor: getStatusColor(order.status) }}
                    >
                      {order.status.charAt(0).toUpperCase() + order.status.slice(1)}
                    </span>
                  </div>
                </div>

                <div className="order-tracking">
                  <h4>Tracking Status:</h4>
                  <div className="tracking-status">
                    <span className="tracking-label">
                      {getTrackingLabel(order.trackingStatus || order.status)}
                    </span>
                    <div className="tracking-progress">
                      <div 
                        className="tracking-bar"
                        style={{ 
                          width: `${Math.min(100, ((order.trackingStatus === 'order_placed' ? 0 :
                            order.trackingStatus === 'processing' ? 25 :
                            order.trackingStatus === 'confirmed' ? 50 :
                            order.trackingStatus === 'shipped' ? 75 :
                            order.trackingStatus === 'out_for_delivery' ? 90 :
                            100)))}%` 
                        }}
                      />
                    </div>
                  </div>
                </div>

                <div className="order-items">
                  {order.items?.map((item, idx) => (
                    <div key={idx} className="order-item">
                      <img src={item.image} alt={item.title} />
                      <div className="item-details">
                        <h4>{item.title}</h4>
                        <p>Quantity: {item.quantity}</p>
                        <p className="item-price">₹{item.price} × {item.quantity} = ₹{(item.price * item.quantity).toFixed(2)}</p>
                      </div>
                    </div>
                  ))}
                </div>

                <div className="order-footer">
                  <div className="order-total">
                    <strong>Total: ₹{order.total?.toFixed(2) || '0.00'}</strong>
                  </div>
                  <div className="shipping-info">
                    <p>
                      <strong>Shipping to:</strong> {order.shippingAddress?.street}, {order.shippingAddress?.city}, {order.shippingAddress?.state} {order.shippingAddress?.pincode}
                    </p>
                    <p><strong>Payment:</strong> {order.paymentMethod === 'cod' ? 'Cash on Delivery' : 'Card'}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </>
  );
}

export default Orders;