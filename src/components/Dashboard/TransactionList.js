import React, { useState } from 'react';
import { FaSearch, FaFilter, FaDownload } from 'react-icons/fa';
import { transactions } from '../../data/transactions';
import './TransactionList.css';

const TransactionList = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const [filterCategory, setFilterCategory] = useState('all');
  const [currentPage, setCurrentPage] = useState(1);
  const transactionsPerPage = 10;

  // Filter transactions based on search and category
  const filteredTransactions = transactions.filter(transaction => {
    const matchesSearch = transaction.description.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         transaction.category.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesCategory = filterCategory === 'all' || transaction.category === filterCategory;
    return matchesSearch && matchesCategory;
  });

  // Get unique categories for filter
  const categories = ['all', ...new Set(transactions.map(t => t.category))];

  // Pagination
  const totalPages = Math.ceil(filteredTransactions.length / transactionsPerPage);
  const startIndex = (currentPage - 1) * transactionsPerPage;
  const endIndex = startIndex + transactionsPerPage;
  const currentTransactions = filteredTransactions.slice(startIndex, endIndex);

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

  const getCategoryColor = (category) => {
    const colors = {
      salary: '#4CAF50',
      income: '#4CAF50',
      bonus: '#4CAF50',
      groceries: '#FF9800',
      food: '#FF9800',
      transportation: '#2196F3',
      utilities: '#9C27B0',
      rent: '#F44336',
      entertainment: '#E91E63',
      shopping: '#FF5722',
      health: '#00BCD4',
      travel: '#3F51B5',
      business: '#607D8B',
      transfer: '#795548',
      interest: '#4CAF50',
      investment: '#8BC34A',
      fees: '#FF5722',
      insurance: '#9E9E9E',
      personal: '#FFC107',
      pets: '#FF9800',
      home: '#795548',
      default: 'var(--primary-green)'
    };
    return colors[category] || colors.default;
  };

  const exportCsv = () => {
    const header = ['Date','Description','Category','Type','Amount'];
    const rows = filteredTransactions.map(t => [t.date, t.description, t.category, t.type, t.amount]);
    const csv = [header, ...rows].map(r => r.map(String).map(s => '"' + s.replace(/"/g, '""') + '"').join(',')).join('\n');
    const blob = new Blob([csv], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'transactions.csv';
    a.click();
    URL.revokeObjectURL(url);
  };

  return (
    <div className="transaction-list-container">
      {/* Filters and Search */}
      <div className="transaction-controls">
        <div className="search-container">
          <FaSearch className="search-icon" />
          <input
            type="text"
            placeholder="Search transactions..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="search-input"
          />
        </div>
        
        <div className="filter-container">
          <FaFilter className="filter-icon" />
          <select
            value={filterCategory}
            onChange={(e) => setFilterCategory(e.target.value)}
            className="filter-select"
          >
            {categories.map(category => (
              <option key={category} value={category}>
                {category.charAt(0).toUpperCase() + category.slice(1)}
              </option>
            ))}
          </select>
        </div>

        <button className="export-btn" onClick={exportCsv}>
          <FaDownload />
          Export
        </button>
      </div>

      {/* Transaction Stats */}
      <div className="transaction-stats">
        <div className="stat-item">
          <span className="stat-label">Total Transactions:</span>
          <span className="stat-value">{filteredTransactions.length}</span>
        </div>
        <div className="stat-item">
          <span className="stat-label">Total Credits:</span>
          <span className="stat-value positive">
            {formatAmount(filteredTransactions.filter(t => t.type === 'credit').reduce((sum, t) => sum + t.amount, 0))}
          </span>
        </div>
        <div className="stat-item">
          <span className="stat-label">Total Debits:</span>
          <span className="stat-value negative">
            {formatAmount(filteredTransactions.filter(t => t.type === 'debit').reduce((sum, t) => sum + t.amount, 0))}
          </span>
        </div>
      </div>

      {/* Transactions Table */}
      <div className="transactions-table-container">
        <table className="transactions-table">
          <thead>
            <tr>
              <th>Date</th>
              <th>Description</th>
              <th>Category</th>
              <th>Type</th>
              <th>Amount</th>
            </tr>
          </thead>
          <tbody>
            {currentTransactions.map(transaction => (
              <tr key={transaction.id} className="transaction-row">
                <td className="transaction-date">
                  {formatDate(transaction.date)}
                </td>
                <td className="transaction-description">
                  {transaction.description}
                </td>
                <td className="transaction-category">
                  <span 
                    className="category-badge"
                    style={{ backgroundColor: getCategoryColor(transaction.category) }}
                  >
                    {transaction.category}
                  </span>
                </td>
                <td className="transaction-type">
                  <span className={`type-badge ${transaction.type}`}>
                    {transaction.type}
                  </span>
                </td>
                <td className={`transaction-amount ${transaction.type}`}>
                  {transaction.type === 'credit' ? '+' : '-'}{formatAmount(transaction.amount)}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Pagination */}
      {totalPages > 1 && (
        <div className="pagination">
          <button
            className="pagination-btn"
            onClick={() => setCurrentPage(prev => Math.max(prev - 1, 1))}
            disabled={currentPage === 1}
          >
            Previous
          </button>
          
          <div className="page-numbers">
            {Array.from({ length: totalPages }, (_, i) => i + 1).map(page => (
              <button
                key={page}
                className={`page-btn ${currentPage === page ? 'active' : ''}`}
                onClick={() => setCurrentPage(page)}
              >
                {page}
              </button>
            ))}
          </div>
          
          <button
            className="pagination-btn"
            onClick={() => setCurrentPage(prev => Math.min(prev + 1, totalPages))}
            disabled={currentPage === totalPages}
          >
            Next
          </button>
        </div>
      )}

      {filteredTransactions.length === 0 && (
        <div className="no-transactions">
          <p>No transactions found matching your criteria.</p>
        </div>
      )}
    </div>
  );
};

export default TransactionList;
