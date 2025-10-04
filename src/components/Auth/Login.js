import React, { useState } from 'react';
import { FaSearch, FaUser, FaLock, FaEye, FaEyeSlash } from 'react-icons/fa';
import './Login.css';

const Login = ({ onLogin }) => {
  const [formData, setFormData] = useState({
    username: '',
    password: ''
  });
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState('');
  const [isLoading, setIsLoading] = useState(false);

  // Demo credentials for testing
  const demoCredentials = {
    'john.doe': 'password123',
    'jane.smith': 'password123',
    'admin': 'admin123'
  };

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
    setError(''); // Clear error when user types
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsLoading(true);
    setError('');

    // Simulate API call delay
    await new Promise(resolve => setTimeout(resolve, 1000));

    // Check credentials
    if (demoCredentials[formData.username] && demoCredentials[formData.username] === formData.password) {
      const userData = {
        username: formData.username,
        name: formData.username === 'john.doe' ? 'John Doe' : 
              formData.username === 'jane.smith' ? 'Jane Smith' : 'Admin User',
        email: `${formData.username}@borcelle.com`,
        lastLogin: new Date().toISOString()
      };
      onLogin(userData);
    } else {
      setError('Invalid username or password. Try: john.doe/password123 or jane.smith/password123');
    }
    
    setIsLoading(false);
  };

  const togglePasswordVisibility = () => {
    setShowPassword(!showPassword);
  };

  const [activeSection, setActiveSection] = useState(null);

  const openSection = (section) => {
    setActiveSection(section);
    const el = document.getElementById(`section-${section}`);
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  const closeSection = () => setActiveSection(null);

  return (
    <div className="login-container">
      {/* Header */}
      <header className="login-header">
        <div className="search-bar">
          <FaSearch className="search-icon" />
          <input type="text" placeholder="Search..." className="search-input" />
        </div>
        
        <nav className="nav-links">
          <button className="nav-link as-button active" onClick={(e)=>{e.preventDefault(); window.scrollTo({top:0, behavior:'smooth'});}}>Home</button>
          <button className="nav-link as-button" onClick={() => openSection('services')}>Services</button>
          <button className="nav-link as-button" onClick={() => openSection('features')}>Features</button>
          <button className="nav-link as-button" onClick={() => openSection('about')}>About Us</button>
        </nav>
        
        <div className="header-actions">
          <button className="contact-btn">Contact</button>
          <FaUser className="user-icon" />
        </div>
      </header>

      {/* Main Content */}
      <main className="login-main">
        <div className="brand-section">
          <div className="logo">
            <img src="/borcelle-logo.svg" alt="Borcelle Bank" className="logo-image" />
          </div>
          <h1 className="brand-title">Borcelle Bank</h1>
        </div>

        {/* Login Form */}
        <div className="login-form-container">
          <div className="login-card">
            <h2 className="login-title">Welcome Back</h2>
            <p className="login-subtitle">Sign in to your account</p>
            
            {error && <div className="error-message">{error}</div>}
            
            <form onSubmit={handleSubmit} className="login-form">
              <div className="form-group">
                <label htmlFor="username" className="form-label">
                  <FaUser className="input-icon" />
                  Username
                </label>
                <input
                  type="text"
                  id="username"
                  name="username"
                  value={formData.username}
                  onChange={handleInputChange}
                  className="form-input"
                  placeholder="Enter your username"
                  required
                />
              </div>

              <div className="form-group">
                <label htmlFor="password" className="form-label">
                  <FaLock className="input-icon" />
                  Password
                </label>
                <div className="password-input-container">
                  <input
                    type={showPassword ? 'text' : 'password'}
                    id="password"
                    name="password"
                    value={formData.password}
                    onChange={handleInputChange}
                    className="form-input"
                    placeholder="Enter your password"
                    required
                  />
                  <button
                    type="button"
                    className="password-toggle"
                    onClick={togglePasswordVisibility}
                  >
                    {showPassword ? <FaEyeSlash /> : <FaEye />}
                  </button>
                </div>
              </div>

              <button
                type="submit"
                className="login-btn"
                disabled={isLoading}
              >
                {isLoading ? 'Signing In...' : 'Sign In'}
              </button>
            </form>

            <div className="demo-credentials">
              <p className="demo-title">Demo Credentials:</p>
              <div className="demo-list">
                <div className="demo-item">
                  <strong>Username:</strong> john.doe
                  <br />
                  <strong>Password:</strong> password123
                </div>
                <div className="demo-item">
                  <strong>Username:</strong> jane.smith
                  <br />
                  <strong>Password:</strong> password123
                </div>
              </div>
            </div>
          </div>
        </div>
      </main>

      {/* Informational Sections */}
      <section id="section-services" className="info-section">
        <div className="info-card">
          <h3>Services</h3>
          <p>Digital banking, payments & transfers, loans, investments, and card services tailored for you.</p>
          <button onClick={() => alert('Explore Services (demo)')}>Explore Services</button>
        </div>
      </section>
      <section id="section-features" className="info-section">
        <div className="info-card">
          <h3>Features</h3>
          <p>24x7 AI assistant, instant UPI, downloadable statements, advanced security, and more.</p>
          <button onClick={() => alert('View Features (demo)')}>View Features</button>
        </div>
      </section>
      <section id="section-about" className="info-section">
        <div className="info-card">
          <h3>About Us</h3>
          <p>Borcelle is a modern digital bank focused on security, transparency, and delightful UX.</p>
          <button onClick={() => alert('Read About Us (demo)')}>Learn More</button>
        </div>
      </section>

      {activeSection && (
        <div className="section-toast" onClick={closeSection}>
          Jumped to {activeSection}
        </div>
      )}
    </div>
  );
};

export default Login;

