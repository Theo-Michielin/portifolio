import { useRef } from 'react'
import { profile } from '../data/profile'
import { WaveField } from './WaveField'
import './Contact.css'

const contacts = [
  { label: 'E-mail', href: profile.email && `mailto:${profile.email}` },
  { label: 'LinkedIn', href: profile.linkedin },
  { label: 'Currículo', href: profile.resume },
  { label: 'GitHub', href: profile.github },
]

export function Contact() {
  const sourceRef = useRef(null)

  return (
    <section className="contact" id="contato" aria-labelledby="contato-titulo">
      <WaveField sourceRef={sourceRef} isMoving={false} />
      <span className="contact__source" ref={sourceRef} />

      <h2 id="contato-titulo">Vamos conversar?</h2>

      <ul className="contact__list">
        {contacts.map(({ label, href }) => (
          <li key={label}>
            {href ? <a href={href}>{label}</a> : <span>{label} (a preencher)</span>}
          </li>
        ))}
      </ul>

      <footer className="contact__footer">
        <p>{profile.fullName}</p>
        <a href={profile.siteRepository}>Código deste site</a>
      </footer>
    </section>
  )
}
