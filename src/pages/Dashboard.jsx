const metrics = [
  ['Requests today', '127', '+18%'],
  ['AI decisions', '127', '100%'],
  ['Avg. response', '2.3 sec', '-0.4 sec'],
  ['Automation health', '99.8%', 'Operational'],
  ['Open incidents', '3', '1 critical'],
  ['Revenue influenced', '$41.2K', '+12%']
]

const activity = [
  ['BF-4821', 'Engineering', 'Portal outage', 'Critical', 'Now'],
  ['BF-4820', 'Sales', 'Enterprise demo request', 'High', '2 min'],
  ['BF-4819', 'Finance', 'Duplicate invoice review', 'Normal', '5 min'],
  ['BF-4818', 'Support', 'Account access request', 'Normal', '8 min']
]

export default function Dashboard() {
  return (
    <section className="dashboard-page">
      <div className="dashboard-header">
        <div>
          <p className="eyebrow">Live operations</p>
          <h1>BlueForge Operations Center</h1>
        </div>
        <div className="system-pill"><i /> All systems operational</div>
      </div>

      <div className="metrics-grid">
        {metrics.map(([label, value, detail]) => (
          <article className="metric-card" key={label}>
            <span>{label}</span>
            <strong>{value}</strong>
            <small>{detail}</small>
          </article>
        ))}
      </div>

      <div className="dashboard-grid">
        <article className="dashboard-panel volume-panel">
          <div className="panel-heading"><h2>Request volume</h2><span>Last 7 days</span></div>
          <div className="bar-chart">
            {[42, 58, 49, 76, 68, 91, 83].map((height, index) => (
              <div key={index}><i style={{ height: `${height}%` }} /><span>{['M','T','W','T','F','S','S'][index]}</span></div>
            ))}
          </div>
        </article>

        <article className="dashboard-panel">
          <div className="panel-heading"><h2>Department distribution</h2><span>Today</span></div>
          <div className="donut-wrap">
            <div className="donut"><span>127<small>requests</small></span></div>
            <ul className="legend">
              <li><i className="legend-one" /> Support <strong>41%</strong></li>
              <li><i className="legend-two" /> Sales <strong>28%</strong></li>
              <li><i className="legend-three" /> Engineering <strong>21%</strong></li>
              <li><i className="legend-four" /> Finance <strong>10%</strong></li>
            </ul>
          </div>
        </article>
      </div>

      <article className="dashboard-panel activity-panel">
        <div className="panel-heading"><h2>Recent activity</h2><span>Real-time feed</span></div>
        <div className="activity-table">
          <div className="table-row table-head"><span>ID</span><span>Department</span><span>Request</span><span>Priority</span><span>Time</span></div>
          {activity.map((row) => (
            <div className="table-row" key={row[0]}>
              {row.map((cell, index) => <span key={cell} className={index === 3 ? `priority priority-${cell.toLowerCase()}` : ''}>{cell}</span>)}
            </div>
          ))}
        </div>
      </article>
    </section>
  )
}
