import { Link } from 'react-router-dom'

// About page: why SkillSwap exists (problem, mission, the idea behind credits, what makes it different).
// "How it works" details live on the Features page.

const problems = [
  ['💸', 'Lessons are expensive', 'Private tutors and courses cost more than many students can afford.'],
  ['💡', 'Skills go unshared', 'Many people know something useful but have no simple place to teach it.'],
  ['🔎', 'Good teachers are hard to find', 'Finding a qualified person for one specific skill takes time and luck.'],
  ['🎬', 'Platforms sell courses', 'Most learning sites sell recorded content instead of connecting people.'],
]

const values = [
  ['🤝', 'Everyone can teach', 'Everyone knows something worth sharing, whether they studied it or taught themselves.'],
  ['✅', 'Every teacher is verified', 'Each teaching skill needs an approved certificate or a SkillSwap assessment.'],
  ['⚖️', 'Fair for everyone', 'One credit rule for every skill. An hour of guitar is worth the same as an hour of Python.'],
]

export default function About() {
  return (
    <>
      <section className="page-head">
        <div className="container">
          <p className="eyebrow">About</p>
          <h1>Skills are worth more when they are shared</h1>
          <p className="lead">SkillSwap is a peer-to-peer platform where people teach what they know and learn what they need, using credits instead of money.</p>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <h2>The problem</h2>
          <div className="grid grid-4">
            {problems.map(([icon, title, text]) => (
              <div key={title} className="card">
                <span className="hiw-icon" aria-hidden="true">{icon}</span>
                <h3>{title}</h3>
                <p className="muted">{text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section alt">
        <div className="container split">
          <div>
            <h2>Our mission</h2>
            <p className="lead">Make learning affordable and trustworthy by turning knowledge into something people can exchange.</p>
            <p className="muted">Teaching earns credits, and credits pay for learning. Nobody pays money, and everyone can be both a teacher and a learner.</p>
          </div>
          <div className="card">
            <h3>Why credits instead of direct swaps?</h3>
            <p className="muted">
              In a direct swap, Sarah (knows Java, wants English) must find someone who knows English and wants Java, which is rare.
              With credits, Sarah teaches Java to anyone, earns credits, and spends them to learn Photoshop from Lina.
              Nobody needs a perfect match.
            </p>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <h2>What we believe</h2>
          <div className="grid grid-3">
            {values.map(([icon, title, text]) => (
              <div key={title} className="card">
                <span className="hiw-icon" aria-hidden="true">{icon}</span>
                <h3>{title}</h3>
                <p className="muted">{text}</p>
              </div>
            ))}
          </div>
          <p className="mt row-actions">
            <Link to="/features" className="btn btn-primary">See how it works</Link>
            <Link to="/explore" className="btn btn-outline">Find a teacher</Link>
          </p>
        </div>
      </section>
    </>
  )
}
