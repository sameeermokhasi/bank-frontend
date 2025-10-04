import React from 'react';
import ReactDOM from 'react-dom/client';
import './index.css';
import App from './App';

const root = ReactDOM.createRoot(document.getElementById('root'));
// Add class to body to reserve space for the fixed news ticker
if (document && document.body) {
  document.body.classList.add('has-news-ticker');
}
root.render(
  <React.StrictMode>
    <App />
  </React.StrictMode>
);

