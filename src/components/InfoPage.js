import React from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import './InfoPage.css';

function InfoPage() {
  const { page } = useParams();
  const navigate = useNavigate();

  const content = {
    'shipping-info': {
      title: 'Shipping Information',
      content: `
        <h3>Shipping Policy</h3>
        <p>We offer fast and eco-friendly shipping options:</p>
        <ul>
          <li><strong>Standard Shipping:</strong> 5-7 business days - FREE on orders over ₹1000</li>
          <li><strong>Express Shipping:</strong> 2-3 business days - ₹100</li>
          <li><strong>Eco Shipping:</strong> 7-10 business days - FREE (100% carbon neutral)</li>
        </ul>
        <p>All orders are shipped using sustainable packaging materials.</p>
      `
    },
    'returns-policy': {
      title: 'Returns Policy',
      content: `
        <h3>30-Day Return Policy</h3>
        <p>We offer a hassle-free 30-day return policy:</p>
        <ul>
          <li>Items must be in original condition with tags attached</li>
          <li>Return shipping is FREE</li>
          <li>Refunds processed within 5-7 business days</li>
          <li>Eco-friendly return packaging included</li>
        </ul>
      `
    },
    'faq': {
      title: 'Frequently Asked Questions',
      content: `
        <h3>Common Questions</h3>
        <p><strong>Q: Are your products really eco-friendly?</strong></p>
        <p>A: Yes! All our products are made from sustainable materials and follow ethical production practices.</p>
        <p><strong>Q: Do you ship internationally?</strong></p>
        <p>A: Currently we ship within India only. International shipping coming soon!</p>
        <p><strong>Q: How can I track my order?</strong></p>
        <p>A: Visit the "My Orders" page in your account to track your order status in real-time.</p>
      `
    },
    'privacy': {
      title: 'Privacy Policy',
      content: `
        <h3>Your Privacy Matters</h3>
        <p>We are committed to protecting your privacy:</p>
        <ul>
          <li>We never share your personal information with third parties</li>
          <li>Your payment information is securely encrypted</li>
          <li>We use cookies only to enhance your shopping experience</li>
          <li>You can opt-out of marketing emails anytime</li>
        </ul>
      `
    },
    'terms': {
      title: 'Terms of Service',
      content: `
        <h3>Terms & Conditions</h3>
        <p>By using EcoShop, you agree to:</p>
        <ul>
          <li>Use our service only for lawful purposes</li>
          <li>Provide accurate information when placing orders</li>
          <li>Respect intellectual property rights</li>
          <li>Follow our return and refund policies</li>
        </ul>
      `
    }
  };

  const pageData = content[page] || {
    title: 'Information',
    content: '<p>Page not found.</p>'
  };

  return (
    <>
      <div className="category-header">
        <button onClick={() => navigate(-1)} className="back-btn">
          <span className="back-icon">←</span>
        </button>
        <div className="category-title-section">
          <h1>{pageData.title}</h1>
        </div>
      </div>
      
      <div className="info-page-container">
        <div className="info-content" dangerouslySetInnerHTML={{ __html: pageData.content }} />
      </div>
    </>
  );
}

export default InfoPage;
