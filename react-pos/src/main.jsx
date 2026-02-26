import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import { injectMockDataLocally } from './mockData.js'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <App />
  </StrictMode>,
)

// Automatically inject mock data if we're not inside the BC iframe
if (!window.Microsoft || !window.Microsoft.Dynamics) {
  injectMockDataLocally();
}
