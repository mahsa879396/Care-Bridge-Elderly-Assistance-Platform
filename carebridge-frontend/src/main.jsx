import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import LanguageProvider from './i18n/LanguageProvider.jsx'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    {/* LanguageProvider gives the chosen language to every page */}
    <LanguageProvider>
      <App />
    </LanguageProvider>
  </StrictMode>,
)
