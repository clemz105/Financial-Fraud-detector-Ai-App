// src/components/Analytics/Analytics.js
import React from 'react';
import { FiActivity, FiTrendingUp, FiTrendingDown } from 'react-icons/fi';
import './Analytics.css';

const Analytics = ({ dateRange, onPeriodChange }) => {
  // Mock data - replace with real API calls
  const metrics = [
    { id: 'fraud-rate', title: 'Fraud Detection Rate', value: '98.7%', change: 2.3, trendData: [92, 94, 96, 97, 98, 98.5, 98.7] },
    { id: 'transactions', title: 'Total Transactions', value: '12,456', change: 12, trendData: [5, 10, 8, 12, 7, 15, 6] },
    { id: 'response-time', title: 'Avg Response Time', value: '320ms', change: -1.5, trendData: [300, 290, 310, 305, 315, 320, 320] },
    { id: 'false-positives', title: 'False Positives', value: '24', change: -8, trendData: [30, 28, 27, 25, 26, 25, 24] }
  ];

  const renderMetricCard = (metric) => (
    <div key={metric.id} className="metric-card">
      <div className="metric-header">
        <h3>{metric.title}</h3>
        <span className={`change-indicator ${metric.change >= 0 ? 'positive' : 'negative'}`}>
          {metric.change >= 0 ? <FiTrendingUp /> : <FiTrendingDown />}
          {Math.abs(metric.change)}%
        </span>
      </div>
      <div className="metric-value">{metric.value}</div>
      <div className="trend-chart">
        {metric.trendData.map((value, index) => (
          <div
            key={index}
            className="trend-bar"
            style={{ height: `${Math.min(100, value)}%` }}
          />
        ))}
      </div>
    </div>
  );

  return (
    <div className="analytics-container">
      <div className="analytics-header">
        <div className="title-container">
          <FiActivity size={24} className="title-icon" />
          <h2>Analytics Overview</h2>
        </div>
        <div className="period-selector">
          {['Daily', 'Weekly', 'Monthly'].map((period) => (
            <button
              key={period}
              className={`period-button ${period === 'Weekly' ? 'active' : ''}`}
              onClick={() => onPeriodChange && onPeriodChange(period)}
            >
              {period}
            </button>
          ))}
        </div>
      </div>

      <div className="metrics-grid">
        {metrics.map(renderMetricCard)}
      </div>

      <div className="charts-container">
        <div className="main-chart">
          <h3>Fraud Detection Trend</h3>
          <div className="chart-placeholder">
            <p>Chart visualization will appear here</p>
          </div>
        </div>
        <div className="secondary-chart">
          <h3>Transaction Volume</h3>
          <div className="chart-placeholder">
            <p>Chart visualization will appear here</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Analytics;
