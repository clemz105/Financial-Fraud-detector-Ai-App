import React, { useState } from 'react';

const TrainModel = () => {
  const [report, setReport] = useState(null);
  const [loading, setLoading] = useState(false);

  const handleTrain = async () => {
    setLoading(true);
    try {
      const res = await fetch('http://localhost:5000/api/train', {
        method: 'POST',
      });
      const data = await res.json();
      setLoading(false);

      if (data.status === 'success') {
        setReport(data.report);
      } else {
        alert(data.message || 'Training failed');
      }
    } catch (error) {
      setLoading(false);
      alert('Error: ' + error.message);
    }
  };

  return (
    <div className="p-8">
      <h2 className="text-2xl font-bold mb-4">Train Fraud Detection Model</h2>
      <button
        onClick={handleTrain}
        className="px-6 py-2 bg-indigo-600 text-white rounded hover:bg-indigo-700"
        disabled={loading}
      >
        {loading ? 'Training...' : 'Train Model'}
      </button>

      {report && (
        <div className="mt-6">
          <h3 className="text-xl font-semibold mb-2">Classification Report</h3>
          <pre className="bg-gray-100 p-4 rounded overflow-auto max-h-96">
            {JSON.stringify(report, null, 2)}
          </pre>
        </div>
      )}
    </div>
  );
};

export default TrainModel;
