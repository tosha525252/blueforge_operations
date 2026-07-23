import { Link } from 'react-router-dom'
import ProductCard from '../components/ProductCard'
import SectionHeader from '../components/SectionHeader'

export default function Home() {
  return (
    <>
      <section className="hero">
        <div className="hero-glow glow-one" />
        <div className="hero-glow glow-two" />
        <div className="hero-copy">
          <p className="eyebrow">AI + automation engineering</p>
          <h1>Build a business that can <span>think, decide, and execute.</span></h1>
          <p className="hero-text">
            BlueForge Labs designs intelligent automation systems that connect people,
            processes, data, and AI into one coordinated operating layer.
          </p>
          <div className="button-row">
            <Link className="button" to="/demo">Try the live demo</Link>
            <Link className="button button-ghost" to="/solutions">Explore solutions</Link>
          </div>
          <div className="hero-proof">
            <span>Workflow orchestration</span>
            <span>AI decision systems</span>
            <span>Enterprise integrations</span>
          </div>
        </div>

        <div className="operations-visual" aria-label="BlueForge automation flow illustration">
          <div className="visual-topbar">
            <span />
            <span />
            <span />
            <strong>OPERATIONS CENTER</strong>
          </div>
          <div className="flow-stage">
            <div className="flow-node intake">01<br /><small>INTAKE</small></div>
            <div className="flow-line" />
            <div className="flow-node ai">AI<br /><small>DECISION</small></div>
            <div className="flow-line" />
            <div className="flow-router">
              <div>SALES</div>
              <div>SUPPORT</div>
              <div>ENGINEERING</div>
              <div>FINANCE</div>
            </div>
          </div>
          <div className="visual-status">
            <span><i className="status-dot" /> System operational</span>
            <span>99.98% success</span>
          </div>
        </div>
      </section>

      <section className="trust-strip">
        <span>MAKE</span>
        <span>n8n</span>
        <span>MONDAY</span>
        <span>OPENAI</span>
        <span>SUPABASE</span>
        <span>HUBSPOT</span>
      </section>

      <section className="section">
        <SectionHeader
          eyebrow="The BlueForge ecosystem"
          title="One company. Four intelligent systems."
          text="Each product solves a distinct business problem while sharing the same foundation: connected data, thoughtful automation, and decision-ready intelligence."
        />
        <div className="product-grid">
          <ProductCard
            number="01"
            label="Orchestrate"
            name="Operations Center"
            description="Receive, classify, route, execute, and monitor business events from one intelligent hub."
            to="/solutions/operations-center"
          />
          <ProductCard
            number="02"
            label="Prepare"
            name="BlueForge 8AM"
            description="Turn overnight activity into one concise executive briefing before the workday begins."
            to="/solutions/8am"
          />
          <ProductCard
            number="03"
            label="Design"
            name="BlueForge Architect"
            description="Transform a business need into requirements, architecture, risks, and an implementation plan."
            to="/solutions/architect"
          />
          <ProductCard
            number="04"
            label="Guide"
            name="BlueForge Beacon"
            description="Help educators coordinate planning, resources, communication, and instructional work."
            to="/solutions/beacon"
          />
        </div>
      </section>

      <section className="section split-section">
        <div>
          <p className="eyebrow">Designed as a real operating system</p>
          <h2>Not another collection of disconnected automations.</h2>
        </div>
        <div className="feature-list">
          <div><strong>01</strong><span><b>Understand</b> Normalize incoming data and interpret business intent.</span></div>
          <div><strong>02</strong><span><b>Decide</b> Apply AI classification, risk scoring, and business rules.</span></div>
          <div><strong>03</strong><span><b>Execute</b> Coordinate work across CRM, project, finance, and communication tools.</span></div>
          <div><strong>04</strong><span><b>Learn</b> Record outcomes, surface metrics, and improve future decisions.</span></div>
        </div>
      </section>

      <section className="cta-panel">
        <div>
          <p className="eyebrow">See the system work</p>
          <h2>Submit a request. Watch BlueForge route it.</h2>
        </div>
        <Link className="button button-light" to="/demo">Launch live demo</Link>
      </section>
    </>
  )
}
