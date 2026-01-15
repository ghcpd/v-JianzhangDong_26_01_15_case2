/**
 * Entry Point for Movie Collection Dashboard
 * 
 * This file initializes the React application and renders the root component.
 * It sets up React 18's createRoot API for concurrent rendering features.
 */

import React from 'react';
import ReactDOM from 'react-dom/client';
import './index.css';
import App from './App';

// Create root element and render the App component
const root = ReactDOM.createRoot(document.getElementById('root'));
root.render(
  <React.StrictMode>
    <App />
  </React.StrictMode>
);
