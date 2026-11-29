import { VERIFICATION_INFO } from '../data/sampleData'

// Always shows a text label so meaning never relies on colour alone.
export default function VerificationBadge({ type = 'none', showHint = false }) {
  const info = VERIFICATION_INFO[type] || VERIFICATION_INFO.none
  return (
    <span className={`vbadge vbadge-${info.tone}`} title={info.hint}>
      <span aria-hidden="true">{type === 'none' ? '○' : '✓'}</span> {info.label}
      {showHint && <small className="vhint">{info.hint}</small>}
    </span>
  )
}
