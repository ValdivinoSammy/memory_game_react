import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { FlipProvider } from './context/FlipContext.jsx'
import './index.css'
import App from './App.jsx'

if (import.meta.env.PROD && !['windows', 'android'].includes(import.meta.env.MODE) && 'serviceWorker' in navigator) {
  navigator.serviceWorker.register(`${import.meta.env.BASE_URL}sw.js`).catch(console.error)
}

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <FlipProvider>
      <App />
    </FlipProvider>
  </StrictMode>,
)
