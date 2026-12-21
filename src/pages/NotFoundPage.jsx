import { Link, useLocation } from 'react-router'
import './pages.css'

// URL: anything that didn't match another route (path="*")
function NotFoundPage() {
  const location = useLocation() // the current URL
  return (
    <div className="card page-narrow">
      <h2 className="page-title">Page not found</h2>
      <p className="muted">
        Nothing lives at <code>{location.pathname}</code>.{' '}
        <Link to="/" className="link">Go to the dashboard</Link>
      </p>
    </div>
  )
}

export default NotFoundPage
