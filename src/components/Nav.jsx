import { useMemo } from 'react'
import { nav, profile } from '../data/site'
import { useActiveSection, useLocalTime, useScrollState } from '../hooks'
import './nav.css'

export default function Nav() {
  const { scrolled } = useScrollState()
  const ids = useMemo(() => ['top', ...nav.map((n) => n.id)], [])
  const active = useActiveSection(ids)
  const time = useLocalTime()

  return (
    <nav className={`nav ${scrolled ? 'is-scrolled' : ''}`}>
      <div className="nav__inner">
        <a className="nav__logo" href="#top" aria-label={profile.name} data-cursor="hover">
          <span className="nav__mark" aria-hidden="true">
            M
          </span>
          <span className="nav__name">
            {profile.name}
            <em>{profile.nameEn}</em>
          </span>
        </a>

        <ul className="nav__links">
          {nav.map((item) => (
            <li key={item.id}>
              <a
                href={`#${item.id}`}
                className={active === item.id ? 'is-active' : ''}
                data-cursor="hover"
              >
                <span className="nav__br">[</span>
                {item.label}
                <span className="nav__br">]</span>
              </a>
            </li>
          ))}
        </ul>

        <div className="nav__right">
          <span className="nav__time" title="本地时间（重庆）">
            <i className="nav__dot" />
            CQ {time}
          </span>
          <a className="nav__cta" href="#contact" data-cursor="hover">
            <svg width="13" height="13" viewBox="0 0 14 14" fill="none" aria-hidden="true">
              <rect x="1" y="2.6" width="12" height="8.8" rx="1.4" stroke="currentColor" strokeWidth="1.1" />
              <path d="M1.4 3.7L7 7.6l5.6-3.9" stroke="currentColor" strokeWidth="1.1" />
            </svg>
            <span>联系我</span>
          </a>
        </div>
      </div>
    </nav>
  )
}
