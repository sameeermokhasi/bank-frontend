import React, { useState, useRef, useEffect } from 'react';
import { FaTimes, FaPaperPlane, FaUser, FaRobot } from 'react-icons/fa';
import { chatbotConfig } from './config';
import './Chatbot.css';

const Chatbot = ({ onClose }) => {
  const [messages, setMessages] = useState([
    {
      id: 1,
      type: 'bot',
      content: chatbotConfig.initialMessage,
      timestamp: new Date()
    }
  ]);
  const [inputValue, setInputValue] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const messagesEndRef = useRef(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  const handleSendMessage = async (e) => {
    e.preventDefault();
    if (!inputValue.trim()) return;

    const userMessage = {
      id: Date.now(),
      type: 'user',
      content: inputValue,
      timestamp: new Date()
    };

    setMessages(prev => [...prev, userMessage]);
    setInputValue('');
    setIsTyping(true);

    // Simulate typing delay
    await new Promise(resolve => setTimeout(resolve, 1000));

    // Get bot response
    const response = chatbotConfig.getResponse(inputValue);
    
    const botMessage = {
      id: Date.now() + 1,
      type: 'bot',
      content: response.message,
      data: response.data,
      responseType: response.type,
      timestamp: new Date()
    };

    setMessages(prev => [...prev, botMessage]);
    setIsTyping(false);
  };

  const formatMessage = (message) => {
    if (message.responseType === 'balance' && message.data) {
      return (
        <div className="message-content">
          <p>{message.content}</p>
          <div className="balance-cards">
            <div className="balance-card">
              <h4>Checking Account</h4>
              <p className="balance-amount">₹{message.data.main.balance.toLocaleString()}</p>
              <p className="account-number">{message.data.main.accountNumber}</p>
            </div>
            <div className="balance-card">
              <h4>Savings Account</h4>
              <p className="balance-amount">₹{message.data.savings.balance.toLocaleString()}</p>
              <p className="account-number">{message.data.savings.accountNumber}</p>
            </div>
          </div>
        </div>
      );
    }

    if (message.responseType === 'transactions' && message.data) {
      return (
        <div className="message-content">
          <p>{message.content}</p>
          <div className="transactions-preview">
            {message.data.slice(0, 5).map(transaction => (
              <div key={transaction.id} className="transaction-item">
                <div className="transaction-info">
                  <p className="transaction-description">{transaction.description}</p>
                  <p className="transaction-date">{new Date(transaction.date).toLocaleDateString()}</p>
                </div>
                <span className={`transaction-amount ${transaction.type}`}>
                  {transaction.type === 'credit' ? '+' : '-'}₹{transaction.amount.toFixed(2)}
                </span>
              </div>
            ))}
          </div>
        </div>
      );
    }

    if (message.responseType === 'emi' && message.data) {
      return (
        <div className="message-content">
          <p>{message.content}</p>
          <div className="emi-schedule">
            {message.data.map(emi => (
              <div key={emi.id} className="emi-item">
                <h4>{emi.loanType}</h4>
                <p>EMI: ₹{emi.emi}</p>
                <p>Due: {emi.dueDate}</p>
                <p>Remaining: {emi.remaining} months</p>
              </div>
            ))}
          </div>
        </div>
      );
    }

    if (message.responseType === 'card' && message.data) {
      return (
        <div className="message-content">
          <p>{message.content}</p>
          <div className="card-status">
            <div className="card-info">
              <h4>Debit Card</h4>
              <p>Status: {message.data.debit.status}</p>
              <p>Expiry: {message.data.debit.expiry}</p>
            </div>
            <div className="card-info">
              <h4>Credit Card</h4>
              <p>Status: {message.data.credit.status}</p>
              <p>Available Credit: ₹{message.data.credit.availableCredit}</p>
            </div>
          </div>
        </div>
      );
    }

    return <div className="message-content">{message.content}</div>;
  };

  return (
    <div className="chatbot-overlay">
      <div className="chatbot-window">
        {/* Header */}
        <div className="chatbot-header">
          <div className="chatbot-title">
            <FaRobot className="bot-icon" />
            <span>{chatbotConfig.botName}</span>
          </div>
          <button className="close-btn" onClick={onClose}>
            <FaTimes />
          </button>
        </div>

        {/* Messages */}
        <div className="chatbot-messages">
          {messages.map(message => (
            <div key={message.id} className={`message ${message.type}`}>
              <div className="message-avatar">
                {message.type === 'bot' ? (
                  <FaRobot className="bot-avatar" />
                ) : (
                  <FaUser className="user-avatar" />
                )}
              </div>
              <div className="message-bubble">
                {formatMessage(message)}
                <span className="message-time">
                  {message.timestamp.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                </span>
              </div>
            </div>
          ))}
          
          {isTyping && (
            <div className="message bot">
              <div className="message-avatar">
                <FaRobot className="bot-avatar" />
              </div>
              <div className="message-bubble">
                <div className="typing-indicator">
                  <span></span>
                  <span></span>
                  <span></span>
                </div>
              </div>
            </div>
          )}
          
          <div ref={messagesEndRef} />
        </div>

        {/* Input */}
        <form className="chatbot-input" onSubmit={handleSendMessage}>
          <input
            type="text"
            value={inputValue}
            onChange={(e) => setInputValue(e.target.value)}
            placeholder="Ask me about your balance, transactions, EMI, or card status..."
            className="message-input"
            disabled={isTyping}
          />
          <button type="submit" className="send-btn" disabled={!inputValue.trim() || isTyping}>
            <FaPaperPlane />
          </button>
        </form>
      </div>
    </div>
  );
};

export default Chatbot;
