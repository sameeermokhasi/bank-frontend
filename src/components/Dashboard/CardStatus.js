import React, { useState } from 'react';
import { FaCreditCard, FaLock, FaUnlock, FaEye, FaEyeSlash, FaDownload, FaHistory } from 'react-icons/fa';
import { cardStatus } from '../../data/transactions';
import './CardStatus.css';

const CardStatus = () => {
  const [showCardNumbers, setShowCardNumbers] = useState(false);

  const formatAmount = (amount) => {
    return new Intl.NumberFormat('en-IN', {
      style: 'currency',
      currency: 'INR',
      minimumFractionDigits: 2
    }).format(amount);
  };

  const formatDate = (dateString) => {
    return new Date(dateString).toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'short',
      day: 'numeric'
    });
  };

  const maskCardNumber = (number) => {
    return showCardNumbers ? number : '**** **** **** ' + number.slice(-4);
  };

  const handleBlockCard = (cardType) => {
    alert(`${cardType} card has been blocked successfully.`);
  };

  const downloadCardStatement = (cardType) => {
    const lines = [
      `Card: ${cardType}`,
      `Status: ${cardStatus[cardType.toLowerCase()].status}`,
      cardType === 'Credit' ? `Available Credit: ${formatAmount(cardStatus.credit.availableCredit)}` : `Last Used: ${formatDate(cardStatus.debit.lastUsed)}`
    ];
    const blob = new Blob([lines.join('\n')], { type: 'text/plain;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `${cardType.toLowerCase()}_card_statement.txt`;
    a.click();
    URL.revokeObjectURL(url);
  };

  const handleUnblockCard = (cardType) => {
    alert(`${cardType} card has been unblocked successfully.`);
  };

  return (
    <div className="card-status-container">
      {/* Card Overview */}
      <div className="card-overview">
        <div className="overview-card">
          <div className="overview-icon">
            <FaCreditCard />
          </div>
          <div className="overview-content">
            <h3>Total Cards</h3>
            <p className="overview-number">2</p>
            <span className="overview-label">Active Cards</span>
          </div>
        </div>

        <div className="overview-card">
          <div className="overview-icon">
            <FaLock />
          </div>
          <div className="overview-content">
            <h3>Security Status</h3>
            <p className="overview-number">Secure</p>
            <span className="overview-label">All Cards Active</span>
          </div>
        </div>

        <div className="overview-card">
          <div className="overview-icon">
            <FaHistory />
          </div>
          <div className="overview-content">
            <h3>Last Used</h3>
            <p className="overview-number">{formatDate(cardStatus.debit.lastUsed)}</p>
            <span className="overview-label">Debit Card</span>
          </div>
        </div>
      </div>

      {/* Card Details */}
      <div className="card-details">
        <div className="section-header">
          <h2 className="section-title">Card Management</h2>
          <button 
            className="toggle-btn"
            onClick={() => setShowCardNumbers(!showCardNumbers)}
          >
            {showCardNumbers ? <FaEyeSlash /> : <FaEye />}
            {showCardNumbers ? 'Hide' : 'Show'} Numbers
          </button>
        </div>

        <div className="cards-grid">
          {/* Debit Card */}
          <div className="card-item">
            <div className="card-header">
              <div className="card-type">
                <FaCreditCard className="card-icon debit" />
                <span>Debit Card</span>
              </div>
              <span className={`status-badge ${cardStatus.debit.status.toLowerCase()}`}>
                {cardStatus.debit.status}
              </span>
            </div>

            <div className="card-body">
              <div className="card-number">
                {maskCardNumber('1234 5678 9012 3456')}
              </div>
              
              <div className="card-info-grid">
                <div className="info-item">
                  <span className="info-label">Card Holder</span>
                  <span className="info-value">JOHN DOE</span>
                </div>
                
                <div className="info-item">
                  <span className="info-label">Expiry Date</span>
                  <span className="info-value">{cardStatus.debit.expiry}</span>
                </div>
                
                <div className="info-item">
                  <span className="info-label">CVV</span>
                  <span className="info-value">{showCardNumbers ? '123' : '***'}</span>
                </div>
                
                <div className="info-item">
                  <span className="info-label">Last Used</span>
                  <span className="info-value">{formatDate(cardStatus.debit.lastUsed)}</span>
                </div>
              </div>
            </div>

            <div className="card-actions">
              <button className="action-btn primary" onClick={() => downloadCardStatement('Debit')}>
                <FaDownload />
                Download Statement
              </button>
              <button className="action-btn secondary" onClick={() => alert('Opening debit card transaction history (mock).')}>
                <FaHistory />
                Transaction History
              </button>
              <button 
                className="action-btn danger"
                onClick={() => handleBlockCard('Debit')}
              >
                <FaLock />
                Block Card
              </button>
            </div>
          </div>

          {/* Credit Card */}
          <div className="card-item">
            <div className="card-header">
              <div className="card-type">
                <FaCreditCard className="card-icon credit" />
                <span>Credit Card</span>
              </div>
              <span className={`status-badge ${cardStatus.credit.status.toLowerCase()}`}>
                {cardStatus.credit.status}
              </span>
            </div>

            <div className="card-body">
              <div className="card-number">
                {maskCardNumber('9876 5432 1098 7654')}
              </div>
              
              <div className="card-info-grid">
                <div className="info-item">
                  <span className="info-label">Card Holder</span>
                  <span className="info-value">JOHN DOE</span>
                </div>
                
                <div className="info-item">
                  <span className="info-label">Expiry Date</span>
                  <span className="info-value">{cardStatus.credit.expiry}</span>
                </div>
                
                <div className="info-item">
                  <span className="info-label">CVV</span>
                  <span className="info-value">{showCardNumbers ? '456' : '***'}</span>
                </div>
                
                <div className="info-item">
                  <span className="info-label">Available Credit</span>
                  <span className="info-value credit-amount">
                    {formatAmount(cardStatus.credit.availableCredit)}
                  </span>
                </div>
              </div>
            </div>

            <div className="card-actions">
              <button className="action-btn primary" onClick={() => downloadCardStatement('Credit')}>
                <FaDownload />
                Download Statement
              </button>
              <button className="action-btn secondary" onClick={() => alert('Opening credit card transaction history (mock).')}>
                <FaHistory />
                Transaction History
              </button>
              <button 
                className="action-btn danger"
                onClick={() => handleBlockCard('Credit')}
              >
                <FaLock />
                Block Card
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Security Settings */}
      <div className="security-settings">
        <h2 className="section-title">Security Settings</h2>
        
        <div className="settings-grid">
          <div className="setting-item">
            <div className="setting-info">
              <h4>Card Notifications</h4>
              <p>Receive alerts for all card transactions</p>
            </div>
            <label className="toggle-switch">
              <input type="checkbox" defaultChecked />
              <span className="slider"></span>
            </label>
          </div>

          <div className="setting-item">
            <div className="setting-info">
              <h4>International Usage</h4>
              <p>Allow card usage outside your country</p>
            </div>
            <label className="toggle-switch">
              <input type="checkbox" />
              <span className="slider"></span>
            </label>
          </div>

          <div className="setting-item">
            <div className="setting-info">
              <h4>Online Transactions</h4>
              <p>Enable online and e-commerce transactions</p>
            </div>
            <label className="toggle-switch">
              <input type="checkbox" defaultChecked />
              <span className="slider"></span>
            </label>
          </div>

          <div className="setting-item">
            <div className="setting-info">
              <h4>Contactless Payments</h4>
              <p>Allow tap-to-pay transactions</p>
            </div>
            <label className="toggle-switch">
              <input type="checkbox" defaultChecked />
              <span className="slider"></span>
            </label>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CardStatus;
