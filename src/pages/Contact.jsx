import { useState } from 'react'
import { FAQ } from '../data/sampleData'

const emailOk = (v) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v)

export default function Contact() {
  const [form, setForm] = useState({ name: '', email: '', topic: 'General question', message: '' })
  const [errors, setErrors] = useState({})
  const [sent, setSent] = useState(false)
  const [open, setOpen] = useState(0)

  const set = (k) => (e) => setForm({ ...form, [k]: e.target.value })

  const submit = (e) => {
    e.preventDefault()
    const err = {}
    if (!form.name.trim()) err.name = 'Please enter your name.'
    if (!emailOk(form.email)) err.email = 'Please enter a valid email address.'
    if (form.message.trim().length < 10) err.message = 'Message must be at least 10 characters.'
    setErrors(err)
    if (Object.keys(err).length === 0) {
      setSent(true)
      setForm({ name: '', email: '', topic: 'General question', message: '' })
    }
  }

  return (
    <>
      <section className="page-head">
        <div className="container">
          <p className="eyebrow">Contact</p>
          <h1>We would love to hear from you</h1>
        </div>
      </section>

      <section className="section">
        <div className="container two-col">
          <div>
            {sent ? (
              <div className="alert alert-ok" role="status">
                <strong>Message received.</strong> This is a prototype form, so no email was actually sent.
                <div><button className="btn btn-outline btn-sm mt" onClick={() => setSent(false)}>Send another</button></div>
              </div>
            ) : (
              <form className="card form" onSubmit={submit} noValidate>
                <div className="field">
                  <label htmlFor="c-name">Name</label>
                  <input id="c-name" value={form.name} onChange={set('name')} aria-invalid={!!errors.name} />
                  {errors.name && <p className="error">{errors.name}</p>}
                </div>
                <div className="field">
                  <label htmlFor="c-email">Email</label>
                  <input id="c-email" type="email" value={form.email} onChange={set('email')} aria-invalid={!!errors.email} />
                  {errors.email && <p className="error">{errors.email}</p>}
                </div>
                <div className="field">
                  <label htmlFor="c-topic">Topic</label>
                  <select id="c-topic" value={form.topic} onChange={set('topic')}>
                    <option>General question</option>
                    <option>Certificate verification</option>
                    <option>Report a user</option>
                    <option>Technical problem</option>
                  </select>
                </div>
                <div className="field">
                  <label htmlFor="c-msg">Message</label>
                  <textarea id="c-msg" rows="5" value={form.message} onChange={set('message')} aria-invalid={!!errors.message} />
                  {errors.message && <p className="error">{errors.message}</p>}
                </div>
                <button className="btn btn-primary" type="submit">Send message</button>
              </form>
            )}
          </div>

          <aside>
            <div className="card">
              <h3>Support details</h3>
              <p className="muted">support@skillswap.example<br />Department of Computer Science and Information Technology</p>
            </div>
            <div id="faq" className="card mt">
              <h3>FAQ</h3>
              {FAQ.map((f, i) => (
                <div key={f.q} className="faq">
                  <button className="faq-q" aria-expanded={open === i} onClick={() => setOpen(open === i ? -1 : i)}>
                    {f.q}<span aria-hidden="true">{open === i ? '−' : '+'}</span>
                  </button>
                  {open === i && <p className="muted">{f.a}</p>}
                </div>
              ))}
            </div>
          </aside>
        </div>
      </section>
    </>
  )
}
