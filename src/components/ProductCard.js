// src/components/ProductCard.js
import React, { useContext, useState } from "react";
import { Link } from "react-router-dom";
import { CartContext } from "../context/CartContext";
import apiService from "../services/api";

function ProductCard({ product }) {
  const { addToCart, likes, toggleLike } = useContext(CartContext);
  const [isLiked, setIsLiked] = useState(likes.includes(product.id));
  const [isAddingToWishlist, setIsAddingToWishlist] = useState(false);

  const handleLike = async () => {
    if (isAddingToWishlist) return;
    
    setIsAddingToWishlist(true);
    try {
      if (isLiked) {
        await apiService.removeFromWishlist(product.id);
      } else {
        await apiService.addToWishlist(product.id);
      }
      setIsLiked(!isLiked);
      toggleLike(product.id);
    } catch (error) {
      console.error('Error updating wishlist:', error);
    } finally {
      setIsAddingToWishlist(false);
    }
  };

  const handleAddToCart = (e) => {
    e.preventDefault();
    addToCart(product);
  };

  const renderStars = (rating) => {
    const stars = [];
    const fullStars = Math.floor(rating || 0);
    const hasHalfStar = (rating || 0) % 1 !== 0;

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
    <div className="card" style={{ animationDelay: `${Math.random() * 0.3}s` }}>
      <div className={`card-image-container ${isLiked ? 'liked-animation' : ''}`} style={{
        animation: isLiked ? 'pulse 0.5s ease-in-out' : undefined
      }}>
        <Link to={`/product/${product.id}`}>
          <img 
            src={product.image} 
            alt={product.alt} 
            style={{
              animation: isLiked ? 'none' : `float ${3 + Math.random() * 2}s ease-in-out infinite`
            }} 
          />
        </Link>
        <button 
          className={`wishlist-btn ${isLiked ? 'liked' : ''}`}
          onClick={handleLike}
          disabled={isAddingToWishlist}
          title={isLiked ? 'Remove from wishlist' : 'Add to wishlist'}
        >
          {isLiked ? '❤️' : '🤍'}
        </button>
      </div>
      <div className="card-content">
        <h2>{product.title}</h2>
        <p className="price">₹{product.price}</p>
        <button 
          className="add-to-cart-btn"
          onClick={handleAddToCart}
        >
          Add to Cart
        </button>
      </div>
    </div>
  );
}

export default ProductCard;
