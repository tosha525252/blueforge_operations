import { Link } from 'react-router-dom'

export default function About() {
  return (
    <section className="about-layout page-section">
      <div className="about-intro">
        <p className="eyebrow">About BlueForge Labs</p>
        <h1>Built by an engineer who sees the whole system.</h1>
        <p>
          BlueForge Labs was founded by Natosha Caldwell, a software automation engineer
          with decades of experience across software development, systems thinking,
          project leadership, education, and business workflow design.
        </p>
        <p>
          The mission is simple: replace fragmented, repetitive work with intelligent
          systems that give people clarity, consistency, and time to focus on higher-value decisions.
        </p>
        <Link className="button" to="/contact">Start a conversation</Link>
      </div>
      <aside className="founder-card">
        <div className="founder-monogram">NC</div>
        <p className="eyebrow">Founder</p>
        <h2>Natosha Caldwell</h2>
        <p>Software Automation Engineer</p>
        <blockquote>
          “I don’t just automate tasks. I engineer systems that help businesses think,
          decide, and execute.”
        </blockquote>
      </aside>
    </section>
  )
}
