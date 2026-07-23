import { Routes, Route } from 'react-router-dom'
import Layout from './components/Layout'
import Home from './pages/Home'
import Solutions from './pages/Solutions'
import ProductPage from './pages/ProductPage'
import Portfolio from './pages/Portfolio'
import About from './pages/About'
import Contact from './pages/Contact'
import Demo from './pages/Demo'
import Dashboard from './pages/Dashboard'
import NotFound from './pages/NotFound'

const productContent = {
  operations: {
    eyebrow: 'Enterprise orchestration',
    title: 'BlueForge Operations Center',
    intro:
      'A centralized intelligence layer that receives business events, classifies intent, routes work, coordinates systems, and records every outcome.',
    bullets: [
      'AI-powered intake, classification, prioritization, and routing',
      'Department-specific workflows for sales, support, engineering, and finance',
      'Human approvals, exception handling, audit logs, and escalation paths',
      'Live operational metrics and executive-level visibility'
    ],
    metric: 'One intelligent hub. Every business workflow.'
  },
  eightam: {
    eyebrow: 'Executive intelligence',
    title: 'BlueForge 8AM',
    intro:
      'A personalized morning command briefing that turns scattered systems into one clear view of priorities, risks, meetings, and business performance.',
    bullets: [
      'Daily summaries across CRM, support, calendar, finance, and projects',
      'Critical risk and deadline detection',
      'Role-based briefings for leaders, teams, and operators',
      'Recommended priorities and next actions'
    ],
    metric: 'Know what matters before the workday begins.'
  },
  architect: {
    eyebrow: 'AI solution design',
    title: 'BlueForge Architect',
    intro:
      'An interactive project architect that transforms a business need into requirements, implementation plans, architecture diagrams, risks, and delivery tasks.',
    bullets: [
      'Guided discovery and requirements generation',
      'System architecture and integration mapping',
      'Timeline, effort, dependency, and risk planning',
      'Automatic project workspace and backlog creation'
    ],
    metric: 'From idea to implementation blueprint.'
  },
  beacon: {
    eyebrow: 'Education workflow intelligence',
    title: 'BlueForge Beacon',
    intro:
      'An organizational assistant for educators that connects planning, grading, resources, communication, and instructional priorities.',
    bullets: [
      'Lesson and resource organization',
      'Assignment, grading, and deadline workflows',
      'Classroom communication assistance',
      'Reusable teaching assets and planning intelligence'
    ],
    metric: 'Less administrative work. More time to teach.'
  }
}

export default function App() {
  return (
    <Routes>
      <Route element={<Layout />}>
        <Route index element={<Home />} />
        <Route path="/solutions" element={<Solutions />} />
        <Route path="/solutions/operations-center" element={<ProductPage {...productContent.operations} />} />
        <Route path="/solutions/8am" element={<ProductPage {...productContent.eightam} />} />
        <Route path="/solutions/architect" element={<ProductPage {...productContent.architect} />} />
        <Route path="/solutions/beacon" element={<ProductPage {...productContent.beacon} />} />
        <Route path="/portfolio" element={<Portfolio />} />
        <Route path="/about" element={<About />} />
        <Route path="/contact" element={<Contact />} />
        <Route path="/demo" element={<Demo />} />
        <Route path="/dashboard" element={<Dashboard />} />
        <Route path="*" element={<NotFound />} />
      </Route>
    </Routes>
  )
}
