import React, { useState, useEffect } from 'react';
import { FaChartLine, FaArrowUp, FaArrowDown, FaBuilding, FaGlobe } from 'react-icons/fa';
import './StockMarket.css';

const StockMarket = () => {
  const [stockData, setStockData] = useState({
    nifty50: {
      value: 22450.75,
      change: 125.50,
      changePercent: 0.56,
      trend: 'up',
      lastUpdate: new Date()
    },
    borcelleBank: {
      value: 1850.25,
      change: -15.75,
      changePercent: -0.84,
      trend: 'down',
      lastUpdate: new Date()
    }
  });

  // Simulate live updates more frequently to feel live
  useEffect(() => {
    const interval = setInterval(() => {
      setStockData(prevData => {
        const niftyDelta = (Math.random() - 0.5) * 12;
        const niftyNew = prevData.nifty50.value + niftyDelta;
        const niftyChange = niftyNew - 22450.75;
        const niftyChangePct = (niftyChange / 22450.75) * 100;

        const bankDelta = (Math.random() - 0.5) * 5;
        const bankNew = prevData.borcelleBank.value + bankDelta;
        const bankChange = bankNew - 1850.25;
        const bankChangePct = (bankChange / 1850.25) * 100;

        return {
          nifty50: {
            ...prevData.nifty50,
            value: niftyNew,
            change: niftyChange,
            changePercent: niftyChangePct,
            trend: niftyDelta >= 0 ? 'up' : 'down',
            lastUpdate: new Date()
          },
          borcelleBank: {
            ...prevData.borcelleBank,
            value: bankNew,
            change: bankChange,
            changePercent: bankChangePct,
            trend: bankDelta >= 0 ? 'up' : 'down',
            lastUpdate: new Date()
          }
        };
      });
    }, 3000);

    return () => clearInterval(interval);
  }, []);

  const formatNumber = (num) => {
    return new Intl.NumberFormat('en-IN', {
      minimumFractionDigits: 2,
      maximumFractionDigits: 2
    }).format(num);
  };

  const formatTime = (date) => {
    return date.toLocaleTimeString('en-IN', {
      hour: '2-digit',
      minute: '2-digit',
      second: '2-digit'
    });
  };

  return (
    <div className="stock-market-container">
      {/* Bank Information */}
      <div className="bank-info-section">
        <div className="bank-info-content">
          <div className="bank-logo">
            <div className="logo-shield">
              <div className="logo-inner">B</div>
            </div>
          </div>
          <div className="bank-details">
            <h1 className="bank-name">Borcelle Bank</h1>
            <p className="bank-description">
              Established in 1995, Borcelle Bank is one of India's leading financial institutions, 
              serving over 50 million customers across 5,000+ branches nationwide. 
              We provide comprehensive banking solutions including retail banking, 
              corporate banking, investment services, and digital banking platforms.
            </p>
            <div className="bank-stats">
              <div className="stat-item">
                <span className="stat-number">₹2.5L Cr</span>
                <span className="stat-label">Total Assets</span>
              </div>
              <div className="stat-item">
                <span className="stat-number">5,000+</span>
                <span className="stat-label">Branches</span>
              </div>
              <div className="stat-item">
                <span className="stat-number">50M+</span>
                <span className="stat-label">Customers</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Market Overview */}
      <div className="market-overview">
        <h2 className="section-title">Market Overview</h2>
        <p className="section-subtitle">Live stock market data and Borcelle Bank status</p>
      </div>

      {/* Stock Cards */}
      <div className="stock-cards-grid">
        {/* Nifty 50 Card */}
        <div className="stock-card nifty">
          <div className="stock-header">
            <div className="stock-icon">
              <FaGlobe />
            </div>
            <div className="stock-info">
              <h3 className="stock-name">NIFTY 50</h3>
              <p className="stock-index">NSE Index</p>
            </div>
            <div className="live-indicator">
              <span className="live-dot"></span>
              LIVE
            </div>
          </div>
          
          <div className="stock-value">
            <span className="value">₹{formatNumber(stockData.nifty50.value)}</span>
            <div className={`change ${stockData.nifty50.trend}`}>
              {stockData.nifty50.trend === 'up' ? <FaArrowUp /> : <FaArrowDown />}
              <span className="change-value">₹{formatNumber(Math.abs(stockData.nifty50.change))}</span>
              <span className="change-percent">({formatNumber(Math.abs(stockData.nifty50.changePercent))}%)</span>
            </div>
          </div>

          <div className="stock-chart">
            <div className="chart-line">
              <div className="chart-point" style={{ left: '10%', top: '60%' }}></div>
              <div className="chart-point" style={{ left: '30%', top: '40%' }}></div>
              <div className="chart-point" style={{ left: '50%', top: '50%' }}></div>
              <div className="chart-point" style={{ left: '70%', top: '30%' }}></div>
              <div className="chart-point" style={{ left: '90%', top: '20%' }}></div>
            </div>
          </div>

          <div className="stock-footer">
            <span className="update-time">Last updated: {formatTime(stockData.nifty50.lastUpdate)}</span>
          </div>
        </div>

        {/* Borcelle Bank Card */}
        <div className="stock-card borcelle">
          <div className="stock-header">
            <div className="stock-icon">
              <FaBuilding />
            </div>
            <div className="stock-info">
              <h3 className="stock-name">BORCELLE BANK</h3>
              <p className="stock-index">BSE: BORCELLE</p>
            </div>
            <div className="live-indicator">
              <span className="live-dot"></span>
              LIVE
            </div>
          </div>
          
          <div className="stock-value">
            <span className="value">₹{formatNumber(stockData.borcelleBank.value)}</span>
            <div className={`change ${stockData.borcelleBank.trend}`}>
              {stockData.borcelleBank.trend === 'up' ? <FaArrowUp /> : <FaArrowDown />}
              <span className="change-value">₹{formatNumber(Math.abs(stockData.borcelleBank.change))}</span>
              <span className="change-percent">({formatNumber(Math.abs(stockData.borcelleBank.changePercent))}%)</span>
            </div>
          </div>

          <div className="stock-chart">
            <div className="chart-line">
              <div className="chart-point" style={{ left: '10%', top: '50%' }}></div>
              <div className="chart-point" style={{ left: '30%', top: '60%' }}></div>
              <div className="chart-point" style={{ left: '50%', top: '45%' }}></div>
              <div className="chart-point" style={{ left: '70%', top: '70%' }}></div>
              <div className="chart-point" style={{ left: '90%', top: '80%' }}></div>
            </div>
          </div>

          <div className="stock-footer">
            <span className="update-time">Last updated: {formatTime(stockData.borcelleBank.lastUpdate)}</span>
          </div>
        </div>
      </div>

      {/* Bank Status */}
      <div className="bank-status-section">
        <h3 className="section-title">Borcelle Bank Status</h3>
        <div className="status-grid">
          <div className="status-card">
            <div className="status-icon online">
              <FaChartLine />
            </div>
            <div className="status-info">
              <h4>Trading Status</h4>
              <p className="status-text">Online & Active</p>
            </div>
          </div>

          <div className="status-card">
            <div className="status-icon online">
              <FaBuilding />
            </div>
            <div className="status-info">
              <h4>Banking Services</h4>
              <p className="status-text">All Services Operational</p>
            </div>
          </div>

          <div className="status-card">
            <div className="status-icon online">
              <FaGlobe />
            </div>
            <div className="status-info">
              <h4>Online Banking</h4>
              <p className="status-text">100% Uptime</p>
            </div>
          </div>
        </div>
      </div>

      {/* Market News */}
      <div className="market-news">
        <h3 className="section-title">Latest Market Updates</h3>
        <div className="news-list">
          <div className="news-item">
            <div className="news-time">14:30</div>
            <div className="news-content">
              <p>Nifty 50 reaches new high as banking stocks surge</p>
            </div>
          </div>
          <div className="news-item">
            <div className="news-time">14:15</div>
            <div className="news-content">
              <p>Borcelle Bank announces Q4 results with 15% profit growth</p>
            </div>
          </div>
          <div className="news-item">
            <div className="news-time">14:00</div>
            <div className="news-content">
              <p>RBI maintains repo rate at 6.5% in latest policy meeting</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default StockMarket;
