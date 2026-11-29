import { useState } from 'react'
import { Link, useParams, useNavigate } from 'react-router-dom'
import VerificationBadge from '../components/VerificationBadge'
import { getTeacherById } from '../services/api'
import { useApp } from '../context/AppContext'
import { creditsFor } from '../data/sampleData'

export default function TeacherProfile() {
  const { id } = useParams()
  const teacher = getTeacherById(id)
  const { state, dispatch, available } = useApp()
  const navigate = useNavigate()
  const [form, setForm] = useState({ date: '', time: '', duration: 30 })
  const [error, setError] = useState('')
  const [done, setDone] = useState(false)

  if (!teacher) {
    return (
      <section className="section"><div className="container empty card">
        <h2>Teacher not found</h2>
        <Link className="btn btn-primary" to="/explore">Back to Explore</Link>
      </div></section>
    )
  }

  const cost = creditsFor(Number(form.duration))

  const book = (e) => {
    e.preventDefault()
    if (!state.user) return navigate('/login')
    if (!form.date || !form.time) return setError('Please choose a date and time.')
    if (new Date(form.date) < new Date(new Date().toDateString())) return setError('Please choose a future date.')
    if (available < cost) return setError(`Not enough credits. You need ${cost} but have ${available} available (credits for your other requested sessions are on hold).`)
    setError('')
    dispatch({
      type: 'BOOK',
      booking: { teacherId: teacher.id, skill: teacher.skill, date: form.date, time: form.time, duration: Number(form.duration), credits: cost },
    })
    setDone(true)
  }

  return (
    <>
      <section className="page-head">
        <div className="container">
          <Link to="/explore" className="link">← Back to Explore</Link>
          <div className="profile-head">
            <div className="avatar big" aria-hidden="true">{teacher.initials}</div>
            <div>
              <h1>{teacher.name}</h1>
              <p className="lead">{teacher.skill} · {teacher.level}</p>
              <VerificationBadge type={teacher.verification} showHint />
            </div>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container two-col wide-left">
          <div className="stack">
            <div className="card">
              <h2>About</h2>
              <p>{teacher.bio}</p>
              <ul className="meta">
                <li>{teacher.category}</li>
                <li>★ {teacher.rating} ({teacher.sessions} sessions)</li>
                <li>Languages: {teacher.language}</li>
                <li>Availability: {teacher.availability}</li>
              </ul>
            </div>

            <div className="card">
              <h2>Verification details</h2>
              <p><strong>Proof:</strong> {teacher.credential}</p>
              <p className="muted small">Only the approved label and safe public details are shown. Certificate files stay private.</p>
            </div>

            {teacher.lessonPlan && (
              <div className="card">
                <h2>Lesson plan</h2>
                <p className="muted small">What {teacher.name.split(' ')[0]} covers, session by session.</p>
                <ol className="lesson-plan">
                  {teacher.lessonPlan.map((topic) => <li key={topic}>{topic}</li>)}
                </ol>
              </div>
            )}

            <div className="card">
              <h2>Portfolio</h2>
              <ul className="list">{teacher.portfolio.map((p) => <li key={p}>{p}</li>)}</ul>
            </div>

            <div className="card">
              <h2>Reviews</h2>
              {[...state.reviews.filter((r) => r.teacherId === teacher.id), ...teacher.reviews].map((r, i) => (
                <div key={i} className="review">
                  <strong>{r.by}</strong> <span className="muted">★ {r.rating}</span>
                  <p>{r.text}</p>
                </div>
              ))}
              <p className="muted small">Only learners who completed a session can leave a review.</p>
            </div>
          </div>

          <aside className="card sticky">
            <h2>Request a session</h2>
            {done ? (
              <div className="alert alert-ok" role="status">
                Request sent. Track it in your <Link to="/dashboard">dashboard</Link>.
              </div>
            ) : (
              <form onSubmit={book} noValidate className="form">
                <div className="field">
                  <label htmlFor="b-date">Date</label>
                  <input id="b-date" type="date" value={form.date} onChange={(e) => setForm({ ...form, date: e.target.value })} />
                </div>
                <div className="field">
                  <label htmlFor="b-time">Time</label>
                  <input id="b-time" type="time" value={form.time} onChange={(e) => setForm({ ...form, time: e.target.value })} />
                </div>
                <div className="field">
                  <label htmlFor="b-dur">Duration</label>
                  <select id="b-dur" value={form.duration} onChange={(e) => setForm({ ...form, duration: e.target.value })}>
                    <option value={30}>30 minutes</option>
                    <option value={60}>60 minutes</option>
                  </select>
                </div>
                <p className="credit-tag">Cost: {cost} credits</p>
                {error && <p className="error" role="alert">{error}</p>}
                <button className="btn btn-primary" type="submit">{state.user ? 'Request session' : 'Sign in to book'}</button>
              </form>
            )}
          </aside>
        </div>
      </section>
    </>
  )
}
