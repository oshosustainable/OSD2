import { Link } from 'react-router-dom'

const NotFound = () => (
  <section className="section not-found">
    <div className="container">
      <p className="eyebrow">Error 404</p>
      <h1>Page not found</h1>
      <p className="section-lead">The page you are looking for does not exist or has moved.</p>
      <Link className="btn btn-primary" to="/">Return to homepage</Link>
    </div>
  </section>
)

export default NotFound
