// LESSON 15: React Router. App is now a TABLE: "for this URL, show this page".
import { Routes, Route } from 'react-router'
import Layout from './components/Layout.jsx'
import DashboardPage from './pages/DashboardPage.jsx'
import ExpensesPage from './pages/ExpensesPage.jsx'
import NewExpensePage from './pages/NewExpensePage.jsx'
import ExpenseDetailsPage from './pages/ExpenseDetailsPage.jsx'
import NotFoundPage from './pages/NotFoundPage.jsx'

function App() {
  return (
    <Routes>
      {/* A LAYOUT route (no path): Layout shows the header + nav on every page,
          and puts the matching child page where it has <Outlet />. */}
      <Route element={<Layout />}>
        <Route index element={<DashboardPage />} />                  {/* /               */}
        <Route path="expenses" element={<ExpensesPage />} />         {/* /expenses       */}
        <Route path="expenses/new" element={<NewExpensePage />} />   {/* /expenses/new   */}
        <Route path="expenses/:id" element={<ExpenseDetailsPage />} /> {/* /expenses/1, /expenses/abc… */}
        <Route path="*" element={<NotFoundPage />} />                {/* anything else   */}
      </Route>
    </Routes>
  )
}

export default App
