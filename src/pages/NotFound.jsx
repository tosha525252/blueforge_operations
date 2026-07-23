import { Link } from 'react-router-dom'

export default function NotFound() {
  return (
    <section className="not-found">
      <p className="eyebrow">404</p>
      <h1>This page has not been forged yet.</h1>
      <Link className="button" to="/">Return home</Link>
    </section>
  )
}
