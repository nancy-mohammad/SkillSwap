import { Link } from 'react-router-dom'
import VerificationBadge from './VerificationBadge'
import { creditsFor } from '../data/sampleData'

export default function TeacherCard({ teacher }) {
  return (
    <article className="card teacher-card">
      <div className="teacher-head">
        <div className="avatar" aria-hidden="true">{teacher.initials}</div>
        <div>
          <h3>{teacher.name}</h3>
          <p className="muted">{teacher.skill}</p>
        </div>
      </div>
      <VerificationBadge type={teacher.verification} />
      <ul className="meta">
        <li>{teacher.category}</li>
        <li>{teacher.level}</li>
        <li>★ {teacher.rating} ({teacher.sessions} sessions)</li>
      </ul>
      <div className="teacher-foot">
        <span className="credit-tag">{creditsFor(60)} credits / hour</span>
        <Link to={`/teacher/${teacher.id}`} className="btn btn-outline btn-sm" aria-label={`View profile of ${teacher.name}`}>
          View profile
        </Link>
      </div>
    </article>
    
  )
}
