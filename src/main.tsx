/**
 * Main Entry Point
 * 
 * This file initializes the React application and mounts it to the DOM.
 * It also imports global styles that apply to the entire application.
 */

import React from 'react';
import ReactDOM from 'react-dom/client';
import App from './App';
import './styles/index.css';

// Mount the React application to the root DOM element
ReactDOM.createRoot(document.getElementById('root')!).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>
);
