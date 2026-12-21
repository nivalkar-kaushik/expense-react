import { NavLink, Link, Outlet } from 'react-router'
import Header from './Header.jsx'
import './Layout.css'

// Shown on EVERY page. Only the part at <Outlet /> changes between pages.
function Layout() {
  return (
    <main className="app">
      <Header />

      <nav className="nav">
        {/* NavLink adds class="active" when its URL matches. `end` = only exactly "/" */}
        <NavLink to="/" end className="nav__link">
          Dashboard
        </NavLink>
        <NavLink to="/expenses" className="nav__link">
          Expenses
        </NavLink>
        <Link to="/expenses/new" className="nav__add">
          + Add expense
        </Link>
      </nav>

      {/* The current page appears here */}
      <Outlet />
    </main>
  )
}

export default Layout
