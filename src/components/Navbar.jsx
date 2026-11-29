import { useState, useEffect } from 'react'
import { NavLink, Link, useNavigate, useLocation } from 'react-router-dom'
import { useApp } from '../context/AppContext'
import ThemeToggle from './ThemeToggle'

export default function Navbar() {
  const [open, setOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const { state, dispatch, available } = useApp()
  const navigate = useNavigate()
  const { pathname } = useLocation()

  const close = () => setOpen(false)

  useEffect(() => {
    close()
  }, [pathname])

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  const publicLinks = [
    { to: '/', label: 'Home' },
    { to: '/explore', label: 'Explore' },
    { to: '/about', label: 'About' },
    { to: '/features', label: 'Features' },
    { to: '/contact', label: 'Contact' },
  ]

  return (
    <header className={`navbar${scrolled ? ' navbar-scrolled' : ''}`}>
      <div className="container navbar-inner">
        <Link to="/" className="brand" onClick={close} aria-label="SkillSwap Home">
          <span className="brand-mark" aria-hidden="true">
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round">
              <path d="M7 10l5-6 5 6" />
              <path d="M17 14l-5 6-5-6" />
            </svg>
          </span>
          <span className="brand-text">
            Skill<span className="brand-accent">Swap</span>
          </span>
        </Link>

        <ThemeToggle />

        <button
          type="button"
          className="nav-toggle"
          aria-expanded={open}
          aria-controls="nav-menu"
          aria-label={open ? 'Close navigation menu' : 'Open navigation menu'}
          onClick={() => setOpen((prev) => !prev)}
        >
          <span className={`hamburger${open ? ' is-open' : ''}`} aria-hidden="true">
            <span />
            <span />
            <span />
          </span>
          <span className="nav-toggle-text">{open ? 'Close' : 'Menu'}</span>
        </button>

        <nav id="nav-menu" className={`nav-menu${open ? ' open' : ''}`} aria-label="Main navigation">
          <ul className="nav-links">
            {publicLinks.map(({ to, label }) => (
              <li key={to}>
                <NavLink
                  to={to}
                  end={to === '/'}
                  onClick={close}
                  className={({ isActive }) => `nav-link${isActive ? ' active' : ''}`}
                >
                  {label}
                </NavLink>
              </li>
            ))}
          </ul>

          <div className="nav-actions">
            {state.user ? (
              <>
                <Link to="/dashboard" className="credit-pill" title="Credits available to spend" onClick={close}>
                  <span className="credit-dot" aria-hidden="true" />
                  <span>{available} credits</span>
                </Link>
                <NavLink
                  to="/dashboard"
                  onClick={close}
                  className={({ isActive }) => `nav-link${isActive ? ' active' : ''}`}
                >
                  Dashboard
                </NavLink>
                <button
                  type="button"
                  className="btn btn-outline btn-sm"
                  onClick={() => {
                    dispatch({ type: 'LOGOUT' })
                    close()
                    navigate('/')
                  }}
                >
                  Log out
                </button>
              </>
            ) : (
              <>
                <Link to="/login" className="btn btn-ghost btn-sm" onClick={close}>
                  Sign in
                </Link>
                <Link to="/register" className="btn btn-primary btn-sm nav-cta" onClick={close}>
                  Join free
                </Link>
              </>
            )}
          </div>
        </nav>
      </div>
    </header>
  )
}