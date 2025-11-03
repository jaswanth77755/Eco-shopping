// src/components/Login.js
import React, { useState, useContext } from 'react';
import { useNavigate } from 'react-router-dom';
import apiService from '../services/api';
import { CartContext } from '../context/CartContext';

function Login() {
  const [activeTab, setActiveTab] = useState('login');
  const [loginEmail, setLoginEmail] = useState('');
  const [loginPassword, setLoginPassword] = useState('');
  const [signupName, setSignupName] = useState('');
  const [signupEmail, setSignupEmail] = useState('');
  const [signupPassword, setSignupPassword] = useState('');
  const [signupConfirmPassword, setSignupConfirmPassword] = useState('');
  const [loginError, setLoginError] = useState('');
  const [signupError, setSignupError] = useState('');
  const navigate = useNavigate();
  const { setUser } = useContext(CartContext);

  const handleLogin = async (e) => {
    e.preventDefault();
    setLoginError('');

    const result = await apiService.login({
      email: loginEmail,
      password: loginPassword
    });

    if (result.success) {
      // Save user data
      const userData = {
        name: result.data.user?.name || 'User',
        email: loginEmail,
      };
      setUser(userData);
      navigate('/main');
    } else {
      setLoginError(result.error || 'Login failed');
    }
  };

  const handleSignup = async (e) => {
    e.preventDefault();
    setSignupError('');

    if (!signupName || !signupEmail || !signupPassword || !signupConfirmPassword) {
      setSignupError("Please fill out all fields.");
      return;
    }

    if (signupPassword !== signupConfirmPassword) {
      setSignupError("Passwords do not match.");
      return;
    }

    if (signupPassword.length < 6) {
      setSignupError("Password must be at least 6 characters.");
      return;
    }

    const result = await apiService.register({
      name: signupName,
      email: signupEmail,
      password: signupPassword
    });

    if (result.success) {
      alert(`Welcome ${signupName}, your account has been created! Please log in.`);
      
      // Reset form and switch to login
      setSignupName('');
      setSignupEmail('');
      setSignupPassword('');
      setSignupConfirmPassword('');
      setActiveTab('login');
    } else {
      setSignupError(result.error || 'Signup failed');
    }
  };

  return (
    <div className="login-container">
      <div className="login-form-container">
        <div className="leaf-icon" style={{fontSize: '48px', textAlign: 'center'}}>🛍</div>
        <h1 className="login-title">Welcome to Eco Shopping Assistant</h1>
        <div className="login-subtitle">Make sustainable choices &amp; track your eco impact</div>
        
        <div className="tab-btns">
          <button 
            type="button" 
            className={`tab-btn ${activeTab === 'login' ? 'active' : ''}`} 
            onClick={() => setActiveTab('login')}
          >
            Login
          </button>
          <button 
            type="button" 
            className={`tab-btn ${activeTab === 'signup' ? 'active' : ''}`} 
            onClick={() => setActiveTab('signup')}
          >
            Sign Up
          </button>
        </div>
        
        <form className={`login-form ${activeTab === 'login' ? 'active' : ''}`} onSubmit={handleLogin}>
          <label htmlFor="login-email">Email</label>
          <input 
            type="email" 
            id="login-email" 
            value={loginEmail}
            onChange={(e) => setLoginEmail(e.target.value)}
            required 
            placeholder="you@email.com" 
          />
          
          <label htmlFor="login-password">Password</label>
          <input 
            type="password" 
            id="login-password" 
            value={loginPassword}
            onChange={(e) => setLoginPassword(e.target.value)}
            required 
            placeholder="Your password" 
          />
          
          <div className="error-msg">{loginError}</div>
          <input type="submit" value="Log In" />
          
          <div className="form-footer">Forgot your password?</div>
        </form>
        
        <form className={`login-form ${activeTab === 'signup' ? 'active' : ''}`} onSubmit={handleSignup}>
          <label htmlFor="signup-name">Full Name</label>
          <input 
            type="text" 
            id="signup-name" 
            value={signupName}
            onChange={(e) => setSignupName(e.target.value)}
            required 
            placeholder="Your full name" 
          />
          
          <label htmlFor="signup-email">Email</label>
          <input 
            type="email" 
            id="signup-email" 
            value={signupEmail}
            onChange={(e) => setSignupEmail(e.target.value)}
            required 
            placeholder="you@email.com" 
          />
          
          <label htmlFor="signup-password">Password</label>
          <input 
            type="password" 
            id="signup-password" 
            value={signupPassword}
            onChange={(e) => setSignupPassword(e.target.value)}
            required 
            placeholder="Choose a password" 
          />
          
          <label htmlFor="signup-confirm-password">Confirm Password</label>
          <input 
            type="password" 
            id="signup-confirm-password" 
            value={signupConfirmPassword}
            onChange={(e) => setSignupConfirmPassword(e.target.value)}
            required 
            placeholder="Confirm password" 
          />
          
          <div className="error-msg">{signupError}</div>
          <input type="submit" value="Create Account" />
          
          <div className="form-footer">
            Already an eco shopper?{' '}
            <span style={{color: '#388e3c', cursor: 'pointer'}} onClick={() => setActiveTab('login')}>
              Log in
            </span>
          </div>
        </form>
      </div>
    </div>
  );
}

export default Login;