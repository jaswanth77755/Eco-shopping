// src/components/ProductDetails.js
import React, { useContext, useState, useEffect } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { products } from "../data/products";
import { CartContext } from "../context/CartContext";
import "./ProductDetails.css";

function ProductDetails() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { addToCart, likes, toggleLike, showPopup } = useContext(CartContext);

  const allProducts = Object.values(products).flat();
  const product = allProducts.find((p) => p.id === id);

  const [rating, setRating] = useState(4.5);
  const [reviewCount, setReviewCount] = useState(127);
  const [isAnimating, setIsAnimating] = useState(false);

  useEffect(() => {
    // Set random rating and review count for demo
    if (product) {
      const randomRating = (Math.random() * 1.5 + 3.5).toFixed(1);
      const randomReviews = Math.floor(Math.random() * 200) + 50;
      setRating(parseFloat(randomRating));
      setReviewCount(randomReviews);
      setIsAnimating(true);
    }
  }, [product]);

  if (!product) return <h2>Product Not Found</h2>;

  const isLiked = likes.includes(product.id);

  const handleLike = () => {
    toggleLike(product.id);
  };

  const handleAddToCart = () => {
    addToCart(product);
  };

  const renderStars = (rating) => {
    const stars = [];
    const fullStars = Math.floor(rating);
    const hasHalfStar = rating % 1 !== 0;

    for (let i = 0; i < 5; i++) {
      if (i < fullStars) {
        stars.push(<span key={i} className="star filled">★</span>);
      } else if (i === fullStars && hasHalfStar) {
        stars.push(<span key={i} className="star half">☆</span>);
      } else {
        stars.push(<span key={i} className="star empty">☆</span>);
      }
    }
    return stars;
  };

  return (
    <div className="product-details-container">
      <div className="product-details">
        <div className="product-image-section">
          <div className={`product-image-wrapper ${isAnimating ? 'fade-in' : ''}`}>
            <img src={product.image} alt={product.title} />
          </div>
        </div>

        <div className={`product-info-section ${isAnimating ? 'slide-in' : ''}`}>
          <h1 className="product-title">{product.title}</h1>
          
          <div className="product-rating">
            <div className="stars">
              {renderStars(rating)}
            </div>
            <span className="rating-value">{rating}</span>
            <span className="review-count">({reviewCount} reviews)</span>
          </div>

          <div className="product-price">
            <span className="price-label">Price:</span>
            <span className="price-value">₹{product.price}</span>
          </div>

          <div className="product-description">
            <h3>Description</h3>
            <p>{product.description}</p>
          </div>

          <div className="product-features">
            <h3>Key Features</h3>
            <ul>
              <li>✅ Sustainable Materials</li>
              <li>✅ Eco-Friendly Production</li>
              <li>✅ Certified Organic</li>
              <li>✅ High Quality</li>
            </ul>
          </div>

          <div className="product-actions">
            <button 
              onClick={handleLike} 
              className={`like-btn ${isLiked ? 'liked' : ''}`}
            >
              <span className="btn-icon">{isLiked ? '❤️' : '🤍'}</span>
              <span className="btn-text">{isLiked ? 'Liked' : 'Like'}</span>
            </button>
            <button 
              onClick={handleAddToCart} 
              className="add-to-cart-btn"
            >
              Add to Cart
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

export default ProductDetails;
