import { contact, profile } from '../data/site'
import Reveal from './Reveal'
import Icon from './Icons'
import './contact.css'

export default function Contact() {
  return (
    <section id="contact" className="contact">
      <div className="contact__glow" aria-hidden="true" />

      <div className="contact__inner container">
        <div className="sec-head">
          <div className="sec-head__left">
            <h2 className="sec-title">{contact.sectionEn}</h2>
            <span className="pill">{contact.sectionCn}</span>
          </div>
        </div>

        <div className="contact__body">
          <Reveal className="contact__lead">
            <p>
              {(Array.isArray(contact.lead) ? contact.lead : [contact.lead]).map((line) => (
                <span className="contact__lead-line" key={line}>{line}</span>
              ))}
            </p>
          </Reveal>

          <Reveal className="contact__actions" delay={140}>
            <a className="btn-cta contact__mail" href={`mailto:${profile.email}`} data-cursor="hover">
              <Icon name="mail" size={15} />
              {contact.emailLabel}
            </a>
            <a className="chip" href={`tel:${profile.phone}`} data-cursor="hover">
              <Icon name="phone" size={15} />
              {profile.phoneFmt}
            </a>
            <span className="chip">
              <Icon name="pin" size={15} />
              {profile.location}
            </span>
          </Reveal>
        </div>
      </div>

      <footer className="contact__foot container">
        <span>{contact.signatureLeft}</span>
        <span className="contact__foot-right">{contact.signatureRight}</span>
      </footer>
    </section>
  )
}
