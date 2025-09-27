import React, { useState, useEffect } from 'react';
import { 
  FiPlus, FiSettings, FiBell, FiUser, FiFilter,
  FiSearch, FiDownload, FiRefreshCw, FiAlertTriangle,
  FiDatabase, FiCalendar, FiChevronDown, FiMenu, FiX, FiInfo
} from 'react-icons/fi';
import TransactionTable from '../../pages/TransactionTable';
import Charts from '../Charts';
import AlertCard from '../AlertCard';
import TransactionModal from '../../pages/TransactionModal';
import Sidebar from '../Sidebar';
import DateRangePicker from '../DateRangePicker';
import ModelHealthIndicator from '../ModelHealthIndicator';
import "./dashboard.css";
import aiBackground from '../../assets/ai-background.jpg';

const Dashboard = () => {
  // State management
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [activeTab, setActiveTab] = useState('dashboard');
  const [dateRange, setDateRange] = useState({
    startDate: new Date(new Date().setDate(new Date().getDate() - 7)),
    endDate: new Date()
  });
  const [isRefreshing, setIsRefreshing] = useState(false);
  const [activeFilters, setActiveFilters] = useState({
    status: 'all',
    riskLevel: 'all'
  });
  const [mobileOpen, setMobileOpen] = useState(false);
  const [transactionId, setTransactionId] = useState('');
  const [transactionDetails, setTransactionDetails] = useState(null);
  const [isFetching, setIsFetching] = useState(false);
  const [error, setError] = useState(null);

  // Mock data
  const [dashboardData, setDashboardData] = useState({
    totalTransactions: 12456,
    fraudRate: 98.7,
    responseTime: 320,
    alerts: [
      { id: 1, type: 'suspicious', amount: 1250, location: 'Unusual Location', time: '2 mins ago' },
      { id: 2, type: 'high-risk', amount: 8750, location: 'Foreign Country', time: '15 mins ago' },
      { id: 3, type: 'velocity', amount: 4200, location: 'Multiple Locations', time: '32 mins ago' }
    ]
  });

  // Mock function to fetch transaction details
  const fetchTransactionDetails = async (id) => {
    setIsFetching(true);
    setError(null);
    try {
      // Simulate API call
      await new Promise(resolve => setTimeout(resolve, 800));
      
      // Mock data - in a real app, this would come from an API
      const mockTransactions = {
        '12345': {
          id: '12345',
          amount: 1250.50,
          date: '2023-05-15T14:30:00Z',
          status: 'Completed',
          riskLevel: 'Medium',
          merchant: 'Amazon Inc.',
          customer: 'John Smith',
          location: 'New York, USA',
          paymentMethod: 'Credit Card',
          items: [
            { name: 'Wireless Headphones', price: 199.99, quantity: 2 },
            { name: 'Smart Watch', price: 249.99, quantity: 1 },
            { name: 'USB Cable', price: 15.99, quantity: 3 }
          ],
          suspiciousActivities: [
            'Multiple high-value purchases in short time',
            'Shipping address differs from billing'
          ]
        },
        '67890': {
          id: '67890',
          amount: 8750.00,
          date: '2023-05-16T09:15:00Z',
          status: 'Flagged',
          riskLevel: 'High',
          merchant: 'Global Electronics',
          customer: 'Maria Garcia',
          location: 'Calabar, Nigeria',
          paymentMethod: 'Bank Transfer',
          items: [
            { name: 'Laptop', price: 1299.99, quantity: 3 },
            { name: 'Tablet', price: 499.99, quantity: 4 }
          ],
          suspiciousActivities: [
            'Unusual purchase pattern for customer',
            'High value transaction from new device'
          ]
        }
      };
      
      if (mockTransactions[id]) {
        setTransactionDetails(mockTransactions[id]);
      } else {
        throw new Error('Transaction not found');
      }
    } catch (err) {
      setError(err.message);
      setTransactionDetails(null);
    } finally {
      setIsFetching(false);
    }
  };

  // Handle transaction ID search
  const handleTransactionIdSearch = (e) => {
    e.preventDefault();
    if (transactionId.trim()) {
      fetchTransactionDetails(transactionId.trim());
    }
  };

  // Clear transaction details when ID is cleared
  useEffect(() => {
    if (!transactionId.trim()) {
      setTransactionDetails(null);
      setError(null);
    }
  }, [transactionId]);

  // Event handlers
  const handleAddTransaction = () => setIsModalOpen(true);
  
  const handleSearch = (e) => setSearchQuery(e.target.value);
  
  const handleRefresh = () => {
    setIsRefreshing(true);
    setTimeout(() => {
      setDashboardData(prev => ({
        ...prev,
        totalTransactions: prev.totalTransactions + 100,
        fraudRate: Math.min(99.9, prev.fraudRate + 0.1)
      }));
      setIsRefreshing(false);
    }, 1500);
  };

  const handleDateChange = (range) => setDateRange(range);

  const handleFilterChange = (filterType, value) => {
    setActiveFilters(prev => ({
      ...prev,
      [filterType]: value
    }));
  };

  return (
    <div className="dashboard-container">
      <div className="ai-background" style={{ 
        backgroundImage: `url(${aiBackground})`,
        position: 'fixed',
        top: 0,
        left: 0,
        width: '100%',
        height: '100%',
        backgroundSize: 'contain',
        backgroundPosition: 'center',
        backgroundRepeat: 'no-repeat',
        opacity: 0.3,
        zIndex: -1,
        filter: 'blur(0.5px) brightness(0.85)'
      }}>
        <div className="ai-background-overlay" style={{
          position: 'absolute',
          top: 0,
          left: 0,
          width: '100%',
          height: '100%',
          background: 'rgba(10, 25, 50, 0.4)'
        }}></div>
      </div>

      {/* Mobile menu button */}
      <button
        className="mobile-menu-button"
        onClick={() => setMobileOpen(true)}
      >
        <FiMenu size={20} />
      </button>

      {/* Sidebar with mobile support */}
      <Sidebar 
        activeTab={activeTab} 
        setActiveTab={setActiveTab}
        mobileOpen={mobileOpen}
        setMobileOpen={setMobileOpen}
      />

      {/* Main Content Area */}
      <div className="main-content">
        {/* Top Navigation Bar */}
        <header className="dashboard-header">
          <div className="header-container">
            <div className="header-left">
              <h1 className="dashboard-title">
                <span className="title-text">
                  Financial Fraud Detection System
                </span>
              </h1>
              <ModelHealthIndicator status="healthy" />
            </div>

            <div className="header-right">
              <div className="date-picker-container">
                <DateRangePicker range={dateRange} onChange={handleDateChange} />
              </div>
              
              <div className="search-container">
                <FiSearch className="search-icon" />
                <input
                  type="text"
                  placeholder="Search transactions..."
                  className="search-input"
                  value={searchQuery}
                  onChange={handleSearch}
                />
              </div>

              <button 
                onClick={handleRefresh}
                className={`refresh-button ${isRefreshing ? 'refresh-spinner' : ''}`}
                disabled={isRefreshing}
              >
                <FiRefreshCw size={18} />
              </button>

              <button className="notification-button">
                <FiBell size={18} />
                <span className="notification-badge"></span>
              </button>

              <div className="user-profile">
                {/* User profile content */}
              </div>
            </div>
          </div>
        </header>

        {/* Transaction ID Search Section */}
        <div className="transaction-id-search">
          <form onSubmit={handleTransactionIdSearch} className="transaction-id-form">
            <div className="form-group">
              <label htmlFor="transactionId">
                <FiInfo className="input-icon" />
                Transaction ID 
              </label>
              <div className="input-group">
                <input
                  type="text"
                  id="transactionId"
                  placeholder="Enter transaction ID (e.g. 12345)"
                  value={transactionId}
                  onChange={(e) => setTransactionId(e.target.value)}
                  className="transaction-id-input"
                />
                <button 
                  type="submit" 
                  className="lookup-button"
                  disabled={!transactionId.trim() || isFetching}
                >
                  {isFetching ? 'Searching...' : 'Search'}
                </button>
              </div>
            </div>
          </form>

          {/* Transaction Details Display */}
          {isFetching && (
            <div className="transaction-details-loading">
              <div className="loading-spinner"></div>
              <p>Fetching transaction details...</p>
            </div>
          )}

          {error && (
            <div className="transaction-details-error">
              <FiAlertTriangle className="error-icon" />
              <p>{error}</p>
            </div>
          )}

          {transactionDetails && !isFetching && (
            <div className="transaction-details-card">
              <div className="details-header">
                <h3>Transaction Details</h3>
                <span className={`status-badge ${transactionDetails.status.toLowerCase()}`}>
                  {transactionDetails.status}
                </span>
                <span className={`risk-badge ${transactionDetails.riskLevel.toLowerCase()}`}>
                  {transactionDetails.riskLevel} Risk
                </span>
              </div>

              <div className="details-grid">
                <div className="details-section">
                  <h4>Overview</h4>
                  <div className="detail-row">
                    <span className="detail-label">Transaction ID:</span>
                    <span className="detail-value">{transactionDetails.id}</span>
                  </div>
                  <div className="detail-row">
                    <span className="detail-label">Amount:</span>
                    <span className="detail-value">₦{transactionDetails.amount.toFixed(2)}</span>
                  </div>
                  <div className="detail-row">
                    <span className="detail-label">Date:</span>
                    <span className="detail-value">
                      {new Date(transactionDetails.date).toLocaleString()}
                    </span>
                  </div>
                  <div className="detail-row">
                    <span className="detail-label">Merchant:</span>
                    <span className="detail-value">{transactionDetails.merchant}</span>
                  </div>
                  <div className="detail-row">
                    <span className="detail-label">Customer:</span>
                    <span className="detail-value">{transactionDetails.customer}</span>
                  </div>
                  <div className="detail-row">
                    <span className="detail-label">Location:</span>
                    <span className="detail-value">{transactionDetails.location}</span>
                  </div>
                  <div className="detail-row">
                    <span className="detail-label">Payment Method:</span>
                    <span className="detail-value">{transactionDetails.paymentMethod}</span>
                  </div>
                </div>

                <div className="details-section">
                  <h4>Items Purchased</h4>
                  <div className="items-list">
                    {transactionDetails.items.map((item, index) => (
                      <div key={index} className="item-row">
                        <span className="item-name">{item.name}</span>
                        <span className="item-quantity">x{item.quantity}</span>
                        <span className="item-price">₦{item.price.toFixed(2)}</span>
                      </div>
                    ))}
                  </div>
                </div>

                {transactionDetails.suspiciousActivities && transactionDetails.suspiciousActivities.length > 0 && (
                  <div className="details-section">
                    <h4>Suspicious Activities</h4>
                    <ul className="suspicious-activities">
                      {transactionDetails.suspiciousActivities.map((activity, index) => (
                        <li key={index} className="activity-item">
                          <FiAlertTriangle className="activity-icon" />
                          {activity}
                        </li>
                      ))}
                    </ul>
                  </div>
                )}
              </div>
            </div>
          )}
        </div>

        {/* Main Content */}
        <main className="dashboard-main">
          {/* Dashboard Overview Section */}
          {activeTab === 'dashboard' && (
            <>
              <div className="stats-grid">
                <StatCard 
                  title="Total Transactions" 
                  value={dashboardData.totalTransactions.toLocaleString()} 
                  change="+12%"
                  isPositive={true}
                  icon="📊"
                  trendData={[5, 10, 8, 12, 7, 15, 6]}
                />
                <AlertCard 
                  title="Fraud Detected" 
                  value="87" 
                  change="+5 cases"
                  severity="high"
                />
                <StatCard 
                  title="Detection Rate" 
                  value={`${dashboardData.fraudRate}%`} 
                  change="+2.3%"
                  isPositive={true}
                  icon="🔍"
                  trendData={[92, 94, 96, 97, 98, 98.5, 98.7]}
                />
                <StatCard 
                  title="Avg. Response" 
                  value={`${dashboardData.responseTime}ms`} 
                  change="+15ms"
                  isPositive={false}
                  icon="⏱️"
                  trendData={[300, 290, 310, 305, 315, 320, 320]}
                />
              </div>

              <div className="content-grid">
                <div className="analysis-card">
                  <div className="analysis-header">
                    <h3>Transaction Analysis</h3>
                    <div className="period-selector">
                      {['Daily', 'Weekly', 'Monthly'].map((period) => (
                        <button 
                          key={period}
                          className={`period-button ${
                            period === 'Weekly' ? 'active' : ''
                          }`}
                        >
                          {period}
                        </button>
                      ))}
                    </div>
                  </div>
                  <Charts />
                </div>
                
                <div className="alerts-card">
                  <div className="alerts-header">
                    <h3>Recent Alerts</h3>
                    <button className="view-all-button">
                      View All
                    </button>
                  </div>
                  <div className="alerts-list">
                    {dashboardData.alerts.map(alert => (
                      <AlertItem key={alert.id} alert={alert} />
                    ))}
                  </div>
                </div>
              </div>
            </>
          )}

          {/* Transactions Section */}
          <div className="transactions-card">
            <div className="transactions-header">
              <h2>
                <FiDatabase className="transactions-icon" />
                Transaction Records
              </h2>
              <div className="transactions-controls">
                <select 
                  className="filter-select"
                  value={activeFilters.status}
                  onChange={(e) => handleFilterChange('status', e.target.value)}
                >
                  <option value="all">All Statuses</option>
                  <option value="approved">Approved</option>
                  <option value="pending">Pending</option>
                  <option value="rejected">Rejected</option>
                </select>
                
                <select 
                  className="filter-select"
                  value={activeFilters.riskLevel}
                  onChange={(e) => handleFilterChange('riskLevel', e.target.value)}
                >
                  <option value="all">All Risk Levels</option>
                  <option value="low">Low Risk</option>
                  <option value="medium">Medium Risk</option>
                  <option value="high">High Risk</option>
                </select>
                
                <button className="export-button">
                  <FiDownload size={14} />
                  <span>Export</span>
                </button>
                
                <button 
                  onClick={handleAddTransaction}
                  className="add-transaction-button"
                >
                  <FiPlus size={14} />
                  <span>New Transaction</span>
                </button>
              </div>
            </div>
            <div className="table-container">
              <TransactionTable 
                searchQuery={searchQuery} 
                filters={activeFilters}
                dateRange={dateRange}
              />
            </div>
          </div>
        </main>
      </div>

      <TransactionModal isOpen={isModalOpen} onClose={() => setIsModalOpen(false)} />
    </div>
  );
};

