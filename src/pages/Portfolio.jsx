import { Link } from 'react-router-dom'
import SectionHeader from '../components/SectionHeader'

const projects = [
  {
    tag: 'MAKE.COM + OPENAI',
    title: 'Operations Center — Intake & Routing Hub',
    text: 'A 29-module enterprise workflow with validation, deduplication, AI classification, department routing, operational alerts, and audit logging.'
  },
  {
    tag: 'AI + WORKFLOW DESIGN',
    title: 'BlueForge Architect',
    text: 'A guided system that converts business goals into requirements, architecture plans, implementation tasks, risks, and delivery documentation.'
  },
  {
    tag: 'EXECUTIVE INTELLIGENCE',
    title: 'BlueForge 8AM',
    text: 'A morning briefing engine that consolidates business activity, detects risk, and recommends the day’s highest-value priorities.'
  }
]

export default function Portfolio() {
  return (
    <section className="page-section">
      <SectionHeader
        eyebrow="Selected work"
        title="Automation built around real business outcomes."
        text="The portfolio focuses on architecture, orchestration, explainability, resilience, and measurable operational value."
      />
      <div className="case-grid">
        {projects.map((project, index) => (
          <article className="case-card" key={project.title}>
            <div className="case-visual">
              <span>{String(index + 1).padStart(2, '0')}</span>
              <div className="mini-flow"><i /><i /><i /><i /></div>
            </div>
            <p className="eyebrow">{project.tag}</p>
            <h3>{project.title}</h3>
            <p>{project.text}</p>
          </article>
        ))}
      </div>
      <div className="inline-cta">
        <p>Ready to see the workflow in action?</p>
        <Link className="button" to="/demo">Open the live demo</Link>
      </div>
    </section>
  )
}
