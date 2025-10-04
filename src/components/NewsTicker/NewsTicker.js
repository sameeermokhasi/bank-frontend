import React from 'react';
import './NewsTicker.css';

const headlines = [
  'Banking systems scheduled maintenance on Sunday 2:00 AM–4:00 AM IST',
  'New: Zero-fee UPI transfers for premium users',
  'Market Update: NIFTY 50 opens higher amid global cues',
  'Security Tip: Never share your OTP or CVV with anyone',
];

const NewsTicker = () => {
  const content = [
    '🔴 LIVE NEWS',
    ...headlines,
  ];

  return (
    <div className="news-ticker" role="region" aria-label="Live news ticker">
      <div className="ticker-inner">
        <div className="ticker-label">
          <span className="emoji" aria-hidden>📰</span>
          <span className="label-text">🔴 LIVE NEWS</span>
        </div>
        <div className="ticker-marquee" aria-live="polite">
          <div className="marquee-track">
            {content.map((item, index) => (
              <span key={`a-${index}`} className="marquee-item">{item}</span>
            ))}
            {content.map((item, index) => (
              <span key={`b-${index}`} className="marquee-item">{item}</span>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default NewsTicker;







