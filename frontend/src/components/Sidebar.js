// src/components/Sidebar/Sidebar.tsx
import React from 'react';
import { 
  FiHome, 
  FiActivity, 
  FiAlertCircle, 
  FiDatabase, 
  FiSettings,
  FiShield,
  FiChevronRight
} from 'react-icons/fi';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import './Sidebar.css';

interface MenuItem {
  id: string;
  path: string;
  icon: React.ReactNode;
  label: string;
  badge?: number;
}

const Sidebar = () => {
  const location = useLocation();
  const navigate = useNavigate();

  const menuItems: MenuItem[] = [
    { 
      id: 'dashboard',
      path: '/dashboard',
      icon: <FiHome size={18} />, 
      label: 'Dashboard' 
    },
    { 
      id: 'analytics',
      path: '/analytics',
      icon: <FiActivity size={18} />, 
      label: 'Analytics' 
    },
    { 
      id: 'alerts',
      path: '/alerts',
      icon: <FiAlertCircle size={18} />, 
      label: 'Alerts', 
      badge: 5 
    },
    { 
      id: 'transactions',
      path: '/transactions',
      icon: <FiDatabase size={18} />, 
      label: 'Transactions' 
    },
  ];

  const isActive = (path: string) => {
    return location.pathname === path || 
           (path !== '/' && location.pathname.startsWith(path));
  };

  const handleSettingsClick = () => {
    navigate('/settings');
  };

  return (
    <div className="sidebar">
      {/* Logo/Brand Section */}
      <div className="sidebar-header">
        <Link to="/dashboard" className="brand-link">
          <div className="brand-icon">
            <FiShield size={24} />
          </div>
          <h2 className="brand-name">FraudShield</h2>
        </Link>
      </div>

      {/* Navigation Menu */}
      <nav className="sidebar-nav">
        <ul className="menu-list">
          {menuItems.map((item) => (
            <li key={item.id}>
              <Link
                to={item.path}
                className={`menu-item ${isActive(item.path) ? 'active' : ''}`}
              >
                <div className="menu-item-content">
                  <span className={`menu-icon ${isActive(item.path) ? 'active' : ''}`}>
                    {item.icon}
                  </span>
                  <span className="menu-label">{item.label}</span>
                </div>
                <div className="menu-item-right">
                  {item.badge && (
                    <span className="menu-badge">
                      {item.badge}
                    </span>
                  )}
                  <FiChevronRight 
                    size={14} 
                    className={`menu-arrow ${isActive(item.path) ? 'active' : ''}`} 
                  />
                </div>
              </Link>
            </li>
          ))}
        </ul>
      </nav>

      {/* User Profile/Footer */}
      <div className="sidebar-footer">
        <div className="user-profile">
          <div className="user-avatar">
            <span className="user-initials">AU</span>
          </div>
          <div className="user-info">
            <p className="user-name">Admin User</p>
            <p className="user-role">Super Admin</p>
          </div>
          <button 
            className="settings-button"
            onClick={handleSettingsClick}
            aria-label="Settings"
          >
            <FiSettings size={16} />
          </button>
        </div>
      </div>
    </div>
  );
};

export default Sidebar;