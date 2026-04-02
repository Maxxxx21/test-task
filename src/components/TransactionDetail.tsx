import React from 'react';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faChevronLeft } from '@fortawesome/free-solid-svg-icons';
import { Transaction } from '../types';
import { formatTransactionDate, formatAmount } from '../utils';
import TransactionIcon from './TransactionIcon';
import './TransactionDetail.css';

interface TransactionDetailProps {
  transaction: Transaction;
  onBack: () => void;
}

const TransactionDetail: React.FC<TransactionDetailProps> = ({ transaction: tx, onBack }) => {
  const amountStr = formatAmount(tx.amount, tx.type);
  const dateLabel = formatTransactionDate(tx.date);
  const fullDate = new Date(tx.date).toLocaleDateString('en-US', {
    month: 'numeric',
    day: 'numeric',
    year: '2-digit',
  });
  const fullTime = '12:47'; // Static as in screenshot

  return (
    <div className="td-root">
      {/* Header */}
      <div className="td-header">
        <button className="td-back-btn" onClick={onBack}>
          <FontAwesomeIcon icon={faChevronLeft} className="td-back-icon" />
        </button>
      </div>

      {/* Amount hero */}
      <div className="td-hero">
        <h1 className={`td-amount ${tx.type === 'Payment' ? 'td-amount-positive' : ''}`}>
          {amountStr}
        </h1>
        <p className="td-merchant">{tx.name}</p>
        <p className="td-datetime">{fullDate}, {fullTime}</p>
      </div>

      {/* Status card */}
      <div className="td-card">
        <div className="td-row">
          <span className="td-row-label">
            <strong>Status: </strong>
            {tx.pending ? 'Pending' : 'Approved'}
          </span>
        </div>
        <div className="td-row-sub">
          {tx.type === 'Payment' ? 'Bank Transfer' : 'Card Charge'}
        </div>
        <div className="td-divider" />
        <div className="td-row td-row-total">
          <span>Total</span>
          <span>{amountStr}</span>
        </div>
      </div>

      {/* Details card */}
      <div className="td-card td-details-card">
        <DetailRow label="Type" value={tx.type} />
        <DetailRow label="Name" value={tx.name} />
        <DetailRow label="Description" value={tx.description} />
        <DetailRow label="Date" value={`${fullDate} (${dateLabel})`} />
        <DetailRow label="Status" value={tx.pending ? 'Pending' : 'Approved'} />
        {tx.authorizedUser && (
          <DetailRow label="Authorized User" value={tx.authorizedUser} />
        )}
        {tx.cashbackPercent && (
          <DetailRow label="Cashback" value={`${tx.cashbackPercent}%`} />
        )}
        <DetailRow label="Category" value={tx.category} />
      </div>

      {/* Icon preview */}
      <div className="td-icon-row">
        <TransactionIcon category={tx.category} iconBg={tx.iconBg} size={52} />
        <span className="td-icon-label">{tx.name}</span>
      </div>
    </div>
  );
};

const DetailRow: React.FC<{ label: string; value: string }> = ({ label, value }) => (
  <div className="td-detail-row">
    <span className="td-detail-label">{label}</span>
    <span className="td-detail-value">{value}</span>
  </div>
);

export default TransactionDetail;
