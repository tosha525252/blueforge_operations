import { useMemo, useState } from 'react'
import { Link } from 'react-router-dom'

const initialForm = {
  source: 'Website',
  company: 'Acme Manufacturing',
  name: 'Jordan Smith',
  email: 'jordan@acme.example',
  departmentHint: 'Let AI decide',
  priority: 'Normal',
  subject: 'Customer portal is unavailable',
  message: 'Our customer portal is returning a 500 error and customers cannot log in.'
}

function classify(text) {
  const normalized = text.toLowerCase()
  if (/(500|bug|error|portal|login|outage|api)/.test(normalized)) return { department: 'Engineering', priority: 'Critical', confidence: 98 }
  if (/(invoice|billing|payment|refund|charge)/.test(normalized)) return { department: 'Finance', priority: 'High', confidence: 96 }
  if (/(buy|pricing|demo|proposal|quote|sales)/.test(normalized)) return { department: 'Sales', priority: 'Normal', confidence: 94 }
  return { department: 'Support', priority: 'Normal', confidence: 91 }
}

export default function Demo() {
  const [form, setForm] = useState(initialForm)
  const [loading, setLoading] = useState(false)
  const [result, setResult] = useState(null)
  const webhookUrl = import.meta.env.VITE_MAKE_WEBHOOK_URL

  const requestId = useMemo(
    () => `BF-${new Date().getFullYear()}-${Math.floor(1000 + Math.random() * 9000)}`,
    []
  )

  const update = (event) => {
    const { name, value } = event.target
    setForm((current) => ({ ...current, [name]: value }))
  }

  const submit = async (event) => {
    event.preventDefault()
    setLoading(true)
    setResult(null)

    const payload = {
      requestId,
      submittedAt: new Date().toISOString(),
      ...form
    }

    try {
      if (webhookUrl) {
        const response = await fetch(webhookUrl, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(payload)
        })
        if (!response.ok) throw new Error(`Webhook returned ${response.status}`)
      } else {
        await new Promise((resolve) => setTimeout(resolve, 1300))
      }

      const ai = classify(`${form.subject} ${form.message}`)
      setResult({
        ...ai,
        requestId,
        actions:
          ai.department === 'Engineering'
            ? ['Incident record created', 'Engineering team notified', 'Customer acknowledgement prepared']
            : ai.department === 'Finance'
            ? ['Finance case created', 'Accounting notified', 'Documentation requested']
            : ai.department === 'Sales'
            ? ['Opportunity created', 'Sales owner assigned', 'Follow-up scheduled']
            : ['Support ticket created', 'Support team notified', 'Customer reply prepared']
      })
    } catch (error) {
      setResult({ error: error.message })
    } finally {
      setLoading(false)
    }
  }

  return (
    <section className="demo-section">
      <div className="demo-heading">
        <p className="eyebrow">Interactive workflow</p>
        <h1>Submit a business request to BlueForge.</h1>
        <p>
          The demo sends structured data to your Make webhook when configured. Without a
          webhook, it runs in presentation mode so the interface remains fully demonstrable.
        </p>
      </div>

      <div className="demo-grid">
        <form className="panel-form demo-form" onSubmit={submit}>
          <div className="form-row">
            <label>Source
              <select name="source" value={form.source} onChange={update}>
                <option>Website</option><option>Email</option><option>Internal employee</option><option>API partner</option>
              </select>
            </label>
            <label>Priority
              <select name="priority" value={form.priority} onChange={update}>
                <option>Low</option><option>Normal</option><option>High</option><option>Critical</option>
              </select>
            </label>
          </div>
          <label>Company<input name="company" value={form.company} onChange={update} required /></label>
          <div className="form-row">
            <label>Name<input name="name" value={form.name} onChange={update} required /></label>
            <label>Email<input type="email" name="email" value={form.email} onChange={update} required /></label>
          </div>
          <label>Department
            <select name="departmentHint" value={form.departmentHint} onChange={update}>
              <option>Let AI decide</option><option>Sales</option><option>Support</option><option>Engineering</option><option>Finance</option>
            </select>
          </label>
          <label>Subject<input name="subject" value={form.subject} onChange={update} required /></label>
          <label>Request<textarea name="message" value={form.message} onChange={update} rows="5" required /></label>
          <button className="button" type="submit" disabled={loading}>
            {loading ? 'BlueForge is processing…' : 'Submit to BlueForge'}
          </button>
          <p className="form-caption">
            Mode: <strong>{webhookUrl ? 'Live Make webhook' : 'Portfolio simulation'}</strong>
          </p>
        </form>

        <div className="result-panel">
          {!result && !loading && (
            <div className="empty-result">
              <div className="pulse-ring"><span>BF</span></div>
              <h2>Operations Center ready</h2>
              <p>Your request will be validated, classified, routed, and logged.</p>
            </div>
          )}

          {loading && (
            <div className="processing">
              <div className="processing-line active"><span>01</span> Validating event</div>
              <div className="processing-line active"><span>02</span> Checking duplicate history</div>
              <div className="processing-line active"><span>03</span> Running AI classification</div>
              <div className="processing-line"><span>04</span> Routing department actions</div>
            </div>
          )}

          {result?.error && (
            <div className="error-state">
              <h2>Webhook error</h2>
              <p>{result.error}</p>
              <p>Confirm the scenario is listening and CORS is permitted, or use a backend proxy.</p>
            </div>
          )}

          {result && !result.error && (
            <div className="processed-result">
              <div className="result-check">✓</div>
              <p className="eyebrow">Request processed</p>
              <h2>{result.department}</h2>
              <div className="result-stats">
                <div><span>Reference</span><strong>{result.requestId}</strong></div>
                <div><span>Priority</span><strong>{result.priority}</strong></div>
                <div><span>AI confidence</span><strong>{result.confidence}%</strong></div>
              </div>
              <h3>Actions completed</h3>
              <ul className="action-list">
                {result.actions.map((action) => <li key={action}>✓ {action}</li>)}
              </ul>
              <Link className="text-link" to="/dashboard">View operations dashboard →</Link>
            </div>
          )}
        </div>
      </div>
    </section>
  )
}
