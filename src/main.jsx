import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { BrowserRouter } from 'react-router'
import './index.css'
import App from './App.jsx'
import { ExpensesProvider } from './state/ExpensesProvider.jsx'

// BrowserRouter: watches the URL in the address bar and lets every component
//                inside it use routes, links and router hooks.
// ExpensesProvider: shares the expenses with every page (lesson 13).
createRoot(document.getElementById('root')).render(
  <StrictMode>
    <BrowserRouter>
      <ExpensesProvider>
        <App />
      </ExpensesProvider>
    </BrowserRouter>
  </StrictMode>,
)
