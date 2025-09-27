// src/components/TransactionTable.js
import React, { useEffect, useState } from 'react';

const TransactionTable = () => {
  const [transactions, setTransactions] = useState([]);

  const fetchTransactions = async () => {
    const res = await fetch('http://localhost:5000/transactions');
    const data = await res.json();
    setTransactions(data);
  };

  useEffect(() => {
    fetchTransactions();
  }, []);

  return (
    <div className="bg-white shadow-md rounded p-4 overflow-x-auto">
      <h2 className="text-xl font-semibold mb-2">Transactions</h2>
      <table className="min-w-full text-sm text-left">
        <thead>
          <tr>
            <th className="py-2 px-4">Amount</th>
            <th className="py-2 px-4">Origin Balance</th>
            <th className="py-2 px-4">New Origin Balance</th>
            <th className="py-2 px-4">Destination Balance</th>
            <th className="py-2 px-4">Is Fraud</th>
          </tr>
        </thead>
        <tbody>
          {transactions.map((tx, index) => (
            <tr key={index} className="hover:bg-gray-100">
              <td className="py-2 px-4">{tx.amount}</td>
              <td className="py-2 px-4">{tx.oldbalanceOrg}</td>
              <td className="py-2 px-4">{tx.newbalanceOrig}</td>
              <td className="py-2 px-4">{tx.oldbalanceDest}</td>
              <td className="py-2 px-4 text-red-600 font-bold">
                {tx.isFraud ? 'Yes' : 'No'}
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default TransactionTable;