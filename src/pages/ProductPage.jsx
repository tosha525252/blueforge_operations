import { Link } from 'react-router-dom'

export default function ProductPage({ eyebrow, title, intro, bullets, metric }) {
  return (
    <>
      <section className="product-hero">
        <div>
          <p className="eyebrow">{eyebrow}</p>
          <h1>{title}</h1>
          <p>{intro}</p>
          <div className="button-row">
            <Link className="button" to="/demo">Experience the demo</Link>
            <Link className="button button-ghost" to="/contact">Discuss a project</Link>
          </div>
        </div>
        <div className="product-orbit">
          <div className="orbit-center">BF</div>
          <span className="orbit-item item-one">DATA</span>
          <span className="orbit-item item-two">AI</span>
          <span className="orbit-item item-three">WORK</span>
          <span className="orbit-item item-four">INSIGHT</span>
        </div>
      </section>

      <section className="section split-section product-detail">
        <div>
          <p className="eyebrow">What it does</p>
          <h2>{metric}</h2>
        </div>
        <div className="feature-list">
          {bullets.map((bullet, index) => (
            <div key={bullet}>
              <strong>{String(index + 1).padStart(2, '0')}</strong>
              <span>{bullet}</span>
            </div>
          ))}
        </div>
      </section>
    </>
  )
}
