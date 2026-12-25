import { useEffect, useRef, useState } from 'react'
import { hero, media, profile } from '../data/site'
import './hero.css'

export default function Hero() {
  const videoRef = useRef(null)
  const [ready, setReady] = useState(false)

  useEffect(() => {
    const v = videoRef.current
    if (!v) return
    const start = () => {
      setReady(true)
      v.play?.().catch(() => {})
    }
    v.addEventListener('canplay', start)
    if (v.readyState >= 3) start()
    return () => v.removeEventListener('canplay', start)
  }, [])

  return (
    <section id="top" className="hero">
      <div className="hero__media" aria-hidden="true">
        <video
          ref={videoRef}
          className={`hero__video ${ready ? 'is-ready' : ''}`}
          src={media.heroLoop}
          poster={media.poster}
          muted
          loop
          playsInline
          preload="auto"
        />
        <div className="hero__scrim" />
      </div>

      <div className="hero__fade" aria-hidden="true" />

      <div className="hero__meta">
        <span>{hero.metaLeft}</span>
        <span className="hero__meta-mid">{hero.metaMid}</span>
        <span>{hero.metaRight}</span>
      </div>

      <div className="hero__title">
        <h1>{profile.nameDisplay}</h1>
        <div className="hero__roles">
          {profile.roles.map((r) => (
            <em key={r}>{r}</em>
          ))}
        </div>
      </div>

      <div className="hero__spacer" />

      <div className="hero__foot">
        <div className="hero__left">
          <div className="hero__stat">
            <strong>
              {hero.stat.value}
              <i>{hero.stat.suffix}</i>
            </strong>
            <p>
              {hero.stat.label[0]}
              <br />
              <em>{hero.stat.label[1]}</em>
            </p>
          </div>
          <div className="hero__actions">
            <a className="btn-cta" href={hero.ctaHref} data-cursor="hover">
              <span>{hero.cta}</span>
              <svg width="11" height="11" viewBox="0 0 12 12" fill="none" aria-hidden="true">
                <path d="M2.5 9.5L9.5 2.5M9.5 2.5H4M9.5 2.5V8" stroke="currentColor" strokeWidth="1.5" />
              </svg>
            </a>
          </div>
        </div>

        <div className="hero__statement">
          <span className="hero__statement-en">{hero.statementEn}</span>
          <p>{hero.statement.map((line) => <span key={line}>{line}</span>)}</p>
        </div>
      </div>
    </section>
  )
}
