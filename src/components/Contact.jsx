import { useRef } from 'react'
import { profile } from '../data/profile'
import { Icon } from './Icon'
import { WaveField } from './WaveField'
import './Contact.css'

const contacts = [
  { label: profile.email, icon: 'email', href: `mailto:${profile.email}` },
  { label: 'LinkedIn', icon: 'linkedin', href: profile.linkedin },
  { label: 'Currículo Lattes', icon: 'resume', href: profile.resume },
  { label: 'GitHub', icon: 'github', href: profile.github },
]

export function Contact() {
  const sourceRef = useRef(null)

  return (
    <section className="contact" id="contato" aria-labelledby="contato-titulo">
      <WaveField sourceRef={sourceRef} isMoving={false} />
      <span className="contact__source" ref={sourceRef} aria-hidden="true">
        eu
      </span>

      <h2 id="contato-titulo">Vamos conversar?</h2>
      <p className="contact__text">Estou disponível para estágio ou vaga júnior.</p>

      <ul className="contact__list">
        {contacts.map(({ label, icon, href }) => (
          <li key={label}>
            <a href={href}>
              <Icon name={icon} />
              {label}
            </a>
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
