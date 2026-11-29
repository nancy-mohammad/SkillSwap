import { useState } from 'react'
import { useApp } from '../context/AppContext'

const MAX_MB = 5
const OK_TYPES = ['application/pdf', 'image/png', 'image/jpeg']
// Fingerprint (SHA-256 hash) of the file. Identical files give identical fingerprints,
// so a file that was already submitted can be flagged for the reviewer.
async function hashFile(file) {
  try {
    if (!window.crypto?.subtle) return null // only available on https or localhost
    const digest = await window.crypto.subtle.digest('SHA-256', await file.arrayBuffer())
    return [...new Uint8Array(digest)].map((x) => x.toString(16).padStart(2, '0')).join('')
  } catch {
    return null
  }
}

const empty = { type: 'external', skill: '', issuer: '', title: '', credentialId: '', recipient: '', issueDate: '', verifyUrl: '' }

export default function Certificates() {
  const { state, dispatch } = useApp()
  const [form, setForm] = useState(empty)
  const [file, setFile] = useState(null)
  const [errors, setErrors] = useState({})
  const [ok, setOk] = useState(false)

  const mine = state.certificates.filter((c) => c.userId === 'me')
  const set = (k) => (e) => setForm({ ...form, [k]: e.target.value })
  const external = form.type === 'external'

  const submit = async (e) => {
    e.preventDefault()
    const formEl = e.currentTarget
    const err = {}
    if (!form.skill.trim()) err.skill = 'Which skill does this support?'
    if (external) {
      if (!form.issuer.trim()) err.issuer = 'Enter the issuing organization.'
      if (!form.title.trim()) err.title = 'Enter the certificate title.'
      if (!form.recipient.trim()) err.recipient = 'Enter the name printed on the certificate.'
      if (form.verifyUrl && !/^https?:\/\//i.test(form.verifyUrl)) err.verifyUrl = 'Enter a full URL starting with http:// or https://'
    }
    if (!file) err.file = external ? 'Attach the certificate file.' : 'Attach your portfolio or task result.'
    else if (!OK_TYPES.includes(file.type)) err.file = 'Only PDF, PNG or JPG files are accepted.'
    else if (file.size > MAX_MB * 1024 * 1024) err.file = `File must be under ${MAX_MB} MB.`
    setErrors(err)
    if (Object.keys(err).length) return setOk(false)

    const fileHash = await hashFile(file)

    dispatch({
      type: 'ADD_CERT',
      cert: {
        type: form.type, skill: form.skill.trim(),
        issuer: external ? form.issuer.trim() : 'SkillSwap assessment',
        title: external ? form.title.trim() : 'Portfolio / practical assessment',
        credentialId: form.credentialId.trim(), recipient: form.recipient.trim(),
        issueDate: form.issueDate, verifyUrl: form.verifyUrl.trim(), fileName: file.name, fileHash,
      },
    })
    setForm(empty); setFile(null); setOk(true)
    formEl.reset()
  }

  return (
    <>
      <section className="page-head">
        <div className="container">
          <p className="eyebrow">Certificate Center</p>
          <h1>Verify your skills</h1>
          <p className="lead">To teach a skill you need one approved proof: an external certificate, or a SkillSwap assessment if you are self-taught. Submissions stay Pending until another member of the review team checks them.</p>
        </div>
      </section>

      <section className="section">
        <div className="container two-col">
          <form className="card form" onSubmit={submit} noValidate>
            <h2>New submission</h2>
            {ok && <div className="alert alert-ok" role="status">Submitted. It now appears below as Pending.</div>}

            <div className="field">
              <label htmlFor="k-type">Verification type</label>
              <select id="k-type" value={form.type} onChange={set('type')}>
                <option value="external">External certificate</option>
                <option value="internal">SkillSwap assessment (portfolio / practical task)</option>
              </select>
            </div>
            <div className="field">
              <label htmlFor="k-skill">Skill this supports</label>
              <input id="k-skill" value={form.skill} onChange={set('skill')} aria-invalid={!!errors.skill} />
              {errors.skill && <p className="error">{errors.skill}</p>}
            </div>

            {external && (
              <>
                <div className="field">
                  <label htmlFor="k-issuer">Issuing organization</label>
                  <input id="k-issuer" value={form.issuer} onChange={set('issuer')} aria-invalid={!!errors.issuer} />
                  {errors.issuer && <p className="error">{errors.issuer}</p>}
                </div>
                <div className="field">
                  <label htmlFor="k-title">Certificate title</label>
                  <input id="k-title" value={form.title} onChange={set('title')} aria-invalid={!!errors.title} />
                  {errors.title && <p className="error">{errors.title}</p>}
                </div>
                <div className="field">
                  <label htmlFor="k-id">Certificate ID (if any)</label>
                  <input id="k-id" value={form.credentialId} onChange={set('credentialId')} />
                </div>
                <div className="field">
                  <label htmlFor="k-rec">Recipient name as printed</label>
                  <input id="k-rec" value={form.recipient} onChange={set('recipient')} aria-invalid={!!errors.recipient} />
                  {errors.recipient && <p className="error">{errors.recipient}</p>}
                </div>
                <div className="field">
                  <label htmlFor="k-date">Issue date</label>
                  <input id="k-date" type="date" value={form.issueDate} onChange={set('issueDate')} />
                </div>
                <div className="field">
                  <label htmlFor="k-url">Official verification URL (if any)</label>
                  <input id="k-url" value={form.verifyUrl} onChange={set('verifyUrl')} placeholder="https://" aria-invalid={!!errors.verifyUrl} />
                  {errors.verifyUrl && <p className="error">{errors.verifyUrl}</p>}
                </div>
              </>
            )}

            <div className="field">
              <label htmlFor="k-file">{external ? 'Certificate file' : 'Portfolio or task result'} (PDF, PNG, JPG, max {MAX_MB} MB)</label>
              <input id="k-file" type="file" accept=".pdf,.png,.jpg,.jpeg" onChange={(e) => setFile(e.target.files[0] || null)} aria-invalid={!!errors.file} />
              {errors.file && <p className="error">{errors.file}</p>}
            </div>
            <button className="btn btn-primary" type="submit">Submit for review</button>
            <p className="muted small">Prototype: the file is not uploaded anywhere. Only its name is stored.</p>
          </form>

          <div>
            <h2>My submissions</h2>
            {mine.length === 0 && <div className="card empty"><p className="muted">No submissions yet.</p></div>}
            <div className="stack">
              {mine.map((c) => (
                <article key={c.id} className="card">
                  <div className="section-head">
                    <h3>{c.skill}</h3>
                    <span className={`status status-${c.status.toLowerCase().replace(/\s/g, '-')}`}>{c.status}</span>
                  </div>
                  <p className="muted small">{c.issuer} · {c.title} · {c.fileName}</p>
                  {c.note && <p><strong>Reviewer note:</strong> {c.note}</p>}
                  <ol className="timeline">
                    {c.history.map((h, i) => (
                      <li key={i}><strong>{h.status}</strong> <span className="muted small">{h.at} · {h.by}{h.note ? ` · ${h.note}` : ''}</span></li>
                    ))}
                  </ol>
                </article>
              ))}
            </div>
          </div>
        </div>
      </section>
    </>
  )
}
