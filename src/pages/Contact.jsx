import { useState } from 'react'

export default function Contact() {
  const [sent, setSent] = useState(false)

  const submit = (event) => {
    event.preventDefault()
    setSent(true)
  }

  return (
    <section className="contact-layout page-section">
      <div>
        <p className="eyebrow">Contact</p>
        <h1>Let’s design what should happen next.</h1>
        <p>
          Share the process, bottleneck, or system you want to improve. BlueForge will help
          turn it into a practical automation architecture.
        </p>
        <div className="contact-notes">
          <span>Automation strategy</span>
          <span>AI agents</span>
          <span>Make.com and n8n</span>
          <span>Monday.com solutions</span>
        </div>
      </div>
      <form className="panel-form" onSubmit={submit}>
        {sent ? (
          <div className="success-state">
            <span>✓</span>
            <h2>Message ready.</h2>
            <p>Connect this form to your email service or Make webhook when you deploy.</p>
          </div>
        ) : (
          <>
            <label>Name<input required name="name" placeholder="Your name" /></label>
            <label>Email<input required type="email" name="email" placeholder="you@company.com" /></label>
            <label>Company<input name="company" placeholder="Company name" /></label>
            <label>What would you like to automate?<textarea required name="message" rows="6" placeholder="Describe the process, challenge, or goal." /></label>
            <button className="button" type="submit">Send inquiry</button>
          </>
        )}
      </form>
    </section>
  )
}
