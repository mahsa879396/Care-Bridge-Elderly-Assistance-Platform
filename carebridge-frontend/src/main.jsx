import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import LanguageProvider from './i18n/LanguageProvider.jsx'
import { readAccessibility, applyAccessibility } from './accessibility.js'

// Apply saved accessibility settings before the first drawing, so the page
// does not flash small and then grow.
applyAccessibility(readAccessibility())

createRoot(document.getElementById('root')).render(
  <StrictMode>
    {/* LanguageProvider gives the chosen language to every page */}
    <LanguageProvider>
      <App />
    </LanguageProvider>
  </StrictMode>,
)
