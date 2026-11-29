import { Link } from 'react-router-dom'

export default function Footer() {
  const year = new Date().getFullYear()

  return (
    <footer className="footer">
      <div className="container">
        <div className="footer-top">
          <div className="footer-brand-col">
            <Link to="/" className="brand footer-brand">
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
            <p className="footer-tagline">Teach what you know, learn what you love. Powered by credits, not money.</p>
            <div className="footer-badges">
              <span className="footer-pill">100% Credit-Based</span>
              <span className="footer-pill green">Verified Teachers</span>
            </div>
            <Link to="/contact" className="footer-cta">Questions? Get in touch →</Link>
          </div>

          <div className="footer-col">
            <h4>Quick Links</h4>
            <ul>
              <li><Link to="/explore">Explore Skills</Link></li>
              <li><Link to="/about">About</Link></li>
              <li><Link to="/features">Features</Link></li>
              <li><Link to="/register">Join Free</Link></li>
            </ul>
          </div>

          <div className="footer-col">
            <h4>Account</h4>
            <ul>
              <li><Link to="/login">Sign In</Link></li>
              <li><Link to="/dashboard">Dashboard</Link></li>
              <li><Link to="/certificates">Verify a Skill</Link></li>
              <li><Link to="/contact#faq">Help &amp; FAQ</Link></li>
            </ul>
          </div>
        </div>

        <div className="footer-bottom">
          <span>© {year} SkillSwap</span>
        </div>
      </div>
    </footer>
  )
}
