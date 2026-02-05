import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css' // Keep this, but make sure index.css exists (even if empty)
import App from './App.jsx'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <App />
  </StrictMode>,
)
