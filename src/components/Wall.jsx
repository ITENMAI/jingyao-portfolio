import { useState } from 'react'
import { wall } from '../data/site'
import Reveal from './Reveal'
import StarBorder, { cardStarProps } from './StarBorder'
import Icon from './Icons'
import './wall.css'

export default function Wall() {
  const [open, setOpen] = useState(false)

  return (
    <section id="archive" className="section wall">
      <div className="container">
        <button
          type="button"
          className={`wall__head ${open ? 'is-open' : ''}`}
          onClick={() => setOpen((v) => !v)}
          aria-expanded={open}
          data-cursor="hover"
        >
          <span className="wall__toggle" aria-hidden="true">
            <span className="wall__toggle-label">{open ? '收起' : '展开更多'}</span>
            <Icon name="arrow" size={15} className="wall__toggle-ico" />
          </span>
        </button>

        <div className={`wall__body ${open ? 'is-open' : ''}`} aria-hidden={!open}>
          <ul className="wall__grid">
            {wall.items.map((item, i) => (
              <Reveal as="li" className={`wall__item ${item.layout === 'wide' ? 'wall__item--wide' : ''}`} key={item.id} delay={(i % 6) * 45}>
                <StarBorder as="a" href={item.href} target="_blank" rel="noreferrer" className="wall__link glass" {...cardStarProps}>
                  <img src={item.cover} alt={`${item.title} 封面`} loading="lazy" />
                  <span className="wall__veil" aria-hidden="true" />
                  <span className="wall__caption">
                    <span className="wall__id">{item.id}</span>
                    <span className="wall__title">{item.title}</span>
                  </span>
                  <span className="wall__play" aria-hidden="true">
                    <svg width="10" height="11" viewBox="0 0 10 11" fill="none">
                      <path d="M1 1.4l7.4 4.1L1 9.6V1.4z" fill="currentColor" />
                    </svg>
                  </span>
                </StarBorder>
              </Reveal>
            ))}
          </ul>
        </div>
      </div>
    </section>
  )
}
