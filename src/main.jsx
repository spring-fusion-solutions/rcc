import React from 'react'
import { createRoot } from 'react-dom/client'
import App from './App'
import ErrorBoundary from './ErrorBoundary'
import './index.css'

// Quick runtime check — will show in browser console and briefly tint background
console.log('main.jsx loaded')
try { document.body.style.backgroundColor = '#f6fff6' } catch (e) {}

createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <ErrorBoundary>
      <App />
    </ErrorBoundary>
  </React.StrictMode>
)
