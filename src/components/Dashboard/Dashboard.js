import React, { useState } from 'react';
import { FaUser, FaSignOutAlt, FaCreditCard, FaWallet, FaChartLine, FaHistory, FaCog, FaBuilding } from 'react-icons/fa';
import Chatbot from '../Chatbot/Chatbot';
import AccountCard from './AccountCard';
import TransactionList from './TransactionList';
import EMISchedule from './EMISchedule';
import CardStatus from './CardStatus';
import StockMarket from './StockMarket';
import Support from '../Support/Support';
import './Dashboard.css';

const Dashboard = ({ user, onLogout }) => {
  const [activeTab, setActiveTab] = useState('dashboard');
  const [showChatbot, setShowChatbot] = useState(false);
  const [selectedAccount, setSelectedAccount] = useState(null);
  const [showDetailsModal, setShowDetailsModal] = useState(false);
  const [showTransferModal, setShowTransferModal] = useState(false);
  const [transferForm, setTransferForm] = useState({ amount: '', to: 'checking' });

  const handleLogout = () => {
    onLogout();
  };

  const toggleChatbot = () => {
    setShowChatbot(!showChatbot);
  };

  const handleViewDetails = (account) => {
    setSelectedAccount(account);
    setShowDetailsModal(true);
  };

  const handleTransferClick = (account) => {
    setSelectedAccount(account);
    setTransferForm({ amount: '', to: account.type === 'credit' ? 'credit' : 'checking' });
    setShowTransferModal(true);
  };

  const handleTransferSubmit = (e) => {
    e.preventDefault();
    setShowTransferModal(false);
  };

  return (
    <div className="dashboard-container">
      {/* Header */}
      <header className="dashboard-header">
        <div className="header-left">
          <div className="logo">
            <img src="/borcelle-logo.svg" alt="Borcelle Bank" style={{ width: 32, height: 32 }} />
            <h1 className="brand-title">Borcelle Bank</h1>
          </div>
        </div>

        <nav className="header-nav">
          <button 
            className={`nav-btn ${activeTab === 'dashboard' ? 'active' : ''}`}
            onClick={() => setActiveTab('dashboard')}
          >
            Dashboard
          </button>
          <button 
            className={`nav-btn ${activeTab === 'accounts' ? 'active' : ''}`}
            onClick={() => setActiveTab('accounts')}
          >
            Accounts
          </button>
          <button 
            className={`nav-btn ${activeTab === 'transactions' ? 'active' : ''}`}
            onClick={() => setActiveTab('transactions')}
          >
            Transactions
          </button>
          <button 
            className={`nav-btn ${activeTab === 'loans' ? 'active' : ''}`}
            onClick={() => setActiveTab('loans')}
          >
            Loans
          </button>
          <button 
            className={`nav-btn ${activeTab === 'cards' ? 'active' : ''}`}
            onClick={() => setActiveTab('cards')}
          >
            Cards
          </button>
          <button 
            className={`nav-btn ${activeTab === 'support' ? 'active' : ''}`}
            onClick={() => setActiveTab('support')}
          >
            Support
          </button>
        </nav>

        <div className="header-right">
          <div className="user-info">
            <FaUser className="user-icon" />
            <span className="user-name">{user?.name || user?.username}</span>
          </div>
          <button className="logout-btn" onClick={handleLogout}>
            <FaSignOutAlt />
            Logout
          </button>
        </div>
      </header>

      {/* Main Content */}
      <main className="dashboard-main">
        <div className="dashboard-content">
          {/* Dashboard Tab */}
          {activeTab === 'dashboard' && (
            <StockMarket />
          )}

          {/* Accounts Tab */}
          {activeTab === 'accounts' && (
            <div className="accounts-section">
              <div className="welcome-section">
                <h2 className="welcome-title">Welcome back, {user?.name || user?.username}!</h2>
                <p className="welcome-subtitle">Here's your financial overview</p>
              </div>

              <div className="accounts-grid">
                <AccountCard 
                  title="Checking Account"
                  accountNumber="****1234"
                  balance={12547.83}
                  type="checking"
                  icon={<FaWallet />}
                  onViewDetails={handleViewDetails}
                  onTransfer={handleTransferClick}
                />
                <AccountCard 
                  title="Savings Account"
                  accountNumber="****5678"
                  balance={25430.50}
                  type="savings"
                  icon={<FaChartLine />}
                  onViewDetails={handleViewDetails}
                  onTransfer={handleTransferClick}
                />
                <AccountCard 
                  title="Credit Card"
                  accountNumber="****9012"
                  balance={-1250.75}
                  type="credit"
                  icon={<FaCreditCard />}
                  limit={10000}
                  onViewDetails={handleViewDetails}
                  onTransfer={handleTransferClick}
                />
              </div>

              <div className="quick-actions">
                <h3 className="section-title">Quick Actions</h3>
                <div className="actions-grid">
                  <button className="action-btn" onClick={() => setActiveTab('transactions')}>
                    <FaHistory />
                    View Transactions
                  </button>
                  <button className="action-btn" onClick={() => setActiveTab('loans')}>
                    <FaChartLine />
                    EMI Schedule
                  </button>
                  <button className="action-btn" onClick={() => setActiveTab('cards')}>
                    <FaCreditCard />
                    Card Status
                  </button>
                  <button className="action-btn" onClick={toggleChatbot}>
                    <FaCog />
                    AI Assistant
                  </button>
                </div>
              </div>
            </div>
          )}

          {/* Transactions Tab */}
          {activeTab === 'transactions' && (
            <div className="transactions-section">
              <div className="section-header">
                <h2 className="section-title">Transaction History</h2>
                <p className="section-subtitle">View and manage your transactions</p>
              </div>
              <TransactionList />
            </div>
          )}

          {/* Loans Tab */}
          {activeTab === 'loans' && (
            <div className="loans-section">
              <div className="section-header">
                <h2 className="section-title">Loan & EMI Schedule</h2>
                <p className="section-subtitle">Manage your loans and payments</p>
              </div>
              <EMISchedule />
            </div>
          )}

          {/* Cards Tab */}
          {activeTab === 'cards' && (
            <div className="cards-section">
              <div className="section-header">
                <h2 className="section-title">Card Management</h2>
                <p className="section-subtitle">View and manage your cards</p>
              </div>
              <CardStatus />
            </div>
          )}

          {/* Support Tab */}
          {activeTab === 'support' && (
            <div className="support-section">
              <Support />
            </div>
          )}
        </div>

        {/* Chatbot */}
        {showChatbot && (
          <div className="chatbot-container">
            <Chatbot 
              onClose={() => setShowChatbot(false)} 
              onOpenSupport={() => {
                setShowChatbot(false);
                setActiveTab('support');
              }}
            />
          </div>
        )}

        {/* Floating Chatbot Button */}
        {!showChatbot && (
          <button className="floating-chatbot-btn" onClick={toggleChatbot}>
            <div className="chatbot-icon">🤖</div>
            <span className="chatbot-label">AI Assistant</span>
          </button>
        )}

        {/* Details Modal */}
        {showDetailsModal && selectedAccount && (
          <div className="modal-backdrop" onClick={() => setShowDetailsModal(false)}>
            <div className="modal" onClick={(e) => e.stopPropagation()}>
              <h3>{selectedAccount.title} Details</h3>
              <p>Account: {selectedAccount.accountNumber}</p>
              <p>Type: {selectedAccount.type}</p>
              <p>Balance: {new Intl.NumberFormat('en-IN', { style: 'currency', currency: 'INR' }).format(selectedAccount.balance)}</p>
              <div className="modal-actions">
                <button className="logout-btn" onClick={() => setShowDetailsModal(false)}>Close</button>
              </div>
            </div>
          </div>
        )}

        {/* Transfer Modal */}
        {showTransferModal && selectedAccount && (
          <div className="modal-backdrop" onClick={() => setShowTransferModal(false)}>
            <div className="modal" onClick={(e) => e.stopPropagation()}>
              <h3>Transfer from {selectedAccount.title}</h3>
              <form onSubmit={handleTransferSubmit} className="ticket-form">
                <div className="form-row">
                  <label htmlFor="amount">Amount (INR)</label>
                  <input id="amount" name="amount" type="number" step="0.01" min="0" value={transferForm.amount} onChange={(e) => setTransferForm({ ...transferForm, amount: e.target.value })} required />
                </div>
                <div className="form-row">
                  <label htmlFor="to">Transfer To</label>
                  <select id="to" name="to" value={transferForm.to} onChange={(e) => setTransferForm({ ...transferForm, to: e.target.value })}>
                    <option value="checking">Checking Account</option>
                    <option value="savings">Savings Account</option>
                    <option value="credit">Credit Card</option>
                  </select>
                </div>
                <div className="modal-actions">
                  <button type="button" className="logout-btn" onClick={() => setShowTransferModal(false)}>Cancel</button>
                  <button type="submit" className="logout-btn" style={{ background: 'var(--primary-green)', color: '#0b0d11' }}>Confirm Transfer</button>
                </div>
              </form>
            </div>
          </div>
        )}
      </main>
    </div>
  );
};

export default Dashboard;
