// src/App.js
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { useState } from 'react';
import Home from './pages/Home';
import TrainModel from './pages/TrainModel';
import Analytics from './pages/Analytics/Analytics';
import Alerts from './pages/Alerts/Alerts';
import TransactionModal from './pages/TransactionModal';
import TransactionTable from './pages/TransactionTable';
import AdminLogin from './pages/AdminLogin/Adminlogin';

import './index.css';
import './App.css';

function App() {
  const [isAuthenticated, setIsAuthenticated] = useState(
    // Check localStorage for existing session
    localStorage.getItem('isAuthenticated') === 'true'
  );

  const handleLogin = () => {
    localStorage.setItem('isAuthenticated', 'true');
    setIsAuthenticated(true);
  };

  const handleLogout = () => {
    localStorage.removeItem('isAuthenticated');
    setIsAuthenticated(false);
  };

  const ProtectedRoute = ({ children }) => {
    return isAuthenticated ? children : <Navigate to="/login" replace />;
  };

  // Simple header component for authenticated routes
  const AuthHeader = () => (
    <header className="auth-header">
      <h1>Admin Dashboard</h1>
      <button onClick={handleLogout} className="logout-btn">
        Logout
      </button>
    </header>
  );

  return (
    <Router>
      {isAuthenticated && <AuthHeader />}
      <Routes>
        {/* Public route */}
        <Route 
          path="/login" 
          element={isAuthenticated ? <Navigate to="/" replace /> : <AdminLogin onLogin={handleLogin} />} 
        />
        
        {/* Protected routes */}
        <Route 
          path="/" 
          element={
            <ProtectedRoute>
              <Home />
            </ProtectedRoute>
          } 
        />
        <Route 
          path="/train" 
          element={
            <ProtectedRoute>
              <TrainModel />
            </ProtectedRoute>
          } 
        />
        <Route 
          path="/alerts" 
          element={
            <ProtectedRoute>
              <Alerts />
            </ProtectedRoute>
          } 
        />
        <Route 
          path="/analytics" 
          element={
            <ProtectedRoute>
              <Analytics />
            </ProtectedRoute>
          } 
        />
        <Route 
          path="/transactions" 
          element={
            <ProtectedRoute>
              <TransactionTable />
            </ProtectedRoute>
          } 
        />
        <Route 
          path="/transaction-modal" 
          element={
            <ProtectedRoute>
              <TransactionModal />
            </ProtectedRoute>
          } 
        />
        
        {/* Catch-all route */}
        <Route path="*" element={<Navigate to={isAuthenticated ? "/" : "/login"} replace />} />
      </Routes>
    </Router>
  );
}

export default App;