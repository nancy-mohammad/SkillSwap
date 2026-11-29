import { useMemo } from 'react'
import { useSearchParams } from 'react-router-dom'
import TeacherCard from '../components/TeacherCard'
import { getTeachers } from '../services/api'
import { CATEGORIES, LEVELS } from '../data/sampleData'

const VERIFS = [
  ['', 'Any proof'],
  ['external', 'Externally verified'],
  ['internal', 'SkillSwap assessed'],
  ['both', 'Both verified'],
]

// Dynamic page: filter state lives in the URL query string, so results update live
// and a filtered view can be shared or refreshed.
export default function Explore() {
  const [params, setParams] = useSearchParams()
  const q = params.get('q') || ''
  const category = params.get('category') || ''
  const level = params.get('level') || ''
  const verification = params.get('verification') || ''

  const update = (key, value) => {
    const next = new URLSearchParams(params)
    if (value) next.set(key, value)
    else next.delete(key)
    setParams(next, { replace: true })
  }

  const results = useMemo(() => {
    const term = q.trim().toLowerCase()
    return getTeachers().filter((t) => {
      if (term && !(t.skill.toLowerCase().includes(term) || t.name.toLowerCase().includes(term) || t.category.toLowerCase().includes(term))) return false
      if (category && t.category !== category) return false
      if (level && t.level !== level) return false
      if (verification && t.verification !== verification) return false
      return true
    })
  }, [q, category, level, verification])

  const hasFilters = q || category || level || verification

  return (
    <>
      <section className="page-head">
        <div className="container">
          <p className="eyebrow">Explore Skills</p>
          <h1>Find a teacher</h1>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className="filters card">
            <div className="field grow">
              <label htmlFor="f-q">Search skill or teacher</label>
              <input id="f-q" value={q} onChange={(e) => update('q', e.target.value)} placeholder="e.g. React, Layla" />
            </div>
            <div className="field">
              <label htmlFor="f-cat">Category</label>
              <select id="f-cat" value={category} onChange={(e) => update('category', e.target.value)}>
                <option value="">All categories</option>
                {CATEGORIES.map((c) => <option key={c}>{c}</option>)}
              </select>
            </div>
            <div className="field">
              <label htmlFor="f-level">Level</label>
              <select id="f-level" value={level} onChange={(e) => update('level', e.target.value)}>
                <option value="">All levels</option>
                {LEVELS.map((l) => <option key={l}>{l}</option>)}
              </select>
            </div>
            <div className="field">
              <label htmlFor="f-ver">Verification</label>
              <select id="f-ver" value={verification} onChange={(e) => update('verification', e.target.value)}>
                {VERIFS.map(([v, l]) => <option key={v} value={v}>{l}</option>)}
              </select>
            </div>
          </div>

          <div className="results-bar" aria-live="polite">
            <span>{results.length} {results.length === 1 ? 'result' : 'results'}</span>
            {hasFilters && <button className="link-btn" onClick={() => setParams({})}>Clear filters</button>}
          </div>

          {results.length ? (
            <div className="grid grid-3">
              {results.map((t) => <TeacherCard key={t.id} teacher={t} />)}
            </div>
          ) : (
            <div className="empty card">
              <h3>No teachers match your search</h3>
              <p className="muted">Try a different keyword, or clear some filters.</p>
              <button className="btn btn-outline" onClick={() => setParams({})}>Clear filters</button>
            </div>
          )}
        </div>
      </section>
    </>
  )
}
