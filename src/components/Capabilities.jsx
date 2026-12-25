import { capabilities } from '../data/site'
import Reveal from './Reveal'
import StarBorder, { cardStarProps } from './StarBorder'
import Icon from './Icons'
import './capabilities.css'

export default function Capabilities() {
  return (
    <section id="capabilities" className="section caps">
      <div className="container">
        <div className="sec-head">
          <div className="sec-head__left">
            <h2 className="sec-title">{capabilities.sectionEn}</h2>
            <span className="pill">{capabilities.sectionCn}</span>
          </div>
        </div>

        <ul className="caps__grid">
          {capabilities.items.map((item, i) => (
            <Reveal as="li" className="caps__wrap" key={item.title} delay={i * 90}>
              <StarBorder as="div" className="caps__card glass" {...cardStarProps}>
                <span className="caps__top">
                  <Icon name={item.icon} size={26} />
                  <em>0{i + 1}</em>
                </span>
                <h3>{item.title}</h3>
                <p>{item.desc}</p>
              </StarBorder>
            </Reveal>
          ))}
        </ul>
      </div>
    </section>
  )
}
