import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import '@fontsource/gilda-display/latin-400.css'
import '@fontsource-variable/jost'
import './index.css'
import App from './App'

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <App />
  </StrictMode>,
)
