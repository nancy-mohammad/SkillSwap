import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { useApp } from '../context/AppContext'
import VerificationBadge from '../components/VerificationBadge'
import BookingItem from '../components/BookingItem'
import { getTeachers } from '../services/api'
import { CREDIT_RULE } from '../data/sampleData'

export default function Dashboard() {
  const { state, dispatch, balance, held, available, myVerification } = useApp()
  const myCerts = state.certificates.filter((c) => c.userId === 'me')
  const [activeTab, setActiveTab] = useState('dashboard')
  const [searchQuery, setSearchQuery] = useState('')
  const [selectedDay, setSelectedDay] = useState('Wed')
  const navigate = useNavigate()

  const handleSearch = (e) => {
    e.preventDefault()
    navigate(searchQuery.trim() ? `/explore?q=${encodeURIComponent(searchQuery.trim())}` : '/explore')
  }

  const weekDays = [
    { day: 'Mon', num: '22' },
    { day: 'Tue', num: '23' },
    { day: 'Wed', num: '24' },
    { day: 'Thu', num: '25' },
    { day: 'Fri', num: '26' },
  ]

  const sampleMentors = getTeachers().slice(0, 3)
  const active = state.bookings.filter((b) => b.status === 'Pending' || b.status === 'Accepted')

  return (
    <div className="saas-dash-layout">
      {/* 1. LEFT CLEAN SIDEBAR */}
      <aside className="saas-sidebar" aria-label="Dashboard menu">
        <nav className="saas-nav">
          <button
            type="button"
            className={`saas-nav-item${activeTab === 'dashboard' ? ' is-active' : ''}`}
            onClick={() => setActiveTab('dashboard')}
          >
            <span className="saas-icon">⊞</span>
            <span>Dashboard</span>
          </button>

          <button
            type="button"
            className={`saas-nav-item${activeTab === 'lessons' ? ' is-active' : ''}`}
            onClick={() => setActiveTab('lessons')}
          >
            <span className="saas-icon">📅</span>
            <span>My Lessons</span>
          </button>

          <button
            type="button"
            className={`saas-nav-item${activeTab === 'wallet' ? ' is-active' : ''}`}
            onClick={() => setActiveTab('wallet')}
          >
            <span className="saas-icon">💳</span>
            <span>Credit Wallet</span>
          </button>

          <button
            type="button"
            className={`saas-nav-item${activeTab === 'certificates' ? ' is-active' : ''}`}
            onClick={() => setActiveTab('certificates')}
          >
            <span className="saas-icon">🎓</span>
            <span>Certificates</span>
          </button>

          {state.user.isAdmin && (
            <Link to="/admin" className="saas-nav-item">
              <span className="saas-icon">🛡️</span>
              <span>Admin Panel</span>
            </Link>
          )}

        </nav>

        <div className="saas-sidebar-footer">
          <button
            type="button"
            className="saas-logout-btn"
            onClick={() => {
              dispatch({ type: 'LOGOUT' })
              navigate('/')
            }}
          >
            <span>↪</span>
            <span>Log out</span>
          </button>
        </div>
      </aside>

      {/* 2. CENTER MAIN WORKSPACE */}
      <main className="saas-center">
        {/* TOP SEARCH + ADD NEW BAR */}
        <div className="saas-topbar">
          <form className="saas-search-box" onSubmit={handleSearch}>
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search skills, mentors, or topics..."
              aria-label="Search skills"
            />
            <button type="submit" aria-label="Search">🔍</button>
          </form>

          <Link to="/explore" className="btn btn-primary btn-sm">
            + Book a Skill
          </Link>
        </div>

        {/* WELCOME HERO BANNER */}
        <div className="saas-welcome-banner">
          <div className="saas-welcome-text">
            <h2>Good Day, {state.user.name}</h2>
            <p>
              You have <strong>{available} credit{available === 1 ? '' : 's'}</strong> available{held > 0 ? ` (${held} on hold for requested sessions)` : ''} and{' '}
              <strong>{active.length} active lesson{active.length === 1 ? '' : 's'}</strong>.
              Teach what you know to earn more credits!
            </p>
            <div className="row-actions" style={{ marginTop: '14px' }}>
              <button
                type="button"
                className="saas-banner-btn"
                onClick={() => setActiveTab('lessons')}
              >
                My Lessons ({active.length})
              </button>
              <Link to="/certificates" className="saas-banner-link">
                Verify a Skill →
              </Link>
            </div>
          </div>

          <div className="saas-welcome-badge" aria-hidden="true">
            <div className="welcome-circle-art">⇄</div>
          </div>
        </div>

        {/* OVERVIEW TAB CONTENT */}
        {activeTab === 'dashboard' && (
          <>
            {/* 4 PASTEL CATEGORY SUMMARY CARDS */}
            <div className="saas-section-row">
              <h3>Your SkillSwap Summary</h3>
              <button type="button" className="link-btn small" onClick={() => setActiveTab('wallet')}>
                View Wallet
              </button>
            </div>

            <div className="saas-kpi-grid">
              <button type="button" className="saas-kpi-card" onClick={() => setActiveTab('wallet')}>
                <span className="kpi-icon-box kpi-blue">💳</span>
                <strong>{available} Credits</strong>
                <span className="muted small">Available ({balance} total)</span>
              </button>

              <button type="button" className="saas-kpi-card" onClick={() => setActiveTab('lessons')}>
                <span className="kpi-icon-box kpi-green">📅</span>
                <strong>{active.length} Lessons</strong>
                <span className="muted small">Upcoming Sessions</span>
              </button>

              <button type="button" className="saas-kpi-card" onClick={() => setActiveTab('certificates')}>
                <span className="kpi-icon-box kpi-pink">🎓</span>
                <strong>{myCerts.length} Certs</strong>
                <span className="muted small">Submitted Proofs</span>
              </button>

              <Link to="/explore" className="saas-kpi-card">
                <span className="kpi-icon-box kpi-yellow">⇄</span>
                <strong>Credit rule</strong>
                <span className="muted small">{CREDIT_RULE}</span>
              </Link>
            </div>

            {/* LESSON PROGRESS TABLE */}
            <div className="saas-section-row mt">
              <h3>Lesson Progress</h3>
              <button type="button" className="link-btn small" onClick={() => setActiveTab('lessons')}>
                View All
              </button>
            </div>

            <div className="saas-table-card">
              {state.bookings.length === 0 ? (
                <div style={{ padding: '20px', textAlign: 'center' }}>
                  <p className="muted">No lessons booked yet. Pick a skill to start learning!</p>
                  <Link to="/explore" className="btn btn-primary btn-sm">Explore Skills</Link>
                </div>
              ) : (
                <table className="saas-table">
                  <thead>
                    <tr>
                      <th>Skill Topic</th>
                      <th>Schedule</th>
                      <th>Status</th>
                      <th>Action</th>
                    </tr>
                  </thead>
                  <tbody>
                    {state.bookings.map((b) => (
                      <tr key={b.id}>
                        <td>
                          <strong>{b.skill}</strong>
                          <div className="muted small">{b.duration} min · {b.credits} credits</div>
                        </td>
                        <td className="small">{b.date} at {b.time}</td>
                        <td>
                          <span className={`saas-dot-status st-${b.status.toLowerCase()}`}>
                            <i /> {b.status}
                          </span>
                        </td>
                        <td>
                          {b.status === 'Pending' && (
                            <button
                              type="button"
                              className="btn btn-outline btn-sm"
                              onClick={() => dispatch({ type: 'BOOKING_STATUS', id: b.id, status: 'Accepted' })}
                            >
                              Simulate Accept
                            </button>
                          )}
                          {b.status === 'Accepted' && b.zoomUrl && (
                            <a className="btn btn-primary btn-sm" href={b.zoomUrl} target="_blank" rel="noopener noreferrer">
                              🎥 Join
                            </a>
                          )}
                          {(b.status === 'Completed' || b.status === 'Cancelled') && (
                            <button type="button" className="link-btn small" onClick={() => setActiveTab('lessons')}>
                              {b.status === 'Completed' && !b.review ? 'Leave a review' : 'Details'}
                            </button>
                          )}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              )}
            </div>
          </>
        )}

        {/* LESSONS TAB */}
        {activeTab === 'lessons' && (
          <div className="saas-table-card mt" style={{ padding: '20px' }}>
            <div className="saas-section-row" style={{ marginBottom: '12px' }}>
              <h3>All Booked Lessons ({state.bookings.length})</h3>
              <Link to="/explore" className="btn btn-primary btn-sm">+ Book New</Link>
            </div>
            {state.bookings.length === 0 ? (
              <p className="muted">You haven’t booked any lessons yet.</p>
            ) : (
              <ul className="booking-list">
                {state.bookings.map((b) => <BookingItem key={b.id} booking={b} />)}
              </ul>
            )}
          </div>
        )}

        {/* WALLET TAB */}
        {activeTab === 'wallet' && (
          <div className="saas-table-card mt" style={{ padding: '20px' }}>
            <h3>Credit Wallet History (Balance: {balance} credits)</h3>
            <p className="muted small">Teaching adds credits and learning spends them ({CREDIT_RULE}). Credits for requested sessions are held until the session is completed or cancelled.</p>
            <ul className="rows mt">
              {state.transactions.map((t) => (
                <li key={t.id}>
                  <div><strong>{t.label}</strong><p className="muted small" style={{ margin: 0 }}>{t.date}</p></div>
                  <strong className={t.amount >= 0 ? 'plus' : 'minus'}>{t.amount > 0 ? '+' : ''}{t.amount} credits</strong>
                </li>
              ))}
            </ul>
          </div>
        )}

        {/* CERTIFICATES TAB */}
        {activeTab === 'certificates' && (
          <div className="saas-table-card mt" style={{ padding: '20px' }}>
            <div className="saas-section-row" style={{ marginBottom: '12px' }}>
              <h3>My Skill Certificates</h3>
              <Link to="/certificates" className="btn btn-primary btn-sm">+ Upload Certificate</Link>
            </div>
            {myCerts.length === 0 ? (
              <p className="muted">No certificates submitted yet. To teach a skill, submit a certificate or a SkillSwap assessment.</p>
            ) : (
              <ul className="rows">
                {myCerts.map((c) => (
                  <li key={c.id}>
                    <div><strong>{c.skill}</strong><p className="muted small" style={{ margin: 0 }}>{c.issuer}</p></div>
                    <span className={`status status-${c.status.toLowerCase().replace(/\s/g, '-')}`}>{c.status}</span>
                  </li>
                ))}
              </ul>
            )}
          </div>
        )}

      </main>

      {/* 3. RIGHT SCHEDULE & ACTIVITY PANEL */}
      <aside className="saas-right-panel" aria-label="Schedule and activity">
        {/* USER PROFILE HEADER */}
        <div className="saas-user-header">
          <div>
            <strong style={{ display: 'block', fontSize: '0.95rem' }}>{state.user.name}</strong>
            <span className="muted small">{balance} credits · Member</span>
          </div>
          <div className="avatar">
            {(state.user.name || 'U').charAt(0).toUpperCase()}
          </div>
        </div>

        <div style={{ marginTop: '-8px' }}>
          <VerificationBadge type={myVerification} />
        </div>

        {/* WEEKLY SCHEDULE STRIP */}
        <div>
          <div className="saas-section-row" style={{ marginBottom: '10px' }}>
            <strong style={{ fontSize: '0.9rem' }}>Weekly Schedule</strong>
            <span className="saas-mini-badge">This Week</span>
          </div>

          <div className="saas-week-strip">
            {weekDays.map(({ day, num }) => (
              <button
                key={day}
                type="button"
                className={`saas-day-pill${selectedDay === day ? ' is-selected' : ''}`}
                onClick={() => setSelectedDay(day)}
              >
                <span>{day}</span>
                <strong>{num}</strong>
              </button>
            ))}
          </div>
        </div>

        {/* RECENT CREDIT ACTIVITY */}
        <div>
          <div className="saas-section-row" style={{ marginBottom: '10px' }}>
            <strong style={{ fontSize: '0.9rem' }}>Recent Activity</strong>
            <button type="button" className="link-btn small" onClick={() => setActiveTab('wallet')}>
              View All
            </button>
          </div>

          <ul className="saas-activity-list">
            {state.transactions.slice(0, 4).map((t) => (
              <li key={t.id} className="saas-activity-item">
                <span className={`act-avatar ${t.amount >= 0 ? 'pos' : 'neg'}`}>
                  {t.amount >= 0 ? '+' : '−'}
                </span>
                <div className="act-info">
                  <strong>{t.label}</strong>
                  <span className="muted small">{t.date}</span>
                </div>
                <strong className={t.amount >= 0 ? 'plus small' : 'minus small'}>
                  {t.amount > 0 ? `+${t.amount}` : t.amount}
                </strong>
              </li>
            ))}
          </ul>
        </div>

        {/* RECOMMENDED MENTORS MINI CARDS */}
        {sampleMentors.length > 0 && (
          <div>
            <div className="saas-section-row" style={{ marginBottom: '10px' }}>
              <strong style={{ fontSize: '0.9rem' }}>Suggested Mentors</strong>
              <Link to="/explore" className="link small">View All</Link>
            </div>

            <div className="saas-mentor-mini-grid">
              {sampleMentors.map((m) => (
                <div key={m.id} className="saas-mentor-mini">
                  <div className="avatar" style={{ width: 34, height: 34, fontSize: '0.82rem' }}>
                    {m.name.charAt(0)}
                  </div>
                  <strong className="small" style={{ display: 'block', marginTop: '6px' }}>{m.name}</strong>
                  <span className="muted" style={{ fontSize: '0.72rem' }}>{m.skill}</span>
                  <Link to={`/teacher/${m.id}`} className="btn btn-primary btn-sm" style={{ width: '100%', marginTop: '8px', minHeight: '30px', fontSize: '0.75rem' }}>
                    Book
                  </Link>
                </div>
              ))}
            </div>
          </div>
        )}
      </aside>
    </div>
  )
}