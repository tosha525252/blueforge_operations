import { Link } from 'react-router-dom'

export default function ProductCard({ number, name, label, description, to }) {
  return (
    <article className="product-card">
      <div className="card-number">{number}</div>
      <p className="eyebrow">{label}</p>
      <h3>{name}</h3>
      <p>{description}</p>
      <Link className="text-link" to={to}>Explore solution <span>→</span></Link>
    </article>
  )
}
