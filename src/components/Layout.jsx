import { useState } from 'react'
import { Link, NavLink, Outlet } from 'react-router-dom'

const navClass = ({ isActive }) => (isActive ? 'nav-link active' : 'nav-link')

export default function Layout() {
  const [open, setOpen] = useState(false)

  const close = () => setOpen(false)

  return (
    <div className="site-shell">
      <header className="site-header">
        <Link className="brand" to="/" onClick={close} aria-label="BlueForge Labs home">
          <span className="brand-mark" aria-hidden="true">B</span>
          <span>
            <strong>BlueForge</strong>
            <small>LABS</small>
          </span>
        </Link>

        <button
          className="menu-button"
          type="button"
          aria-expanded={open}
          aria-label="Toggle navigation"
          onClick={() => setOpen(!open)}
        >
          <span />
          <span />
          <span />
        </button>

        <nav className={open ? 'main-nav open' : 'main-nav'}>
          <NavLink className={navClass} to="/solutions" onClick={close}>Solutions</NavLink>
          <NavLink className={navClass} to="/portfolio" onClick={close}>Portfolio</NavLink>
          <NavLink className={navClass} to="/about" onClick={close}>About</NavLink>
          <NavLink className={navClass} to="/contact" onClick={close}>Contact</NavLink>
          <NavLink className="button button-small" to="/demo" onClick={close}>Live Demo</NavLink>
        </nav>
      </header>

      <main>
        <Outlet />
      </main>

      <footer className="site-footer">
        <div>
          <Link className="brand footer-brand" to="/">
            <span className="brand-mark" aria-hidden="true">B</span>
            <span><strong>BlueForge</strong><small>LABS</small></span>
          </Link>
          <p>Intelligent systems that help businesses think, decide, and execute.</p>
        </div>
        <div className="footer-links">
          <Link to="/solutions">Solutions</Link>
          <Link to="/demo">Try BlueForge</Link>
          <Link to="/dashboard">Dashboard</Link>
          <Link to="/contact">Contact</Link>
        </div>
        <p className="copyright">© 2026 BlueForge Labs. Built by Natosha Caldwell.</p>
      </footer>
    </div>
  )
}
