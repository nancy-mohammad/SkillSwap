import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import TeacherCard from '../components/TeacherCard'
import VerificationBadge from '../components/VerificationBadge'
import HeroCarousel from '../components/HeroCarousel'
import { getTeachers } from '../services/api'
import { CATEGORIES } from '../data/sampleData'

function VisualAsset({ baseName, alt, className }) {
  const [extIndex, setExtIndex] = useState(0)
  const extensions = ['jpg', 'png', 'jpeg', 'webp']

  if (extIndex >= extensions.length) return null

  return (
    <img
      src={`${import.meta.env.BASE_URL}images/${encodeURIComponent(baseName)}.${extensions[extIndex]}`}
      alt={alt}
      className={className}
      loading="lazy"
      onError={() => setExtIndex((prev) => prev + 1)}
    />
  )
}

const steps = [
  {
    title: '1. Tell us what you know',
    desc: 'List the skills you can teach and the ones you want to learn—100% free online.',
    image: 'free-online',
    alt: 'Laptop displaying free online skill learning platform',
  },
  
    {
    title: '2. Schedule an online room',
    desc: 'Find a verified match and set up a convenient Zoom video meeting link.',
    image: 'schedule-online-room', 
    alt: 'Online Zoom meeting setup screen',
  },
  {
    title: '3. Meet & learn live',
    desc: 'Join interactive 1-on-1 or group video calls and practice in real time.',
    image: 'zoom-call',
    alt: 'Live group and 1-on-1 video call session',
  },
  {
    title: '4. Earn & spend time credits',
    desc: 'Teaching earns credits. Learning spends them—grow at your own pace.',
    image: 'earn-credits',
    alt: 'Learner studying on a laptop with notes',
  },
]

export default function Home() {
  const [q, setQ] = useState('')
  const navigate = useNavigate()
  const featured = getTeachers().filter((t) => t.verification !== 'none').slice(0, 3)

  const search = (e) => {
    e.preventDefault()
    navigate(`/explore?q=${encodeURIComponent(q.trim())}`)
  }

  return (
    <>
      <section className="hero hero-centered">
        <div className="container">
          <div className="hero-center-head">
            <span className="hero-kicker">Peer-to-Peer Skill Exchange</span>
            <h1>
              Learn something new. <span className="hl-gradient">Teach what you know.</span>
            </h1>
            <p className="lead hero-center-lead">
              Swap your knowledge for lessons you want to learn — powered by time credits instead of money.
            </p>

            <form className="search-bar hero-center-search" onSubmit={search} role="search">
              <label htmlFor="home-search" className="sr-only">Search skills or teachers</label>
              <input
                id="home-search"
                value={q}
                onChange={(e) => setQ(e.target.value)}
                placeholder="Try React, Spanish, UI Design, Guitar..."
              />
              <button className="btn btn-primary" type="submit">Search</button>
            </form>

            <div className="chips hero-center-chips" aria-label="Popular categories">
              {CATEGORIES.map((c) => (
                <Link key={c} className="chip" to={`/explore?category=${encodeURIComponent(c)}`}>{c}</Link>
              ))}
            </div>
          </div>

          <div className="hero-center-media">
            <HeroCarousel />
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className="section-head">
            <div>
              <h2>How SkillSwap works</h2>
              <p className="muted">Four simple steps from creating your profile to swapping live sessions.</p>
            </div>
            <Link to="/features" className="link">Explore all features →</Link>
          </div>
          <ol className="steps visual-steps">
            {steps.map((step, i) => (
              <li key={step.title} className="visual-step-card">
                <div className="visual-step-media">
                  <VisualAsset baseName={step.image} alt={step.alt} className="visual-step-img" />
                  <span className="step-num step-badge">{i + 1}</span>
                </div>
                <div className="visual-step-body">
                  <h3>{step.title}</h3>
                  <p className="muted">{step.desc}</p>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="section alt">
        <div className="container">
          <div className="section-head">
            <h2>Teachers you can trust</h2>
            <Link to="/explore" className="link">See everyone →</Link>
          </div>
          <div className="grid grid-3">
            {featured.map((t) => <TeacherCard key={t.id} teacher={t} />)}
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container split">
          <div className="cert-showcase-frame">
            <VisualAsset
              baseName="skillswap-certificate"
              alt="Sample SkillSwap certificate"
              className="cert-showcase-img"
            />
          </div>
          <div>
            <span className="hero-kicker">Skill Verification</span>
            <h2>Every teacher is verified</h2>
            <p className="muted">
              Every teacher on SkillSwap has proven their skill. Teachers with a certificate are checked with the issuer,
              and self-taught teachers pass our own portfolio review or practical task. Each profile shows exactly what was checked.
            </p>
            <div className="badge-list">
              <div><VerificationBadge type="external" /><span className="muted small">The issuer confirmed the certificate.</span></div>
              <div><VerificationBadge type="internal" /><span className="muted small">Passed our practical assessment.</span></div>
              <div><VerificationBadge type="both" /><span className="muted small">Both checks done.</span></div>
            </div>
            <div className="row-actions">
              <Link to="/certificates" className="btn btn-primary">Verify a skill</Link>
              <Link to="/features" className="btn btn-outline">How verification works</Link>
            </div>
          </div>
        </div>
      </section>

      <section className="section alt">
        <div className="container split">
          <div>
            <h2>Friendly peer-to-peer exchanges</h2>
            <p className="muted">
              Whether you are practicing conversational Spanish, debugging your first React app, or learning guitar chords,
              every session is built around mutual respect and fair time credits.
            </p>
            <div className="grid grid-2">
              <figure className="quote">
                <blockquote>“I built my first React component in a single session.”</blockquote>
                <figcaption className="muted">Sample learner</figcaption>
              </figure>
              <figure className="quote">
                <blockquote>“Teaching Python basics earned me credits for Spanish lessons.”</blockquote>
                <figcaption className="muted">Sample teacher</figcaption>
              </figure>
            </div>
          </div>
          <VisualAsset
            baseName="exchange"
            alt="Mentor and learner smiling and waving during an online skill swap"
            className="photo side-img"
          />
        </div>
      </section>

      <section className="cta">
        <div className="container cta-inner">
          <h2>Ready to swap a skill?</h2>
          <Link to="/register" className="btn btn-green">Create a free account</Link>
        </div>
      </section>
    </>
  )
}