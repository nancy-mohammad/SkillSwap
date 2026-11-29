import { useState, useEffect, useCallback } from 'react'

const SLIDES = [
  {
    baseName: 'communication',
    alt: 'Diverse community members connecting across languages and cultures',
    badge: 'Step 1 · Global Community',
    title: 'Connect across languages & cultures',
    subtitle: 'Meet learners and mentors from around the world ready to swap skills.',
    accent: '#0EA5E9',
    softBg: '#E0F2FE',
    badgeText: '#0369A1',
  },
  {
    baseName: 'book-session',
    alt: 'Student booking an online class on a laptop',
    badge: 'Step 2 · Book a Session',
    title: 'Book a session with credits',
    subtitle: 'Pick a time that suits you both. No cash payments or subscriptions.',
    accent: '#4F46E5',
    softBg: '#EEF2FF',
    badgeText: '#3730A3',
  },
  {
    baseName: 'learn',
    alt: 'Learner taking a live 1-on-1 online video lesson on a laptop',
    badge: 'Step 3 · 1-on-1 Live Lessons',
    title: 'Learn directly from verified peers',
    subtitle: 'Get personalized guidance in coding, languages, design, music, and more.',
    accent: '#F97316',
    softBg: '#FFEDD5',
    badgeText: '#C2410C',
  },
  {
    baseName: 'learning-as-a-team',
    alt: 'Overhead view of students collaborating and taking notes together',
    badge: 'Step 4 · Collaborative Growth',
    title: 'Practice & grow as a team',
    subtitle: 'Teach what you know to earn credits and unlock new skills together.',
    accent: '#10B981',
    softBg: '#D1FAE5',
    badgeText: '#065F46',
  },
]

const INTERVAL_MS = 3000

function SmartImage({ baseName, alt, className, loading = 'lazy' }) {
  const [extIndex, setExtIndex] = useState(0)
  const extensions = ['jpg', 'png', 'jpeg', 'webp']

  if (extIndex >= extensions.length) {
    return (
      <div className={`photo ph ${className}`} role="img" aria-label={alt}>
        <span className="ph-mark">S</span>
      </div>
    )
  }

  const src = `${import.meta.env.BASE_URL}images/${encodeURIComponent(baseName)}.${extensions[extIndex]}`

  return (
    <img
      src={src}
      alt={alt}
      className={className}
      loading={loading}
      onError={() => setExtIndex((prev) => prev + 1)}
    />
  )
}

export default function HeroCarousel() {
  const [active, setActive] = useState(0)
  const [paused, setPaused] = useState(false)

  const next = useCallback(() => {
    setActive((prev) => (prev + 1) % SLIDES.length)
  }, [])

  const prev = useCallback(() => {
    setActive((prev) => (prev - 1 + SLIDES.length) % SLIDES.length)
  }, [])

  useEffect(() => {
    if (paused) return undefined
    const timer = window.setInterval(next, INTERVAL_MS)
    return () => window.clearInterval(timer)
  }, [paused, next, active])

  const current = SLIDES[active]

  return (
    <div
      className="showcase-wrapper"
      style={{
        '--slide-accent': current.accent,
        '--slide-soft': current.softBg,
        '--slide-badge-text': current.badgeText,
      }}
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onFocus={() => setPaused(true)}
      onBlur={() => setPaused(false)}
      role="region"
      aria-roledescription="carousel"
      aria-label="How SkillSwap works visual tour"
    >
      <div className="showcase-stage">
        {SLIDES.map((slide, index) => {
          const isCurrent = index === active
          return (
            <div
              key={slide.baseName}
              className={`showcase-slide${isCurrent ? ' is-active' : ''}`}
              aria-hidden={!isCurrent}
            >
              <SmartImage
                baseName={slide.baseName}
                alt={slide.alt}
                className="showcase-img"
                loading={index === 0 ? 'eager' : 'lazy'}
              />
              <div className="showcase-overlay" aria-hidden="true" />
            </div>
          )
        })}

        <div className="showcase-header">
          <span className="showcase-pill">
            <span className="showcase-pulse" aria-hidden="true" />
            {current.badge}
          </span>
          <span className="showcase-step">
            0{active + 1} / 0{SLIDES.length}
          </span>
        </div>

        <button
          type="button"
          className="showcase-nav showcase-prev"
          onClick={prev}
          aria-label="Previous slide"
        >
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round">
            <path d="m15 18-6-6 6-6" />
          </svg>
        </button>
        <button
          type="button"
          className="showcase-nav showcase-next"
          onClick={next}
          aria-label="Next slide"
        >
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round">
            <path d="m9 18 6-6-6-6" />
          </svg>
        </button>

        <div className="showcase-footer">
          <div className="showcase-text">
            <h3>{current.title}</h3>
            <p>{current.subtitle}</p>
          </div>

          <div className="showcase-bars" role="tablist" aria-label="Select slide">
            {SLIDES.map((slide, index) => {
              const isCurrent = index === active
              return (
                <button
                  key={slide.baseName}
                  type="button"
                  role="tab"
                  aria-selected={isCurrent}
                  aria-label={`Slide ${index + 1}: ${slide.title}`}
                  className={`showcase-bar${isCurrent ? ' is-active' : ''}${paused ? ' is-paused' : ''}`}
                  onClick={() => setActive(index)}
                >
                  <span className="showcase-bar-fill" />
                </button>
              )
            })}
          </div>
        </div>
      </div>

      <div className="showcase-thumbs" role="tablist" aria-label="Slide previews">
        {SLIDES.map((slide, index) => {
          const isCurrent = index === active
          return (
            <button
              key={slide.baseName}
              type="button"
              onClick={() => setActive(index)}
              className={`showcase-thumb${isCurrent ? ' is-active' : ''}`}
              aria-label={`Show ${slide.badge}`}
            >
              <SmartImage baseName={slide.baseName} alt="" className="showcase-thumb-img" />
              <span className="showcase-thumb-label">{slide.badge}</span>
            </button>
          )
        })}
      </div>
    </div>
  )
}