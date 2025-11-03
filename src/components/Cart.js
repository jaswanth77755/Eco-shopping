import React, { useContext } from "react";
import { useNavigate } from "react-router-dom";
import { CartContext } from "../context/CartContext";

function Cart() {
  const { cartItems, updateQuantity, removeFromCart } = useContext(CartContext);
  const navigate = useNavigate();

  if (cartItems.length === 0) {
    return (
      <div style={styles.empty}>
        <h1>Your Cart</h1>
        <p>Your cart is empty. Start shopping!</p>
        <button onClick={() => navigate('/main')} style={styles.shopBtn}>Start Shopping</button>
      </div>
    );
  }

  // Calculate total price
  const total = cartItems.reduce((sum, item) => sum + item.price * item.quantity, 0);

  return (
    <>
      <div className="category-header">
        <button onClick={() => navigate(-1)} className="back-btn">
          <span className="back-icon">←</span>
        </button>
        <div className="category-title-section">
          <h1>Your Cart</h1>
        </div>
      </div>

      <div style={styles.container}>
        <div style={styles.cartItems}>
          {cartItems.map((item, index) => (
            <div key={index} style={styles.item}>
              <img src={item.image} alt={item.title} style={styles.image} />
              <div style={{ flex: 1 }}>
                <h3>{item.title}</h3>
                <p style={styles.price}>₹{item.price}</p>
                <p style={styles.quantity}>Quantity: {item.quantity}</p>
                <div style={styles.actions}>
                  <button onClick={() => updateQuantity(item.id, item.quantity - 1)} style={styles.quantityBtn}>-</button>
                  <button onClick={() => updateQuantity(item.id, item.quantity + 1)} style={styles.quantityBtn}>+</button>
                  <button onClick={() => removeFromCart(item.id)} style={styles.removeBtn}>Remove</button>
                </div>
              </div>
            </div>
          ))}
        </div>

        <div style={styles.summary}>
          <div style={styles.summaryRow}>
            <span>Subtotal:</span>
            <span>₹{total.toFixed(2)}</span>
          </div>
          <div style={styles.summaryRow}>
            <span>Shipping:</span>
            <span>₹50.00</span>
          </div>
          <div style={styles.summaryRowTotal}>
            <span>Total:</span>
            <span>₹{(total + 50).toFixed(2)}</span>
          </div>
          <button onClick={() => navigate('/checkout')} style={styles.checkoutBtn}>
            Proceed to Checkout
          </button>
        </div>
      </div>
    </>
  );
}

const styles = {
  container: {
    maxWidth: "1200px",
    margin: "0 auto",
    padding: "30px",
    display: "grid",
    gridTemplateColumns: "1fr 400px",
    gap: "30px"
  },
  cartItems: {
    display: "flex",
    flexDirection: "column",
    gap: "20px"
  },
  empty: {
    textAlign: "center",
    padding: "100px 20px",
    background: "white",
    borderRadius: "20px",
    boxShadow: "0 8px 32px rgba(0,0,0,0.1)",
    maxWidth: "600px",
    margin: "100px auto"
  },
  item: {
    display: "flex",
    alignItems: "center",
    background: "#fff",
    color: "#222",
    padding: "20px",
    borderRadius: "16px",
    boxShadow: "0 4px 12px rgba(0,0,0,0.1)"
  },
  image: {
    width: "120px",
    height: "120px",
    objectFit: "cover",
    marginRight: "20px",
    borderRadius: "12px"
  },
  price: {
    fontSize: "1.2rem",
    fontWeight: "600",
    color: "#4caf50",
    margin: "5px 0"
  },
  quantity: {
    color: "#666",
    margin: "5px 0"
  },
  actions: {
    display: "flex",
    gap: "10px",
    marginTop: "10px"
  },
  quantityBtn: {
    padding: "8px 12px",
    background: "#f0f0f0",
    border: "none",
    borderRadius: "8px",
    cursor: "pointer",
    fontWeight: "600",
    transition: "all 0.3s ease"
  },
  removeBtn: {
    padding: "8px 16px",
    background: "#ffebee",
    color: "#c62828",
    border: "none",
    borderRadius: "8px",
    cursor: "pointer",
    fontWeight: "600",
    transition: "all 0.3s ease"
  },
  summary: {
    background: "white",
    padding: "30px",
    borderRadius: "16px",
    boxShadow: "0 4px 12px rgba(0,0,0,0.1)",
    height: "fit-content",
    position: "sticky",
    top: "100px"
  },
  summaryRow: {
    display: "flex",
    justifyContent: "space-between",
    marginBottom: "15px",
    fontSize: "1rem",
    color: "#666"
  },
  summaryRowTotal: {
    display: "flex",
    justifyContent: "space-between",
    marginTop: "20px",
    paddingTop: "20px",
    borderTop: "2px solid #f0f0f0",
    fontSize: "1.3rem",
    fontWeight: "700",
    color: "#4caf50"
  },
  checkoutBtn: {
    width: "100%",
    padding: "16px",
    background: "linear-gradient(135deg, #4caf50, #66bb6a)",
    color: "white",
    border: "none",
    borderRadius: "12px",
    fontSize: "1.1rem",
    fontWeight: "600",
    cursor: "pointer",
    marginTop: "20px",
    transition: "all 0.3s ease"
  },
  shopBtn: {
    padding: "14px 28px",
    background: "linear-gradient(135deg, #4caf50, #66bb6a)",
    color: "white",
    border: "none",
    borderRadius: "12px",
    fontSize: "1rem",
    fontWeight: "600",
    cursor: "pointer",
    marginTop: "20px",
    transition: "all 0.3s ease"
  }
};

export default Cart;
