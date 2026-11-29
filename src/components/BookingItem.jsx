import { useState } from 'react'
import { Link } from 'react-router-dom'
import { useApp } from '../context/AppContext'

const MAX_MB = 5
const OK_TYPES = ['application/pdf', 'image/png', 'image/jpeg']

// One booked session: status, Zoom link, materials, cancel and review.
// In the prototype the teacher's actions (accept, share a file) are simulated by the user.
export default function BookingItem({ booking: b }) {
  const { dispatch } = useApp()
  const [rating, setRating] = useState(5)
  const [text, setText] = useState('')
  const [error, setError] = useState('')
  const [fileError, setFileError] = useState('')

  const setStatus = (status) => dispatch({ type: 'BOOKING_STATUS', id: b.id, status })

  const addMaterial = (e) => {
    const file = e.target.files[0]
    e.target.value = ''
    if (!file) return
    if (!OK_TYPES.includes(file.type)) return setFileError('Only PDF, PNG or JPG files.')
    if (file.size > MAX_MB * 1024 * 1024) return setFileError(`Files must be under ${MAX_MB} MB.`)
    setFileError('')
    dispatch({ type: 'ADD_MATERIAL', id: b.id, name: file.name })
  }

  const sendReview = (e) => {
    e.preventDefault()
    if (text.trim().length < 5) return setError('Please write a few words about the session.')
    setError('')
    dispatch({ type: 'ADD_REVIEW', bookingId: b.id, rating: Number(rating), text: text.trim() })
  }

  const statusClass = `status status-${b.status.toLowerCase()}`
  const materials = b.materials || []
  const canJoin = b.status === 'Accepted' && b.zoomUrl

  return (
    <li className="booking-item">
      <div className="booking-top">
        <div>
          <strong>{b.skill}</strong>
          <p className="muted small" style={{ margin: 0 }}>
            {b.date} · {b.time} · {b.duration} min · {b.credits} credits ·{' '}
            <Link to={`/teacher/${b.teacherId}`} className="link">Teacher profile</Link>
          </p>
        </div>
        <span className={statusClass}>{b.status}</span>
      </div>

      <div className="row-actions">
        {canJoin && (
          <a className="btn btn-primary btn-sm" href={b.zoomUrl} target="_blank" rel="noopener noreferrer">
            🎥 Join meeting
          </a>
        )}
        {b.status === 'Pending' && (
          <>
            <button type="button" className="btn btn-outline btn-sm" onClick={() => setStatus('Accepted')}>
              Simulate teacher accepts
            </button>
            <button type="button" className="btn btn-ghost btn-sm" onClick={() => setStatus('Cancelled')}>
              Cancel request
            </button>
          </>
        )}
        {b.status === 'Accepted' && (
          <button type="button" className="btn btn-outline btn-sm" onClick={() => setStatus('Completed')}>
            Mark completed
          </button>
        )}
      </div>
      {b.status === 'Pending' && (
        <p className="muted small">{b.credits} credits are on hold. Cancelling a request releases them.</p>
      )}

      {/* Materials: private to the people in this booking */}
      {(b.status === 'Accepted' || b.status === 'Completed') && (
        <div className="booking-block">
          <strong className="small">Session materials</strong>
          {materials.length === 0 ? (
            <p className="muted small">No files shared yet.</p>
          ) : (
            <ul className="material-list">
              {materials.map((m, i) => (
                <li key={i}>📄 {m.name} <span className="muted small">· {m.addedAt}</span></li>
              ))}
            </ul>
          )}
          <label className="link small material-add">
            + Simulate teacher sharing a file
            <input type="file" accept=".pdf,.png,.jpg,.jpeg" onChange={addMaterial} className="sr-only" />
          </label>
          {fileError && <p className="error">{fileError}</p>}
          <p className="muted small">Only you and your teacher can see these files.</p>
        </div>
      )}

      {/* Review: only after a completed session, only once */}
      {b.status === 'Completed' && (
        <div className="booking-block">
          {b.review ? (
            <p className="small"><strong>Your review:</strong> {'★'.repeat(b.review.rating)} “{b.review.text}”</p>
          ) : (
            <form className="review-form" onSubmit={sendReview} noValidate>
              <strong className="small">How was this session?</strong>
              <div className="review-row">
                <label htmlFor={`r-${b.id}`} className="sr-only">Rating</label>
                <select id={`r-${b.id}`} value={rating} onChange={(e) => setRating(e.target.value)}>
                  {[5, 4, 3, 2, 1].map((n) => <option key={n} value={n}>{'★'.repeat(n)} ({n})</option>)}
                </select>
                <label htmlFor={`t-${b.id}`} className="sr-only">Review</label>
                <input id={`t-${b.id}`} value={text} onChange={(e) => setText(e.target.value)} placeholder="What did you learn?" />
                <button className="btn btn-primary btn-sm" type="submit">Post review</button>
              </div>
              {error && <p className="error">{error}</p>}
            </form>
          )}
        </div>
      )}
    </li>
  )
}
