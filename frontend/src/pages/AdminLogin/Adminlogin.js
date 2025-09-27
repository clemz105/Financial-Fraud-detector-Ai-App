import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import './AdminLogin.css';

// Online icon/image URLs
const IMAGES = {

  dashboardPreview: 'https://bells.sg/wp-content/uploads/2023/06/CYBER-SECURITY.jpg',
  securityIcon: 'https://cdn-icons-png.flaticon.com/512/2889/2889676.png',
  analyticsIcon: 'https://cdn-icons-png.flaticon.com/512/3132/3132693.png',
  alertIcon: 'https://cdn-icons-png.flaticon.com/512/1828/1828884.png'
};



const AdminLogin = ({ onLogin }) => {
  const ADMIN_CREDENTIALS = {
    email: "admin@example.com",
    password: "Admin@1234"
  };

  const navigate = useNavigate();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [rememberMe, setRememberMe] = useState(false);
  const [emailError, setEmailError] = useState("");
  const [passwordError, setPasswordError] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  const [activeTab, setActiveTab] = useState("features");
  const [stats] = useState([
    { value: "10,000+", label: "Transactions Monitored" },
    { value: "99.7%", label: "Detection Accuracy" },
    { value: "24/7", label: "Real-time Protection" }
  ]);

  useEffect(() => {
    const rememberedEmail = localStorage.getItem('rememberedEmail');
    if (rememberedEmail) {
      setEmail(rememberedEmail);
      setRememberMe(true);
    }
  }, []);

  const handleSubmit = (e) => {
    e.preventDefault();
    setIsSubmitting(true);
    setEmailError("");
    setPasswordError("");

    let isValid = true;

    if (!email) {
      setEmailError("Email is required");
      isValid = false;
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      setEmailError("Invalid email format");
      isValid = false;
    } else if (email !== ADMIN_CREDENTIALS.email) {
      setEmailError("Invalid admin email");
      isValid = false;
    }

    if (!password) {
      setPasswordError("Password is required");
      isValid = false;
    } else if (password !== ADMIN_CREDENTIALS.password) {
      setPasswordError("Incorrect password");
      isValid = false;
    }

    if (!isValid) {
      setIsSubmitting(false);
      return;
    }

    if (rememberMe) {
      localStorage.setItem('rememberedEmail', email);
    } else {
      localStorage.removeItem('rememberedEmail');
    }

    setTimeout(() => {
      setIsSubmitting(false);
      if (onLogin) onLogin();
      navigate('/dashboard');
    }, 1500);
  };

  return (
    <div className="homepage-container">
      {/* Navigation Bar */}
      <nav className="navbar">
        <div className="navbar-brand">
          {/* <img src={IMAGES.logo} alt="Fraud Detection System" className="logo" /> */}
          {/* <span>Financial Fraud Detection</span> */}
        </div>
        <div className="navbar-links">
          <button 
            className={`nav-link ${activeTab === 'features' ? 'active' : ''}`}
            onClick={() => setActiveTab('features')}
          >
            Features
          </button>
          <button 
            className={`nav-link ${activeTab === 'login' ? 'active' : ''}`}
            onClick={() => setActiveTab('login')}
          >
            Admin Login
          </button>
        </div>
      </nav>

      {/* Hero Section */}
      {activeTab === 'features' && (
        <section className="hero-section">
          <div className="hero-content">
            <h1>Financial Fraud Detection System</h1>
            <p className="hero-description">
              Protect your organization from financial fraud with our AI-powered detection system. 
              Real-time monitoring, advanced analytics, and instant alerts for suspicious activities.
            </p>
            <div className="hero-stats">
              {stats.map((stat, index) => (
                <div key={index} className="stat-badge">
                  <div className="stat-value">{stat.value}</div>
                  <div className="stat-label">{stat.label}</div>
                </div>
              ))}
            </div>
            <button 
              className="cta-button"
              onClick={() => setActiveTab('login')}
            >
              Admin Dashboard Login
            </button>
          </div>
          <div className="hero-image">
            <img src={IMAGES.dashboardPreview} alt="Dashboard Preview" />
          </div>
        </section>
      )}

      {/* Features Section */}
      {activeTab === 'features' && (
        <section className="features-section">
          <div className="section-header">
            <h2>Key Features</h2>
            <p>Our comprehensive solution provides everything you need to combat financial fraud</p>
          </div>
          
          <div className="features-grid">
            <div className="feature-card">
              <div className="feature-icon-container">
                <img src={IMAGES.securityIcon} alt="Security" className="feature-icon" />
              </div>
              <h3>Real-time Monitoring</h3>
              <p>
                Continuously analyze transactions as they occur with our advanced detection algorithms 
                that identify suspicious patterns immediately.
              </p>
            </div>
            
            <div className="feature-card">
              <div className="feature-icon-container">
                <img src={IMAGES.analyticsIcon} alt="Analytics" className="feature-icon" />
              </div>
              <h3>Advanced Analytics</h3>
              <p>
                Machine learning models trained on millions of transactions to detect even the most 
                sophisticated fraud attempts.
              </p>
            </div>
            
            <div className="feature-card">
              <div className="feature-icon-container">
                <img src={IMAGES.alertIcon} alt="Alerts" className="feature-icon" />
              </div>
              <h3>Instant Alerts</h3>
              <p>
                Get immediate notifications when potential fraud is detected, allowing for quick 
                investigation and response.
              </p>
            </div>
          </div>
        </section>
      )}

      {/* How It Works Section */}
      {activeTab === 'features' && (
        <section className="how-it-works">
          <div className="section-header">
            <h2>How Our System Works</h2>
            <p>The three-step process to secure your financial transactions</p>
          </div>
          <div className="steps-container">
            <div className="step">
              <div className="step-number">1</div>
              <h3>Data Collection</h3>
              <p>Gather transaction data from multiple sources in real-time</p>
            </div>
            <div className="step-arrow">→</div>
            <div className="step">
              <div className="step-number">2</div>
              <h3>AI Analysis</h3>
              <p>Our algorithms evaluate each transaction for suspicious patterns</p>
            </div>
            <div className="step-arrow">→</div>
            <div className="step">
              <div className="step-number">3</div>
              <h3>Alert & Action</h3>
              <p>Immediate notifications with recommended actions for fraud cases</p>
            </div>
          </div>
        </section>
      )}

      {/* Login Section */}
      {activeTab === 'login' && (
        <section className="login-section">
          <div className="login-container">
            <div className="login-card">
              <div className="login-header">
                {/* <img src={IMAGES.logo} alt="Logo" className="login-logo" /> */}
                <h2>Admin Dashboard Login</h2>
                <p>Enter your credentials to access the fraud detection dashboard</p>
              </div>
              
              <form onSubmit={handleSubmit} noValidate>
                <div className="form-group">
                  <label htmlFor="email">Admin Email</label>
                  <input
                    type="email"
                    id="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className={`form-control ${emailError ? 'error' : ''}`}
                    placeholder="admin@example.com"
                    required
                    disabled={isSubmitting}
                  />
                  {emailError && <div className="error-message">{emailError}</div>}
                </div>
                
                <div className="form-group">
                  <label htmlFor="password">Password</label>
                  <div className="password-input-wrapper">
                    <input
                      type={showPassword ? "text" : "password"}
                      id="password"
                      value={password}
                      onChange={(e) => setPassword(e.target.value)}
                      className={`form-control ${passwordError ? 'error' : ''}`}
                      placeholder="••••••••"
                      required
                      disabled={isSubmitting}
                    />
                    <button 
                      type="button"
                      className="password-toggle" 
                      onClick={() => setShowPassword(!showPassword)}
                      tabIndex="-1"
                    >
                      {showPassword ? (
                        <i className="fas fa-eye-slash"></i>
                      ) : (
                        <i className="fas fa-eye"></i>
                      )}
                    </button>
                  </div>
                  {passwordError && <div className="error-message">{passwordError}</div>}
                </div>
                
                <div className="form-options">
                  <div className="remember-me">
                    <input
                      type="checkbox"
                      id="remember"
                      checked={rememberMe}
                      onChange={(e) => setRememberMe(e.target.checked)}
                      disabled={isSubmitting}
                    />
                    <label htmlFor="remember">Remember me</label>
                  </div>
                  <a href="/admin/forgot-password" className="forgot-password">Forgot password?</a>
                </div>
                
                <button 
                  type="submit" 
                  className={`btn btn-primary ${isSubmitting ? 'loading' : ''}`}
                  disabled={isSubmitting}
                >
                  {isSubmitting ? (
                    <>
                      <span className="spinner"></span>
                      Signing In...
                    </>
                  ) : (
                    'Sign In'
                  )}
                </button>
              </form>
            </div>
          </div>
        </section>
      )}

      {/* Footer */}
      <footer className="main-footer">
        <div className="footer-content">
          <div className="footer-brand">
            <img src={IMAGES.logo} alt="Fraud Detection System" className="footer-logo" />
            <div>
              <h3>Financial Fraud Detection System</h3>
              <p>Protecting your financial assets with advanced AI technology</p>
            </div>
          </div>
          
          <div className="footer-links">
            <div className="link-group">
              <h4>Product</h4>
              <a href="/features">Features</a>
              <a href="/pricing">Pricing</a>
              <a href="/demo">Request Demo</a>
            </div>
            
            <div className="link-group">
              <h4>Resources</h4>
              <a href="/documentation">Documentation</a>
              <a href="/blog">Blog</a>
              <a href="/support">Support Center</a>
            </div>
            
            <div className="link-group">
              <h4>Company</h4>
              <a href="/about">About Us</a>
              <a href="/contact">Contact</a>
              <a href="/careers">Careers</a>
            </div>
            
            <div className="link-group">
              <h4>Connect With Us</h4>
              <div className="social-links">
                <a href="https://twitter.com" aria-label="Twitter">
                  <i className="fab fa-twitter"></i>
                </a>
                <a href="https://linkedin.com" aria-label="LinkedIn">
                  <i className="fab fa-linkedin"></i>
                </a>
                <a href="https://facebook.com" aria-label="Facebook">
                  <i className="fab fa-facebook"></i>
                </a>
              </div>
            </div>
          </div>
        </div>
        
        <div className="footer-bottom">
          <p>© {new Date().getFullYear()} Financial Fraud Detection System. All rights reserved.</p>
          <div className="legal-links">
            <a href="/privacy">Privacy Policy</a>
            <span>•</span>
            <a href="/terms">Terms of Service</a>
            <span>•</span>
            <a href="/security">Security</a>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default AdminLogin;