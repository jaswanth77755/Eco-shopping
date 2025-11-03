import React, { useContext } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { CartContext } from '../context/CartContext';

function Header() {
  const { cartItems, likes, user, logout } = useContext(CartContext);
  const navigate = useNavigate();
  const cartCount = cartItems.reduce((total, item) => total + item.quantity, 0);
  const wishlistCount = likes.length;

  const handleLogout = () => {
    logout();
    navigate('/');
  };

  return (
    <header className="modern-header">
      <div className="header-container">
        <div className="header-left">
          <Link to="/main" className="logo">
            <div className="logo-icon">🛍</div>
            <div className="logo-text">
              <span className="logo-main">EcoShop</span>
              <span className="logo-sub">Sustainable Living</span>
            </div>
          </Link>
        </div>
        
        <div className="header-center">
          <nav className="main-nav">
            <Link to="/clothes" className="nav-link">Clothes</Link>
            <Link to="/home-living" className="nav-link">Home & Living</Link>
            <Link to="/accessories-beauty" className="nav-link">Accessories</Link>
            <Link to="/orders" className="nav-link">My Orders</Link>
          </nav>
        </div>
        
        <div className="header-right">
          <div className="header-actions">
            <Link to="/wishlist" className="action-btn wishlist-btn" title="Wishlist">
              <span className="btn-icon">💖</span>
              {wishlistCount > 0 && <span className="badge wishlist-badge">{wishlistCount}</span>}
            </Link>
            <Link to="/cart" className="action-btn cart-btn">
              <span className="btn-icon">🛒</span>
              <span className="btn-text">Cart</span>
              {cartCount > 0 && <span className="badge">{cartCount}</span>}
            </Link>
            {user ? (
              <>
                <Link to="/account" className="action-btn login-btn">
                  <span className="btn-icon">👤</span>
                  <span className="btn-text">{user.name}</span>
                </Link>
                <button onClick={handleLogout} className="action-btn logout-btn" style={{background: 'transparent', border: 'none', color: 'white', cursor: 'pointer'}}>
                  <span className="btn-text">Logout</span>
                </button>
              </>
            ) : (
              <Link to="/" className="action-btn login-btn">
                <span className="btn-icon">👤</span>
                <span className="btn-text">Login</span>
              </Link>
            )}
          </div>
        </div>
      </div>
      
      <div className="header-wave">
        <svg viewBox="0 0 1200 120" preserveAspectRatio="none">
          <path d="M321.39,56.44c58-10.79,114.16-30.13,172-41.86,82.39-16.72,168.19-17.73,250.45-.39C823.78,31,906.67,72,985.66,92.83c70.05,18.48,146.53,26.09,214.34,3V0H0V27.35A600.21,600.21,0,0,0,321.39,56.44Z"></path>
        </svg>
      </div>
    </header>
  );
}

export default Header;