// StatCard Component
const StatCard = ({ title, value, change, isPositive, icon, trendData }) => (
  <div className="stat-card">
    <div className="stat-header">
      <div>
        <h3>{title}</h3>
        <p>{value}</p>
      </div>
      <span className="stat-icon">{icon}</span>
    </div>
    <div className="stat-footer">
      <p className={`change-indicator ${isPositive ? 'positive' : 'negative'}`}>
        {change} {isPositive ? '↑' : '↓'}
      </p>
      <div className="trend-indicator">
        {trendData && trendData.map((value, i) => (
          <div 
            key={i}
            className="trend-bar"
            style={{ height: `${Math.min(100, value * 0.8)}%` }}
          />
        ))}
      </div>
    </div>
  </div>
);

// AlertItem Component
const AlertItem = ({ alert }) => {
  const getAlertClass = () => {
    switch(alert.type) {
      case 'suspicious': return 'suspicious-alert';
      case 'high-risk': return 'high-risk-alert';
      default: return 'velocity-alert';
    }
  };

  return (
    <div className={`alert-item ${getAlertClass()}`}>
      <div className="alert-header">
        <span className="alert-type">{alert.type.replace('-', ' ')}</span>
        <span className="alert-time">{alert.time}</span>
      </div>
      <p className="alert-details">
        ₦{alert.amount.toLocaleString()} at {alert.location}
      </p>
      <div className="alert-actions">
        <button className="review-button">
          Review
        </button>
      </div>
    </div>
  );
};


export default Dashboard;