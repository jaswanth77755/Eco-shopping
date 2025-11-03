import React from 'react';
import { Link } from 'react-router-dom';

function Footer() {
  return (
    <footer className="modern-footer">
      <div className="footer-container">
        <div className="footer-main">
          <div className="footer-logo">
            <div className="footer-logo-icon">🛍</div>
            <div className="footer-logo-text">
              <h3>EcoShop</h3>
              <p>Sustainable Living Made Easy</p>
            </div>
          </div>
          
          <div className="footer-links-grid">
            <div className="footer-col">
              <h4>Quick Links</h4>
              <ul>
                <li><Link to="/main">Home</Link></li>
                <li><Link to="/clothes">Clothing</Link></li>
                <li><Link to="/home-living">Home & Living</Link></li>
                <li><Link to="/accessories-beauty">Accessories</Link></li>
              </ul>
            </div>
            
            <div className="footer-col">
              <h4>Support</h4>
              <ul>
                <li><Link to="/info/shipping-info">Shipping Info</Link></li>
                <li><Link to="/info/returns-policy">Returns Policy</Link></li>
                <li><Link to="/account">Contact Us</Link></li>
                <li><Link to="/info/faq">FAQ</Link></li>
              </ul>
            </div>
            
            <div className="footer-col">
              <h4>Connect</h4>
              <div className="social-links">
                <a href="#" className="social-link" title="Facebook">📘</a>
                <a href="#" className="social-link" title="Instagram">📷</a>
                <a href="#" className="social-link" title="Twitter">🐦</a>
              </div>
            </div>
          </div>
        </div>
      </div>
      
      <div className="footer-bottom">
        <div className="footer-bottom-content">
          <p>&copy; 2024 EcoShop. All rights reserved.</p>
          <div className="footer-links">
            <Link to="/info/privacy">Privacy</Link>
            <Link to="/info/terms">Terms</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}

export default Footer;

