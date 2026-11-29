import { useState } from 'react'
import { useApp } from '../context/AppContext'

const FILTERS = ['All', 'Pending', 'Needs information', 'Verified', 'Rejected', 'Revoked']
const METHODS = ['Official verification URL', 'Certificate ID lookup', 'Manual issuer confirmation', 'Portfolio rubric review', 'Practical task review']

export default function Admin() {
  const { state, dispatch } = useApp()
  const [filter, setFilter] = useState('Pending')
  const [selectedId, setSelectedId] = useState(null)
  const [decision, setDecision] = useState('Verified')
  const [method, setMethod] = useState(METHODS[0])
  const [note, setNote] = useState('')
  const [error, setError] = useState('')

  const queue = state.certificates.filter((c) => filter === 'All' || c.status === filter)
  const selected = state.certificates.find((c) => c.id === selectedId)

  const open = (c) => {
    setSelectedId(c.id); setNote(''); setError(''); setDecision('Verified')
    setMethod(c.type === 'external' ? METHODS[0] : METHODS[3])
  }

  // The demo admin is also the demo user ('me'): nobody may review their own proof.
  const isOwn = selected && selected.userId === 'me'

  const save = (e) => {
    e.preventDefault()
    if (isOwn) return setError('You cannot review your own submission. Another admin must review it.')
    if (decision !== 'Verified' && !note.trim()) return setError('A reason is required for this decision.')
    dispatch({ type: 'REVIEW_CERT', id: selected.id, status: decision, note: note.trim(), method, by: state.user.name })
    setError(''); setNote('')
  }

  return (
    <>
      <section className="page-head">
        <div className="container">
          <p className="eyebrow">Admin</p>
          <h1>Verification review queue</h1>
          <p className="lead">Record the method, outcome and reason for every decision. Decisions update the user's profile label.</p>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className="chips" role="tablist" aria-label="Filter by status">
            {FILTERS.map((f) => (
              <button key={f} role="tab" aria-selected={filter === f} className={'chip' + (filter === f ? ' on' : '')} onClick={() => setFilter(f)}>
                {f} ({state.certificates.filter((c) => f === 'All' || c.status === f).length})
              </button>
            ))}
          </div>

          <div className="two-col mt wide-left">
            <div className="card table-wrap">
              <table>
                <thead><tr><th>ID</th><th>Skill</th><th>Type</th><th>Issuer</th><th>Status</th><th><span className="sr-only">Action</span></th></tr></thead>
                <tbody>
                  {queue.length === 0 && <tr><td colSpan="6" className="muted">No requests in this status.</td></tr>}
                  {queue.map((c) => (
                    <tr key={c.id} className={c.id === selectedId ? 'sel' : ''}>
                      <td>{c.id}{c.flag && <span title={c.flag} aria-label="Flagged"> 🚩</span>}</td><td>{c.skill}</td>
                      <td>{c.type === 'external' ? 'External' : 'Internal'}</td>
                      <td>{c.issuer}</td>
                      <td><span className={`status status-${c.status.toLowerCase().replace(/\s/g, '-')}`}>{c.status}</span></td>
                      <td><button className="btn btn-outline btn-sm" onClick={() => open(c)}>Review</button></td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            <aside className="card">
              {!selected ? (
                <p className="muted">Select a request to review it.</p>
              ) : (
                <form className="form" onSubmit={save} noValidate>
                  <h2>{selected.id} · {selected.skill}</h2>
                  {selected.flag && <div className="alert" role="note">🚩 <strong>Flagged:</strong> {selected.flag}</div>}
                  <dl className="details">
                    <dt>Applicant</dt><dd>{selected.recipient || 'Demo user'}</dd>
                    <dt>Issuer</dt><dd>{selected.issuer}</dd>
                    <dt>Title</dt><dd>{selected.title}</dd>
                    <dt>Credential ID</dt><dd>{selected.credentialId || 'None provided'}</dd>
                    <dt>Issue date</dt><dd>{selected.issueDate || 'n/a'}</dd>
                    <dt>Verification URL</dt><dd>{selected.verifyUrl ? <span>{selected.verifyUrl} <em className="muted small">(check the domain carefully)</em></span> : 'None provided'}</dd>
                    <dt>Evidence file</dt><dd>{selected.fileName}</dd>
                    <dt>Current status</dt><dd>{selected.status}</dd>
                  </dl>
                  <div className="field">
                    <label htmlFor="r-method">Verification method used</label>
                    <select id="r-method" value={method} onChange={(e) => setMethod(e.target.value)}>
                      {METHODS.map((m) => <option key={m}>{m}</option>)}
                    </select>
                  </div>
                  <div className="field">
                    <label htmlFor="r-dec">Decision</label>
                    <select id="r-dec" value={decision} onChange={(e) => setDecision(e.target.value)}>
                      <option>Verified</option><option>Needs information</option><option>Rejected</option><option>Revoked</option><option>Pending</option>
                    </select>
                  </div>
                  <div className="field">
                    <label htmlFor="r-note">Reason / reviewer note</label>
                    <textarea id="r-note" rows="3" value={note} onChange={(e) => setNote(e.target.value)} placeholder="e.g. issuer could not confirm this credential" />
                  </div>
                  {isOwn && <div className="alert" role="note">This is your own submission. Another admin must review it.</div>}
                  {error && <p className="error" role="alert">{error}</p>}
                  <button className="btn btn-primary" type="submit" disabled={isOwn}>Save decision</button>

                  <h3 className="mt">Audit history</h3>
                  <ol className="timeline">
                    {selected.history.map((h, i) => (
                      <li key={i}><strong>{h.status}</strong> <span className="muted small">{h.at} · {h.by} · {h.note}</span></li>
                    ))}
                  </ol>
                </form>
              )}
            </aside>
          </div>
        </div>
      </section>
    </>
  )
}
