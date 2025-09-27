// src/components/AlertCard.js
import React from 'react';
import { AlertTriangle } from 'lucide-react';

const AlertCard = () => {
  return (
    <div>
      <div>
        <AlertTriangle />
        <p>Real-time fraud alerts will appear here once prediction API is triggered.</p>
      </div>
    </div>
  );
};

export default AlertCard;