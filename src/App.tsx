import React, { useState } from 'react';
import TransactionsList from './components/TransactionsList';
import TransactionDetail from './components/TransactionDetail';
import { Transaction } from './types';
import transactionsData from './data/transactions.json';
import './App.css';

const transactions = transactionsData as Transaction[];

function App() {
  const [selectedTx, setSelectedTx] = useState<Transaction | null>(null);

  return (
    <div className="app-shell">
      <div className="phone-frame">
        <div className="phone-screen">
          {selectedTx ? (
            <TransactionDetail
              transaction={selectedTx}
              onBack={() => setSelectedTx(null)}
            />
          ) : (
            <TransactionsList
              transactions={transactions}
              onSelectTransaction={setSelectedTx}
            />
          )}
        </div>
      </div>
    </div>
  );
}

export default App;
