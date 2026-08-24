import React from 'react';
import ReactDOM from 'react-dom/client';
import Landing from './Landing';
import './index.css';

// Set before the first paint so scroll-reveal elements never flash in and out.
// Visitors without JS never get this class, and therefore never get hidden content.
document.documentElement.classList.add('reveal-ready');

ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <Landing />
  </React.StrictMode>
);
