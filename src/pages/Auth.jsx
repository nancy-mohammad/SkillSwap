import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { useApp } from '../context/AppContext'

const emailOk = (v) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v)

export default function Auth({ mode }) {
  const isRegister = mode === 'register'
  const { dispatch } = useApp()
  const navigate = useNavigate()
  const [form, setForm] = useState({ name: '', email: '', password: '' })
  const [errors, setErrors] = useState({})

  const set = (k) => (e) => setForm({ ...form, [k]: e.target.value })

  const submit = (e) => {
    e.preventDefault()
    const err = {}
    if (isRegister && !form.name.trim()) err.name = 'Please enter your name.'
    if (!emailOk(form.email)) err.email = 'Please enter a valid email address.'
    if (form.password.length < 6) err.password = 'Password must be at least 6 characters.'
    setErrors(err)
    if (Object.keys(err).length) return
    // Simulated authentication: no server involved.
    const isAdmin = form.email.toLowerCase().startsWith('admin')
    dispatch({ type: 'LOGIN', user: { name: form.name.trim() || form.email.split('@')[0], email: form.email, isAdmin } })
    navigate('/dashboard')
  }

  return (
    <section className="section">
      <div className="container narrow">
        <form className="card form" onSubmit={submit} noValidate>
          <h1 className="h2">{isRegister ? 'Create your account' : 'Welcome back'}</h1>
          <p className="muted small">Prototype only: authentication is simulated. Use an email starting with “admin” to try the admin dashboard.</p>
          {isRegister && (
            <div className="field">
              <label htmlFor="a-name">Name</label>
              <input id="a-name" value={form.name} onChange={set('name')} aria-invalid={!!errors.name} />
              {errors.name && <p className="error">{errors.name}</p>}
            </div>
          )}
          <div className="field">
            <label htmlFor="a-email">Email</label>
            <input id="a-email" type="email" value={form.email} onChange={set('email')} aria-invalid={!!errors.email} />
            {errors.email && <p className="error">{errors.email}</p>}
          </div>
          <div className="field">
            <label htmlFor="a-pass">Password</label>
            <input id="a-pass" type="password" value={form.password} onChange={set('password')} aria-invalid={!!errors.password} />
            {errors.password && <p className="error">{errors.password}</p>}
          </div>
          <button className="btn btn-primary" type="submit">{isRegister ? 'Create account' : 'Sign in'}</button>
          <p className="muted small">
            {isRegister ? <>Already have an account? <Link to="/login">Sign in</Link></> : <>New here? <Link to="/register">Create an account</Link></>}
          </p>
        </form>
      </div>
    </section>
  )
}
