import { about, brands, media, profile } from '../data/site'
import { useCountUp, useInView } from '../hooks'
import Reveal from './Reveal'
import StarBorder, { cardStarProps } from './StarBorder'
import './profile.css'

function Stat({ item, delay }) {
  const [ref, inView] = useInView({ threshold: 0.4 })

  if (item.type === 'logos') {
    return (
      <li ref={ref} className={`stat stat--logos ${inView ? 'is-in' : ''}`} style={{ '--d': `${delay}ms` }}>
        <ul className="stat__brands">
          {item.brands.map((key) => {
            const b = brands[key]
            return (
              <li key={key} className={`brand brand--${b.tone}`}>
                <img src={b.logo} alt={b.name} loading="lazy" />
              </li>
            )
          })}
        </ul>
      </li>
    )
  }

  const target = Number(item.value) || 0
  const n = useCountUp(target, inView, 1400)

  return (
    <li ref={ref} className={`stat-wrap ${inView ? 'is-in' : ''}`} style={{ '--d': `${delay}ms` }}>
      <StarBorder as="div" className="stat glass" {...cardStarProps}>
        <strong>
          {n}
          <i>{item.suffix}</i>
        </strong>
        <span>{item.label}</span>
      </StarBorder>
    </li>
  )
}

export default function Profile() {
  return (
    <section id="about" className="section profile">
      <div className="container">
        <div className="sec-head">
          <div className="sec-head__left">
            <h2 className="sec-title">{about.sectionEn}</h2>
            <span className="pill">{about.sectionCn}</span>
          </div>
        </div>

        <div className="profile__grid">
          <Reveal className="profile__card-wrap">
            <StarBorder as="div" className="profile__card glass" {...cardStarProps}>
              <div className="profile__frame">
                <img src={media.portrait} alt={`${profile.name} 形象照`} loading="lazy" />
                <span className="profile__veil" aria-hidden="true" />
                <span className="profile__caption">{profile.name}</span>
              </div>
            </StarBorder>
          </Reveal>

          <Reveal className="profile__info-wrap" delay={120}>
            <StarBorder as="div" className="profile__info glass" {...cardStarProps}>
              <div className="profile__edu">
                <p className="profile__edu-title">
                  <span className="mono">EDUCATION</span>
                  <span>教育经历</span>
                </p>
                {about.education.map((row) => (
                  <div className="profile__row" key={row.year}>
                    <span className="profile__year">{row.year}</span>
                    <span className="profile__role">{row.role}</span>
                    <span className="profile__org">{row.org}</span>
                  </div>
                ))}
              </div>
              {about.paragraphs.map((p) => (
                <p key={p.slice(0, 12)} className="profile__para">
                  {p}
                </p>
              ))}
              <ul className="profile__keywords">
                {about.keywords.map((k) => (
                  <li key={k}>{k}</li>
                ))}
              </ul>
              <p className="profile__contactline">{about.contactLine}</p>
            </StarBorder>
          </Reveal>
        </div>

        <div className="profile__timeline">
          {about.timeline.map((row, i) => (
            <Reveal
              as="div"
              className="profile__row"
              key={row.year}
              delay={60}
              style={{ '--row-o': (1 - i * 0.12).toFixed(2) }}
            >
              <span className="profile__year">{row.year}</span>
              <span className="profile__role">{row.role}</span>
              <span className="profile__org">{row.org}</span>
            </Reveal>
          ))}
        </div>

        <ul className="profile__stats">
          {about.stats.map((item, i) => (
            <Stat key={item.brands.join('-')} item={item} delay={i * 90} />
          ))}
        </ul>
        <p className="profile__statsnote">{about.statsNote}</p>
      </div>
    </section>
  )
}
