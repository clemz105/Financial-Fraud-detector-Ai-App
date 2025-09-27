
import React, { useState, useEffect } from 'react';
import { 
  FiAlertTriangle, FiActivity, FiCreditCard, FiShield, 
  FiTrendingUp, FiTrendingDown, FiSearch, FiRefreshCw,
  FiPlus, FiBell, FiCheck, FiX, FiBarChart2, FiDownload,
  FiUser, FiMapPin, FiPhone, FiMail, FiCalendar, FiClock
} from 'react-icons/fi';
import { BsGraphUp, BsShieldLock } from 'react-icons/bs';
import './dashboard.css';

const FraudDetectionDashboard = () => {
  // State
  const [transactions, setTransactions] = useState([]);
  const [alerts, setAlerts] = useState([]);
  const [stats, setStats] = useState({
    totalTransactions: 0,
    fraudulentTransactions: 0,
    detectionRate: 0,
    avgResponseTime: 0,
    falsePositives: 0
  });
  const [showTransactionForm, setShowTransactionForm] = useState(false);
  const [transactionForm, setTransactionForm] = useState({
    amount: '',
    accountNumber: '',
    beneficiary: '',
    location: 'Nigeria',
    transactionType: 'transfer'
  });
  const [activeAlert, setActiveAlert] = useState(null);
  const [filters, setFilters] = useState({
    status: 'all',
    riskLevel: 'all',
    transactionType: 'all'
  });
  const [selectedTransaction, setSelectedTransaction] = useState(null);
  const [showTransactionDetails, setShowTransactionDetails] = useState(false);

  // Initialize data with detailed transaction info
  useEffect(() => {
    const loadData = async () => {
      const mockTransactions = [
        {
          id: 'TX-1001',
          amount: 1250000,
          accountNumber: 'ACC-78945',
          beneficiary: 'BEN-001',
          type: 'transfer',
          status: 'approved',
          riskLevel: 'low',
          date: '2023-06-15T09:30:00Z',
          flagged: false,
          senderDetails: {
            name: 'John Adebayo',
            accountType: 'Savings',
            address: '12 Victoria Island, Lagos',
            phone: '+2348012345678',
            email: 'john.adebayo@email.com',
            idVerified: true,
            accountAge: '2 years'
          },
          recipientDetails: {
            name: 'Sarah Johnson',
            accountType: 'Current',
            address: '45 Allen Avenue, Ikeja',
            phone: '+2348098765432',
            email: 'sarah.j@email.com',
            idVerified: true,
            relationship: 'Vendor'
          },
          deviceInfo: {
            ip: '192.168.1.45',
            location: 'Lagos, Nigeria',
            deviceType: 'Mobile (iOS)',
            browser: 'Safari'
          },
          transactionTags: ['regular-customer', 'recurring-payment']
        },
        {
          id: 'TX-1002',
          amount: 875000,
          accountNumber: 'ACC-12378',
          beneficiary: 'BEN-045',
          type: 'withdrawal',
          status: 'rejected',
          riskLevel: 'high',
          date: '2023-06-15T11:45:00Z',
          flagged: true,
          senderDetails: {
            name: 'Michael Okoro',
            accountType: 'Current',
            address: '8 Marina Road, Lagos',
            phone: '+2348055512345',
            email: 'm.okoro@email.com',
            idVerified: true,
            accountAge: '6 months'
          },
          recipientDetails: {
            name: 'Global Imports Ltd',
            accountType: 'Corporate',
            address: 'Shanghai, China',
            phone: '+861058901234',
            email: 'finance@globalimports.cn',
            idVerified: false,
            relationship: 'New beneficiary'
          },
          deviceInfo: {
            ip: '41.210.178.34',
            location: 'Lagos, Nigeria (VPN detected)',
            deviceType: 'Desktop',
            browser: 'Chrome'
          },
          transactionTags: ['high-risk-country', 'first-time-transfer']
        }
      ];

      const mockAlerts = [
        { 
          id: 'AL-1001', 
          transactionId: 'TX-1002', 
          amount: 875000, 
          accountNumber: 'ACC-12378', 
          reason: 'Unusual large withdrawal to high-risk country', 
          riskLevel: 'high', 
          timestamp: '2023-06-15T11:45:00Z', 
          status: 'pending',
          actionRequired: true
        }
      ];

      setTransactions(mockTransactions);
      setAlerts(mockAlerts);
      setStats({
        totalTransactions: 12456,
        fraudulentTransactions: 87,
        detectionRate: 98.7,
        avgResponseTime: 320,
        falsePositives: 1.2
      });
    };

    loadData();
  }, []);

  // Format currency
  const formatCurrency = (amount) => {
    return new Intl.NumberFormat('en-NG', {
      style: 'currency',
      currency: 'NGN',
      minimumFractionDigits: 2
    }).format(amount);
  };

  // Format date
  const formatDate = (dateString) => {
    const options = { year: 'numeric', month: 'short', day: 'numeric', hour: '2-digit', minute: '2-digit' };
    return new Date(dateString).toLocaleDateString('en-US', options);
  };

  // View transaction details
  const viewTransactionDetails = (transaction) => {
    setSelectedTransaction(transaction);
    setShowTransactionDetails(true);
  };

  // Close transaction details
  const closeTransactionDetails = () => {
    setShowTransactionDetails(false);
    setSelectedTransaction(null);
  };

  // Add this function to your component (before the return statement)
const getFraudReason = (transaction) => {
  if (transaction.amount > 500000) return 'Unusually large transaction amount';
  if (transaction.location !== 'Nigeria') return 'Foreign transaction location';
  if (transaction.type === 'withdrawal' && transaction.amount > 300000) return 'Large withdrawal attempt';
  if (transaction.recipientDetails.idVerified === false) return 'Unverified recipient';
  if (transaction.deviceInfo.location.includes('VPN')) return 'VPN usage detected';
  return 'Suspicious transaction pattern';
};

// Also add the detectFraud function if not already present:
const detectFraud = (transaction) => {
  const riskFactors = [];
  
  if (transaction.amount > 500000) riskFactors.push('large_amount');
  if (transaction.location !== 'Nigeria') riskFactors.push('foreign_location');
  if (transaction.type === 'withdrawal' && transaction.amount > 300000) riskFactors.push('large_withdrawal');
  if (transaction.recipientDetails.idVerified === false) riskFactors.push('unverified_recipient');
  if (transaction.deviceInfo.location.includes('VPN')) riskFactors.push('vpn_usage');
  
  return riskFactors.length > 0;
};
  // Render the dashboard
  return (
    <div className="fraud-dashboard">
      {/* Sidebar would be here */}
      
      <main className="dashboard-content">
        {/* Header */}
        <header className="dashboard-header">
          <div className="header-title">
            <BsShieldLock className="header-icon" />
            <h1>Advanced Fraud Detection System</h1>
            <span className="model-status">
              <span className="status-indicator active"></span>
              AI Model Active (v2.4.1)
            </span>
          </div>
          
          <div className="header-controls">
            <div className="search-container">
              <FiSearch className="search-icon" />
              <input 
                type="text" 
                placeholder="Search transactions, accounts..." 
                className="search-input"
              />
            </div>
            
            <button className="refresh-button">
              <FiRefreshCw />
              Refresh Data
            </button>
            
            <div className="notifications">
              <FiBell />
              {alerts.length > 0 && (
                <span className="notification-badge">{alerts.length}</span>
              )}
            </div>
          </div>
        </header>

        {/* Main Content */}
        <div className="dashboard-main">
          {/* Stats Overview */}
          <section className="stats-overview">
            {/* ... (same stats overview as before) ... */}
          </section>

          {/* Transaction Monitoring Table */}
          <section className="transaction-monitoring">
            <div className="section-header">
              <h2>
                <FiBarChart2 />
                <span>Transaction Monitoring</span>
              </h2>
              
              <div className="table-filters">
                {/* ... (same filters as before) ... */}
              </div>
            </div>
            
            <div className="table-container">
              <table>
                <thead>
                  <tr>
                    <th>ID</th>
                    <th>Account</th>
                    <th>Amount</th>
                    <th>Type</th>
                    <th>Date/Time</th>
                    <th>Status</th>
                    <th>Risk</th>
                    <th>Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {transactions.map(tx => (
                    <tr key={tx.id} className={tx.flagged ? 'flagged' : ''}>
                      <td>{tx.id}</td>
                      <td>{tx.accountNumber}</td>
                      <td>{formatCurrency(tx.amount)}</td>
                      <td className={`type-${tx.type}`}>{tx.type}</td>
                      <td>{formatDate(tx.date)}</td>
                      <td>
                        <span className={`status ${tx.status}`}>
                          {tx.status}
                        </span>
                      </td>
                      <td>
                        <span className={`risk ${tx.riskLevel}`}>
                          {tx.riskLevel}
                        </span>
                      </td>
                      <td>
                        <button 
                          className="action-button small"
                          onClick={() => viewTransactionDetails(tx)}
                        >
                          View Details
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </section>
        </div>
      </main>

      {/* Transaction Details Modal */}
      {showTransactionDetails && selectedTransaction && (
        <div className="transaction-details-modal">
          <div className="modal-content">
            <div className="modal-header">
              <h2>Transaction Details</h2>
              <button 
                className="close-modal"
                onClick={closeTransactionDetails}
              >
                <FiX />
              </button>
            </div>
            
            <div className="modal-body">
              <div className="transaction-overview">
                <div className="overview-card">
                  <h3>Transaction Information</h3>
                  <div className="info-grid">
                    <div className="info-item">
                      <span className="label">Transaction ID:</span>
                      <span className="value">{selectedTransaction.id}</span>
                    </div>
                    <div className="info-item">
                      <span className="label">Amount:</span>
                      <span className="value">{formatCurrency(selectedTransaction.amount)}</span>
                    </div>
                    <div className="info-item">
                      <span className="label">Type:</span>
                      <span className="value">{selectedTransaction.type}</span>
                    </div>
                    <div className="info-item">
                      <span className="label">Date/Time:</span>
                      <span className="value">{formatDate(selectedTransaction.date)}</span>
                    </div>
                    <div className="info-item">
                      <span className="label">Status:</span>
                      <span className={`value status ${selectedTransaction.status}`}>
                        {selectedTransaction.status}
                      </span>
                    </div>
                    <div className="info-item">
                      <span className="label">Risk Level:</span>
                      <span className={`value risk ${selectedTransaction.riskLevel}`}>
                        {selectedTransaction.riskLevel}
                      </span>
                    </div>
                  </div>
                </div>
                
                <div className="parties-section">
                  <div className="party-card sender">
                    <h3>
                      <FiUser />
                      <span>Sender Details</span>
                    </h3>
                    <div className="party-details">
                      <div className="detail-item">
                        <span className="label">Name:</span>
                        <span className="value">{selectedTransaction.senderDetails.name}</span>
                      </div>
                      <div className="detail-item">
                        <span className="label">Account Number:</span>
                        <span className="value">{selectedTransaction.accountNumber}</span>
                      </div>
                      <div className="detail-item">
                        <span className="label">Account Type:</span>
                        <span className="value">{selectedTransaction.senderDetails.accountType}</span>
                      </div>
                      <div className="detail-item">
                        <span className="label">Address:</span>
                        <span className="value">
                          <FiMapPin />
                          {selectedTransaction.senderDetails.address}
                        </span>
                      </div>
                      <div className="detail-item">
                        <span className="label">Phone:</span>
                        <span className="value">
                          <FiPhone />
                          {selectedTransaction.senderDetails.phone}
                        </span>
                      </div>
                      <div className="detail-item">
                        <span className="label">Email:</span>
                        <span className="value">
                          <FiMail />
                          {selectedTransaction.senderDetails.email}
                        </span>
                      </div>
                      <div className="detail-item">
                        <span className="label">ID Verified:</span>
                        <span className={`value ${selectedTransaction.senderDetails.idVerified ? 'verified' : 'unverified'}`}>
                          {selectedTransaction.senderDetails.idVerified ? 'Yes' : 'No'}
                        </span>
                      </div>
                      <div className="detail-item">
                        <span className="label">Account Age:</span>
                        <span className="value">
                          <FiCalendar />
                          {selectedTransaction.senderDetails.accountAge}
                        </span>
                      </div>
                    </div>
                  </div>
                  
                  <div className="party-card recipient">
                    <h3>
                      <FiUser />
                      <span>Recipient Details</span>
                    </h3>
                    <div className="party-details">
                      <div className="detail-item">
                        <span className="label">Name:</span>
                        <span className="value">{selectedTransaction.recipientDetails.name}</span>
                      </div>
                      <div className="detail-item">
                        <span className="label">Beneficiary ID:</span>
                        <span className="value">{selectedTransaction.beneficiary}</span>
                      </div>
                      <div className="detail-item">
                        <span className="label">Account Type:</span>
                        <span className="value">{selectedTransaction.recipientDetails.accountType}</span>
                      </div>
                      <div className="detail-item">
                        <span className="label">Address:</span>
                        <span className="value">
                          <FiMapPin />
                          {selectedTransaction.recipientDetails.address}
                        </span>
                      </div>
                      <div className="detail-item">
                        <span className="label">Phone:</span>
                        <span className="value">
                          <FiPhone />
                          {selectedTransaction.recipientDetails.phone}
                        </span>
                      </div>
                      <div className="detail-item">
                        <span className="label">Email:</span>
                        <span className="value">
                          <FiMail />
                          {selectedTransaction.recipientDetails.email}
                        </span>
                      </div>
                      <div className="detail-item">
                        <span className="label">ID Verified:</span>
                        <span className={`value ${selectedTransaction.recipientDetails.idVerified ? 'verified' : 'unverified'}`}>
                          {selectedTransaction.recipientDetails.idVerified ? 'Yes' : 'No'}
                        </span>
                      </div>
                      <div className="detail-item">
                        <span className="label">Relationship:</span>
                        <span className="value">{selectedTransaction.recipientDetails.relationship}</span>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
              
              <div className="technical-details">
                <div className="detail-card">
                  <h3>
                    <FiShield />
                    <span>Device & Network Information</span>
                  </h3>
                  <div className="info-grid">
                    <div className="info-item">
                      <span className="label">IP Address:</span>
                      <span className="value">{selectedTransaction.deviceInfo.ip}</span>
                    </div>
                    <div className="info-item">
                      <span className="label">Location:</span>
                      <span className="value">{selectedTransaction.deviceInfo.location}</span>
                    </div>
                    <div className="info-item">
                      <span className="label">Device Type:</span>
                      <span className="value">{selectedTransaction.deviceInfo.deviceType}</span>
                    </div>
                    <div className="info-item">
                      <span className="label">Browser:</span>
                      <span className="value">{selectedTransaction.deviceInfo.browser}</span>
                    </div>
                  </div>
                </div>
                
                <div className="detail-card">
                  <h3>
                    <FiActivity />
                    <span>Transaction Metadata</span>
                  </h3>
                  <div className="tags-container">
                    {selectedTransaction.transactionTags.map((tag, index) => (
                      <span key={index} className="tag">{tag}</span>
                    ))}
                  </div>
                </div>
              </div>
              
              {selectedTransaction.flagged && (
                <div className="fraud-alert-details">
                  <h3>
                    <FiAlertTriangle />
                    <span>Fraud Alert Details</span>
                  </h3>
                  <div className="alert-content">
                    <div className="alert-message">
                      <strong>Reason:</strong> {getFraudReason(selectedTransaction)}
                    </div>
                    <div className="alert-actions">
                      <button className="action-button secondary">
                        Mark as False Positive
                      </button>
                      <button className="action-button danger">
                        Confirm Fraud
                      </button>
                      <button className="action-button primary">
                        Freeze Account
                      </button>
                    </div>
                  </div>
                </div>
              )}
            </div>
            
            <div className="modal-footer">
              <button 
                className="action-button secondary"
                onClick={closeTransactionDetails}
              >
                Close
              </button>
              <button className="action-button">
                <FiDownload />
                <span>Export Details</span>
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default FraudDetectionDashboard;