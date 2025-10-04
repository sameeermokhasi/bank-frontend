import React, { useState } from 'react';
import './Support.css';

const Support = () => {
  const [ticketSubmitted, setTicketSubmitted] = useState(false);
  const [formState, setFormState] = useState({
    name: '',
    email: '',
    topic: 'account',
    message: ''
  });

  const handleChange = (event) => {
    const { name, value } = event.target;
    setFormState((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (event) => {
    event.preventDefault();
    setTicketSubmitted(true);
    setFormState({ name: '', email: '', topic: 'account', message: '' });
  };

  return (
    <div className="support-container">
      <div className="support-grid">
        <section className="support-knowledge">
          <h2>Help Center</h2>
          <p>Find answers to common questions or raise a support ticket.</p>

          <div className="kb-columns">
            <div className="kb-col">
              <h4>Account</h4>
              <ul>
                <li>Updating profile and KYC</li>
                <li>Password and security</li>
                <li>Account statements</li>
              </ul>
            </div>
            <div className="kb-col">
              <h4>Cards</h4>
              <ul>
                <li>Card activation</li>
                <li>Limits and controls</li>
                <li>Report a lost card</li>
              </ul>
            </div>
            <div className="kb-col">
              <h4>Payments</h4>
              <ul>
                <li>UPI and transfers</li>
                <li>Failed transactions</li>
                <li>EMI and loans</li>
              </ul>
            </div>
          </div>

          <div className="faq-list">
            <details className="faq-item">
              <summary>How do I reset my password?</summary>
              <p>Go to Settings → Security → Reset Password and follow the steps.</p>
            </details>
            <details className="faq-item">
              <summary>How can I download my statement?</summary>
              <p>Open Accounts → Select account → Download Statement.</p>
            </details>
            <details className="faq-item">
              <summary>What should I do if a payment failed?</summary>
              <p>Wait 24 hours for auto-reversal. If not reversed, raise a ticket below.</p>
            </details>
          </div>
        </section>

        <section className="support-ticket">
          <h3>Raise a Support Ticket</h3>

          {ticketSubmitted && (
            <div className="ticket-success">Your ticket has been submitted. Our team will contact you shortly.</div>
          )}

          <form className="ticket-form" onSubmit={handleSubmit}>
            <div className="form-row two">
              <div className="form-row">
                <label htmlFor="name">Name</label>
                <input id="name" name="name" value={formState.name} onChange={handleChange} placeholder="Your name" required />
              </div>
              <div className="form-row">
                <label htmlFor="email">Email</label>
                <input id="email" type="email" name="email" value={formState.email} onChange={handleChange} placeholder="you@example.com" required />
              </div>
            </div>

            <div className="form-row">
              <label htmlFor="topic">Topic</label>
              <select id="topic" name="topic" value={formState.topic} onChange={handleChange}>
                <option value="account">Account</option>
                <option value="card">Card</option>
                <option value="payments">Payments</option>
                <option value="loans">Loans</option>
                <option value="other">Other</option>
              </select>
            </div>

            <div className="form-row">
              <label htmlFor="message">Message</label>
              <textarea id="message" name="message" rows="5" value={formState.message} onChange={handleChange} placeholder="Describe your issue..." required />
            </div>

            <button type="submit" className="submit-btn">Submit</button>
          </form>
        </section>
      </div>
    </div>
  );
};

export default Support;








