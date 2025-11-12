import React from 'react'
import { createRoot } from 'react-dom/client'
import { BrowserRouter } from 'react-router-dom'
import App from './App'
import './index.css'
import { PharmacyProvider } from './context/PharmacyContext'

createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <PharmacyProvider>
      <BrowserRouter>
        <App />
      </BrowserRouter>
    </PharmacyProvider>
  </React.StrictMode>
)
