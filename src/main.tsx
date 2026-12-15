import React from 'react';
import ReactDOM from 'react-dom/client';
import App from './App';
import './index.css';
import { runDevAssertions } from './lib/assertions';

if (import.meta.env.DEV) {
  runDevAssertions();
}

ReactDOM.createRoot(document.getElementById('root')!).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>
);
