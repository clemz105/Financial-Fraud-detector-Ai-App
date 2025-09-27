// src/components/ModelHealthIndicator.js
import React from 'react';
import { FiCheckCircle, FiAlertCircle, FiClock } from 'react-icons/fi';

const ModelHealthIndicator = ({ status = 'healthy' }) => {
  const getStatusDetails = () => {
    switch (status) {
      case 'healthy':
        return {
          icon: <FiCheckCircle className="text-green-500" />,
          text: 'System Normal',
          color: 'text-green-500'
        };
      case 'degraded':
        return {
          icon: <FiAlertCircle className="text-yellow-500" />,
          text: 'Degraded',
          color: 'text-yellow-500'
        };
      case 'down':
        return {
          icon: <FiAlertCircle className="text-red-500" />,
          text: 'System Down',
          color: 'text-red-500'
        };
      case 'updating':
        return {
          icon: <FiClock className="text-blue-500" />,
          text: 'Updating',
          color: 'text-blue-500'
        };
      default:
        return {
          icon: <FiCheckCircle className="text-green-500" />,
          text: 'System Normal',
          color: 'text-green-500'
        };
    }
  };

  const statusDetails = getStatusDetails();

  return (
    <div className={`flex items-center text-sm ${statusDetails.color}`}>
      {statusDetails.icon}
      <span className="ml-1">{statusDetails.text}</span>
    </div>
  );
};

export default ModelHealthIndicator;