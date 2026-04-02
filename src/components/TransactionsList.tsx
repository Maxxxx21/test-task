import React, { useMemo } from 'react';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faChevronRight, faCheck } from '@fortawesome/free-solid-svg-icons';
import { Transaction } from '../types';
import {
  calculateTodayPoints,
  formatPoints,
  formatTransactionDate,
  formatAmount,
  generateCardBalance,
} from '../utils';
import TransactionIcon from './TransactionIcon';
import './TransactionsList.css';

interface TransactionsListProps {
  transactions: Transaction[];
  onSelectTransaction: (tx: Transaction) => void;
}

const CARD_LIMIT = 1500;
const cardBalance = generateCardBalance();

const TransactionsList: React.FC<TransactionsListProps> = ({ transactions, onSelectTransaction }) => {
  const available = CARD_LIMIT - cardBalance;
  const todayPoints = useMemo(() => calculateTodayPoints(), []);
  const pointsDisplay = formatPoints(todayPoints);

  return (
    <div className="tl-root">
      {/* Top Cards */}
      <div className="tl-top-grid">
        <div className="tl-card tl-balance-card">
          <p className="tl-label">Card Balance</p>
          <h2 className="tl-balance">${cardBalance.toFixed(2)}</h2>
          <p className="tl-available">${available.toFixed(2)} Available</p>
        </div>
        <div className="tl-card tl-nopayment-card">
          <p className="tl-nopayment-title">No Payment Due</p>
          <p className="tl-nopayment-sub">You've paid your balance.</p>
          <div className="tl-check-circle">
            <FontAwesomeIcon icon={faCheck} className="tl-check-icon" />
          </div>
        </div>
        <div className="tl-card tl-points-card">
          <p className="tl-label">Daily Points</p>
          <h2 className="tl-points">{pointsDisplay}</h2>
        </div>
      </div>

      {/* Transactions */}
      <div className="tl-section">
        <h3 className="tl-section-title">Latest Transactions</h3>
        <div className="tl-list">
          {transactions.slice(0, 10).map((tx) => {
            const dateLabel = formatTransactionDate(tx.date);
            const amountStr = formatAmount(tx.amount, tx.type);
            const isPayment = tx.type === 'Payment';

            return (
              <div
                key={tx.id}
                className="tl-item"
                onClick={() => onSelectTransaction(tx)}
              >
                <TransactionIcon category={tx.category} iconBg={tx.iconBg} />
                <div className="tl-item-content">
                  <div className="tl-item-row">
                    <span className="tl-item-name">{tx.name}</span>
                    <span className={`tl-item-amount ${isPayment ? 'tl-amount-positive' : ''}`}>
                      {amountStr}
                    </span>
                  </div>
                  <div className="tl-item-row tl-item-sub-row">
                    <span className="tl-item-desc">
                      {tx.pending && <span className="tl-pending">Pending · </span>}
                      {tx.description}
                    </span>
                    {tx.cashbackPercent && (
                      <span className="tl-cashback">{tx.cashbackPercent}%</span>
                    )}
                  </div>
                  <span className="tl-item-date">
                    {tx.authorizedUser && `${tx.authorizedUser} – `}{dateLabel}
                  </span>
                </div>
                <FontAwesomeIcon icon={faChevronRight} className="tl-chevron" />
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
};

export default TransactionsList;
