import React from 'react';
import { FaHome, FaCar, FaUser, FaCalendar, FaDollarSign, FaClock } from 'react-icons/fa';
import { emiSchedule } from '../../data/transactions';
import './EMISchedule.css';

const EMISchedule = () => {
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
      month: 'long',
      day: 'numeric'
    });
  };

  const getLoanIcon = (loanType) => {
    switch (loanType.toLowerCase()) {
      case 'home loan':
        return <FaHome />;
      case 'car loan':
        return <FaCar />;
      case 'personal loan':
        return <FaUser />;
      default:
        return <FaDollarSign />;
    }
  };

  const getLoanColor = (loanType) => {
    switch (loanType.toLowerCase()) {
      case 'home loan':
        return '#4CAF50';
      case 'car loan':
        return '#2196F3';
      case 'personal loan':
        return '#FF9800';
      default:
        return 'var(--primary-green)';
    }
  };

  const calculateProgress = (remaining, total) => {
    const paid = total - remaining;
    return (paid / total) * 100;
  };

  const totalEMI = emiSchedule.reduce((sum, emi) => sum + emi.emi, 0);
  const totalAmount = emiSchedule.reduce((sum, emi) => sum + emi.amount, 0);

  return (
    <div className="emi-schedule-container">
      {/* Summary Cards */}
      <div className="emi-summary">
        <div className="summary-card">
          <div className="summary-icon">
            <FaDollarSign />
          </div>
          <div className="summary-content">
            <h3>Total EMI</h3>
            <p className="summary-amount">{formatAmount(totalEMI)}</p>
            <span className="summary-label">Monthly Payment</span>
          </div>
        </div>

        <div className="summary-card">
          <div className="summary-icon">
            <FaCalendar />
          </div>
          <div className="summary-content">
            <h3>Next Due</h3>
            <p className="summary-amount">{formatDate(emiSchedule[0]?.dueDate)}</p>
            <span className="summary-label">Home Loan</span>
          </div>
        </div>

        <div className="summary-card">
          <div className="summary-icon">
            <FaClock />
          </div>
          <div className="summary-content">
            <h3>Total Loans</h3>
            <p className="summary-amount">{emiSchedule.length}</p>
            <span className="summary-label">Active Loans</span>
          </div>
        </div>
      </div>

      {/* EMI Details */}
      <div className="emi-details">
        <h2 className="section-title">Loan Details</h2>
        
        <div className="emi-cards">
          {emiSchedule.map((emi) => (
            <div key={emi.id} className="emi-card">
              <div className="emi-header">
                <div 
                  className="emi-icon"
                  style={{ color: getLoanColor(emi.loanType) }}
                >
                  {getLoanIcon(emi.loanType)}
                </div>
                <div className="emi-info">
                  <h3 className="loan-title">{emi.loanType}</h3>
                  <p className="loan-amount">Principal: {formatAmount(emi.amount)}</p>
                </div>
                <div className="emi-status">
                  <span className="status-badge active">Active</span>
                </div>
              </div>

              <div className="emi-details-grid">
                <div className="detail-item">
                  <span className="detail-label">Monthly EMI</span>
                  <span className="detail-value">{formatAmount(emi.emi)}</span>
                </div>
                
                <div className="detail-item">
                  <span className="detail-label">Due Date</span>
                  <span className="detail-value">{formatDate(emi.dueDate)}</span>
                </div>
                
                <div className="detail-item">
                  <span className="detail-label">Remaining</span>
                  <span className="detail-value">{emi.remaining} months</span>
                </div>
                
                <div className="detail-item">
                  <span className="detail-label">Progress</span>
                  <div className="progress-container">
                    <div 
                      className="progress-bar"
                      style={{ 
                        width: `${calculateProgress(emi.remaining, emi.remaining + 12)}%`,
                        backgroundColor: getLoanColor(emi.loanType)
                      }}
                    ></div>
                    <span className="progress-text">
                      {Math.round(calculateProgress(emi.remaining, emi.remaining + 12))}%
                    </span>
                  </div>
                </div>
              </div>

              <div className="emi-actions">
                <button className="action-btn primary" onClick={() => alert(`EMI payment flow started for ${emi.loanType}.`)}>Pay EMI</button>
                <button className="action-btn secondary" onClick={() => alert(`${emi.loanType} statement will open (mock).`)}>View Statement</button>
                <button className="action-btn secondary" onClick={() => {
                  const content = `Loan: ${emi.loanType}\nPrincipal: ${emi.amount}\nMonthly EMI: ${emi.emi}\nDue Date: ${emi.dueDate}\nRemaining: ${emi.remaining} months`;
                  const blob = new Blob([content], { type: 'text/plain;charset=utf-8;' });
                  const url = URL.createObjectURL(blob);
                  const a = document.createElement('a');
                  a.href = url;
                  a.download = `${emi.loanType.replace(/\s+/g,'_')}_statement.txt`;
                  a.click();
                  URL.revokeObjectURL(url);
                }}>Download</button>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Payment History */}
      <div className="payment-history">
        <h2 className="section-title">Recent Payments</h2>
        <div className="history-table">
          <table>
            <thead>
              <tr>
                <th>Date</th>
                <th>Loan Type</th>
                <th>Amount</th>
                <th>Status</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td>Apr 15, 2024</td>
                <td>Home Loan</td>
                <td className="amount">₹1,85,000.00</td>
                <td><span className="status paid">Paid</span></td>
              </tr>
              <tr>
                <td>Apr 20, 2024</td>
                <td>Car Loan</td>
                <td className="amount">₹65,000.00</td>
                <td><span className="status paid">Paid</span></td>
              </tr>
              <tr>
                <td>Apr 25, 2024</td>
                <td>Personal Loan</td>
                <td className="amount">₹45,000.00</td>
                <td><span className="status pending">Pending</span></td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

export default EMISchedule;
