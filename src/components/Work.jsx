import { work } from '../data/site'
import Reveal from './Reveal'
import StarBorder, { cardStarProps } from './StarBorder'
import Icon from './Icons'
import './work.css'

/** 横版主线里的图文条目：左图右文 */
function Row({ item }) {
  const head = (
    <>
      <span className="work__num">{item.id}</span>
      <h3 className="work__title">
        {item.title}
        {item.link ? <Icon name="arrow" size={14} className="work__title-ico" /> : null}
      </h3>
    </>
  )

  // 纯文字条目：左列标题信息 + 标签，右列亮点与正文
  if (item.textOnly) {
    return (
      <Reveal as="li" className="work__row-wrap">
        <StarBorder as="div" className="work__row work__row--text glass" {...cardStarProps}>
          <div className="work__panel">
            <div className="work__col">
              {head}
              <span className="work__tags">
                {item.tags.map((t) => (
                  <em key={t}>{t}</em>
                ))}
              </span>
            </div>
            <div className="work__col work__col--body">
              <p className="work__highlight">{item.highlight}</p>
              <p className="work__desc">{item.desc}</p>
            </div>
          </div>
        </StarBorder>
      </Reveal>
    )
  }

  const body = (
    <>
      {head}
      <p className="work__highlight">{item.highlight}</p>
      <p className="work__desc">{item.desc}</p>
      <div className="work__foot">
        <span className="work__tags">
          {item.tags.map((t) => (
            <em key={t}>{t}</em>
          ))}
        </span>
        <span className="work__arrow" aria-hidden="true">
          <Icon name="arrow" size={16} />
        </span>
      </div>
    </>
  )

  return (
    <Reveal as="li" className="work__row-wrap">
      <StarBorder as="div" className="work__row glass" {...cardStarProps}>
        {item.image ? (
          <a
            className="work__shot"
            href={item.link || undefined}
            target={item.link ? '_blank' : undefined}
            rel={item.link ? 'noreferrer' : undefined}
            style={{ backgroundImage: `url(${item.image})` }}
            data-cursor="hover"
          >
            <span className="work__badge">{item.tags[0]}</span>
          </a>
        ) : null}

        {item.link ? (
          <a className="work__panel" href={item.link} target="_blank" rel="noreferrer" data-cursor="hover">
            {body}
          </a>
        ) : (
          <div className="work__panel">{body}</div>
        )}
      </StarBorder>
    </Reveal>
  )
}

export default function Work() {
  const { feature } = work

  return (
    <section id="work" className="section work">
      <div className="container">
        <div className="sec-head">
          <div className="sec-head__left">
            <h2 className="sec-title">{work.sectionEn}</h2>
            <span className="pill">{work.sectionCn}</span>
          </div>
        </div>

        <ul className="work__rows">
          {work.rows.map((item) => (
            <Row key={item.id} item={item} />
          ))}
        </ul>

        <div className="work__feature">
          <aside className="work__side">
            <h3 className="work__side-title">{feature.titleEn}</h3>
            <span className="pill">{feature.titleCn}</span>
            <p className="work__side-note">{feature.note}</p>
          </aside>

          <ul className="work__cards">
            {feature.items.map((item, i) => (
              <Reveal as="li" className="wcard" key={item.id} delay={i * 90}>
                <StarBorder
                  as="a"
                  className="wcard__link glass"
                  href={item.link}
                  target="_blank"
                  rel="noreferrer"
                  {...cardStarProps}
                >
                  <span
                    className="wcard__shot"
                    style={{ backgroundImage: `url(${item.image})` }}
                    aria-hidden="true"
                  />
                  <span className="wcard__veil" aria-hidden="true" />
                  <span className="wcard__body">
                    <span className="wcard__id">{item.id}</span>
                    <span className="wcard__title">{item.title}</span>
                    <span className="wcard__meta">{item.meta}</span>
                    <span className="wcard__role">{item.role}</span>
                  </span>
                  <span className="wcard__go" aria-hidden="true">
                    <Icon name="arrow" size={15} />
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
