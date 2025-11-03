import React from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import "./App.css";

import Login from './components/Login';
import Main from './components/Main';
import Clothes from './components/Clothes';
import HomeLiving from './components/HomeLiving';
import AccessoriesBeauty from './components/AccessoriesBeauty';
import Cart from './components/Cart';
import Orders from './components/Orders';
import Account from './components/Account';
import ProductDetails from './components/ProductDetails';
import CartPopup from './components/CartPopup';
import Wishlist from './components/Wishlist';
import Checkout from './components/Checkout';
import Header from './components/Header';
import Footer from './components/Footer';
import InfoPage from './components/InfoPage';
import { CartProvider, CartContext } from "./context/CartContext";
function App() {
  return (
    <CartProvider>
      <Router>
        <div className="App">
          <AppContent />
        </div>
      </Router>
    </CartProvider>
  );
}

function AppContent() {
  const { popupMessage, showPopup, closePopup } = React.useContext(CartContext);
  
  return (
    <>
      <Routes>
        <Route path="/" element={<Login />} />
        <Route path="/main" element={<><Header /><Main /><Footer /></>} />
        <Route path="/clothes" element={<><Header /><Clothes /><Footer /></>} />
        <Route path="/home-living" element={<><Header /><HomeLiving /><Footer /></>} />
        <Route path="/accessories-beauty" element={<><Header /><AccessoriesBeauty /><Footer /></>} />
        <Route path="/cart" element={<><Header /><Cart /><Footer /></>} />
        <Route path="/checkout" element={<><Header /><Checkout /><Footer /></>} />
        <Route path="/wishlist" element={<><Header /><Wishlist /><Footer /></>} />
        <Route path="/orders" element={<><Header /><Orders /><Footer /></>} />
        <Route path="/account" element={<><Header /><Account /><Footer /></>} />
        <Route path="/product/:id" element={<><Header /><ProductDetails /><Footer /></>} />
        <Route path="/info/:page" element={<><Header /><InfoPage /><Footer /></>} />
      </Routes>
      <CartPopup 
        message={popupMessage} 
        isVisible={showPopup} 
        onClose={closePopup} 
      />
    </>
  );
}

export default App;
