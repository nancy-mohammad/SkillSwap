import { Link } from 'react-router-dom'
import VerificationBadge from '../components/VerificationBadge'
import { CREDIT_RULE, STARTER_CREDITS } from '../data/sampleData'

// Features page ("Services/Features"): steps, credit rule, verification and the feature list.
// The "why" (problem, mission) lives on the About page.

const steps = [
  ['👤', 'Create your profile', 'Sign up and list the skills you want to learn.'],
  ['🎓', 'Prove what you teach', 'Add a skill to teach and submit a certificate or a SkillSwap assessment.'],
  ['📅', 'Book a session', 'Find a verified teacher, pick a time and meet online through Zoom.'],
  ['🔁', 'Earn and spend credits', 'Teaching earns credits. Spend them to learn something new.'],
]

const features = [
  ['🔍', 'Search & filters', 'Find teachers by skill, category, level and type of proof.'],
  ['🪪', 'Teacher profiles', 'Skills, availability, portfolio, reviews and verification details.'],
  ['📅', 'Booking', 'Request a date and time and follow each session from request to completion.'],
  ['💳', 'Credit wallet', 'Your balance, credits on hold, and a full transaction history.'],
  ['🎥', 'Online sessions', 'Each booking has a Zoom link you open with one Join button.'],
  ['⭐', 'Reviews', 'Learners rate teachers after every completed session.'],
]

const statuses = [
  ['Pending', 'Waiting for review. The skill is not visible yet.'],
  ['Needs information', 'The reviewer asked for more details.'],
  ['Verified', 'Approved. The skill is visible and bookable.'],
  ['Rejected', 'Not accepted. The reason is shown and a new proof can be submitted.'],
  ['Revoked', 'Was approved, then found invalid. The skill is hidden again.'],
]

export default function Features() {
  return (
    <>
      <section className="page-head">
        <div className="container">
          <p className="eyebrow">Features</p>
          <h1>How SkillSwap works</h1>
          <p className="lead">From creating your profile to your first session: the steps, the credit rule, how teachers are verified, and every feature in one place.</p>
        </div>
      </section>

      {/* 2. STEPS */}
      <section className="section">
        <div className="container">
          <h2>Four steps</h2>
          <ol className="grid grid-4 hiw-steps">
            {steps.map(([icon, title, text], i) => (
              <li key={title} className="card hiw-card">
                <span className="hiw-icon" aria-hidden="true">{icon}</span>
                <h3><span className="muted">{i + 1}.</span> {title}</h3>
                <p className="muted">{text}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* 3. CREDITS */}
      <section className="section alt">
        <div className="container">
          <h2>Credits, not money</h2>
          <p className="muted">A direct swap only works when two people want exactly what the other teaches. Credits remove that limit: teach anyone, learn from anyone.</p>
          <div className="grid grid-3">
            <div className="card"><span className="hiw-icon" aria-hidden="true">➕</span><h3>Teach</h3><p className="muted">Earn credits after each completed session.</p></div>
            <div className="card"><span className="hiw-icon" aria-hidden="true">➖</span><h3>Learn</h3><p className="muted">Spend credits to book any verified teacher. New members start with {STARTER_CREDITS} credits.</p></div>
            <div className="card"><span className="hiw-icon" aria-hidden="true">⚖️</span><h3>One rule for every skill</h3><p className="muted">{CREDIT_RULE}. Credits are held when you request a session and move when it is completed.</p></div>
          </div>
        </div>
      </section>

      {/* 4. VERIFICATION */}
      <section className="section" id="verification">
        <div className="container">
          <h2>How teachers are verified</h2>
          <p className="muted">Proof is required. To teach a skill, a member needs one approved proof for it. Nobody reviews their own submission.</p>
          <div className="grid grid-2">
            <div className="card">
              <VerificationBadge type="external" />
              <h3>External certificate</h3>
              <p className="muted">Certificates from universities, institutes or course platforms are checked with the issuer, using the official verification link, certificate ID or direct confirmation. A logo or stamp alone is never enough.</p>
            </div>
            <div className="card">
              <VerificationBadge type="internal" />
              <h3>SkillSwap assessment</h3>
              <p className="muted">For self-taught members: a portfolio review or practical task scored by our reviewers. It shows the skill was demonstrated, but it is not a university or industry certificate.</p>
            </div>
          </div>
          <h3 className="mt">Review statuses</h3>
          <ul className="status-list">
            {statuses.map(([s, d]) => (
              <li key={s}><span className={`status status-${s.toLowerCase().replace(/\s/g, '-')}`}>{s}</span> <span className="muted small">{d}</span></li>
            ))}
          </ul>
          <p className="mt"><Link to="/certificates" className="btn btn-primary">Verify a skill</Link></p>
        </div>
      </section>

      {/* 5. FEATURES */}
      <section className="section alt">
        <div className="container">
          <h2>Everything in one place</h2>
          <div className="grid grid-3">
            {features.map(([icon, t, d]) => (
              <div key={t} className="card">
                <span className="hiw-icon" aria-hidden="true">{icon}</span>
                <h3>{t}</h3>
                <p className="muted">{d}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  )
}
