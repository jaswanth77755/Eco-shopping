import React, { useContext, useMemo } from 'react';
import { useNavigate } from 'react-router-dom';
import { CartContext } from '../context/CartContext';
import { products } from '../data/products';

function Wishlist() {
  const { likes, toggleLike } = useContext(CartContext);
  const navigate = useNavigate();

  // Get all products from all categories
  const allProducts = useMemo(() => {
    const clothesList = products.clothes || [];
    const homeLivingList = products.homeLiving || [];
    const accessoriesList = products.accessories || [];
    return [...clothesList, ...homeLivingList, ...accessoriesList];
  }, []);

  // Filter products that are in the wishlist
  const wishlistProducts = allProducts.filter(product => likes.includes(product.id));

  const removeFromWishlist = (productId) => {
    toggleLike(productId);
  };

  return (
    <>
      <div className="category-header">
        <button onClick={() => navigate(-1)} className="back-btn">
          <span className="back-icon">←</span>
        </button>
        <div className="category-title-section">
          <h1>My Wishlist ({wishlistProducts.length})</h1>
        </div>
      </div>
      <div style={styles.container}>
        {wishlistProducts.length === 0 ? (
          <div style={styles.empty}>
            <div style={styles.emptyIcon}>💚</div>
            <h2>Your wishlist is empty</h2>
            <p>Start adding products you love to your wishlist!</p>
          </div>
        ) : (
          <div style={styles.grid}>
            {wishlistProducts.map((product) => (
              <div key={product.id} style={styles.card}>
                <img src={product.image} alt={product.alt || product.title} style={styles.image} />
                <div style={styles.content}>
                  <h3 style={styles.title}>{product.title}</h3>
                  <p style={styles.description}>{product.description}</p>
                  <div style={styles.price}>₹{product.price}</div>
                  <button 
                    style={styles.removeBtn}
                    onClick={() => removeFromWishlist(product.id)}
                  >
                    Remove from Wishlist
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </>
  );
}

const styles = {
  container: {
    padding: '20px',
    maxWidth: '1400px',
    margin: '0 auto',
    color: '#222',
    marginBottom: '20px',
  },
  empty: {
    textAlign: 'center',
    padding: '60px 20px',
    color: '#666',
    background: 'rgba(255, 255, 255, 0.9)',
    borderRadius: '16px',
  },
  emptyIcon: {
    fontSize: '4rem',
    marginBottom: '20px',
  },
  grid: {
    display: 'grid',
    gridTemplateColumns: 'repeat(auto-fill, minmax(300px, 1fr))',
    gap: '24px',
    marginTop: '20px',
  },
  card: {
    background: '#fff',
    borderRadius: '12px',
    boxShadow: '0 4px 12px rgba(0, 0, 0, 0.1)',
    overflow: 'hidden',
    transition: 'transform 0.3s ease, box-shadow 0.3s ease',
  },
  image: {
    width: '100%',
    height: '200px',
    objectFit: 'cover',
  },
  content: {
    padding: '16px',
  },
  title: {
    margin: '0 0 8px 0',
    fontSize: '1.2rem',
    fontWeight: '600',
    color: '#333',
  },
  description: {
    margin: '0 0 12px 0',
    fontSize: '0.9rem',
    color: '#666',
    lineHeight: '1.4',
    display: '-webkit-box',
    WebkitLineClamp: 2,
    WebkitBoxOrient: 'vertical',
    overflow: 'hidden',
  },
  price: {
    fontSize: '1.3rem',
    fontWeight: 'bold',
    color: '#388e3c',
    marginBottom: '12px',
  },
  removeBtn: {
    background: '#f44336',
    color: 'white',
    border: 'none',
    padding: '8px 16px',
    borderRadius: '6px',
    cursor: 'pointer',
    fontSize: '0.9rem',
    fontWeight: '500',
    transition: 'background 0.3s ease',
    width: '100%',
  },
};

export default Wishlist;

