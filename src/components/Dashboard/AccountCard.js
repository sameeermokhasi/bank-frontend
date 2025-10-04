import React from 'react';
import './AccountCard.css';

const AccountCard = ({ title, accountNumber, balance, type, icon, limit, onViewDetails, onTransfer }) => {
  const formatBalance = (amount) => {
    return new Intl.NumberFormat('en-IN', {
      style: 'currency',
      currency: 'INR',
      minimumFractionDigits: 2
    }).format(amount);
  };

  const getBalanceColor = () => {
    if (type === 'credit') {
      return balance < 0 ? 'negative' : 'positive';
    }
    return 'positive';
  };

  const getAccountTypeColor = () => {
    switch (type) {
      case 'checking':
        return 'var(--primary-green)';
      case 'savings':
        return '#4CAF50';
      case 'credit':
        return '#FF9800';
      default:
        return 'var(--primary-green)';
    }
  };

  return (
    <div className="account-card">
      <div className="account-header">
        <div className="account-icon" style={{ color: getAccountTypeColor() }}>
          {icon}
        </div>
        <div className="account-info">
          <h3 className="account-title">{title}</h3>
          <p className="account-number">{accountNumber}</p>
        </div>
      </div>
      
      <div className="account-balance">
        <span className={`balance-amount ${getBalanceColor()}`}>
          {formatBalance(balance)}
        </span>
        {type === 'credit' && limit && (
          <p className="credit-limit">
            Limit: {formatBalance(limit)}
          </p>
        )}
      </div>
      
      <div className="account-actions">
        <button className="action-btn" onClick={() => onViewDetails && onViewDetails({ title, accountNumber, balance, type })}>View Details</button>
        <button className="action-btn" onClick={() => onTransfer && onTransfer({ title, accountNumber, balance, type })}>Transfer</button>
      </div>
    </div>
  );
};

export default AccountCard;
