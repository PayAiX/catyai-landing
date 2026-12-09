import { StrictMode } from 'react'
import { createRoot, hydrateRoot } from 'react-dom/client'
import { BrowserRouter } from 'react-router-dom'
import { HelmetProvider } from 'react-helmet-async'
import './index.css'
import App from './App.jsx'

const app = (
  <StrictMode>
    <HelmetProvider>
      <BrowserRouter>
        <App />
      </BrowserRouter>
    </HelmetProvider>
  </StrictMode>
)

// Paginile prerandate cu graniță Suspense marcată (scripts/prerender.mjs) se hidratează: HTML-ul
// static rămâne pe ecran și React doar îl preia (fără a doua randare a hero-ului, LCP-ul nu mai
// așteaptă JavaScript-ul). Celelalte rute se randează pe client, ca înainte.
const container = document.getElementById('root')
const shell = container.firstElementChild
const isPrerendered = shell?.className === 'min-h-screen' && shell.firstChild?.nodeType === Node.COMMENT_NODE && shell.firstChild.data === '$'

// Se hidratează doar paginile comerciale (CommerceShell, clasa `cc`): își iau limba din URL, deci HTML-ul
// prerandat e identic cu ce randează clientul. Paginile vechi își aleg limba din localStorage/navigator
// (LanguageProvider) și se randează pe client, ca înainte, fără nepotrivire la hidratare.
const isCommercePage = !!container.querySelector('.cc')
const canHydrate = isPrerendered && isCommercePage

if (canHydrate) {
  hydrateRoot(container, app, {
    onRecoverableError: (error) => console.error('[hydrate] HTML-ul prerandat a fost înlocuit pe client', { message: error?.message }),
  })
} else {
  createRoot(container).render(app)
}
