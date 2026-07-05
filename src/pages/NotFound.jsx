import { Link } from 'react-router-dom'

function NotFound() {
  return (
    <div className="page-shell page-shell--centered">
      <div className="container not-found">
        <h1>404</h1>
        <h2>The page you’re looking for is unavailable.</h2>
        <p>Return home and continue your journey with Apex Fitness.</p>
        <Link to="/" className="button button--primary">Go Home</Link>
      </div>
    </div>
  )
}

export default NotFound
