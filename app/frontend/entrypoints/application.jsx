import React from 'react';
import { createRoot } from 'react-dom/client';
import App from '../App.jsx';

document.addEventListener('DOMContentLoaded', () => {
  const rootElement = document.getElementById('react-root');
  if (rootElement) {
    createRoot(rootElement).render(<App />)
  }
})
