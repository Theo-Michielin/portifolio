import { profile } from '../data/profile'
import './Contact.css'

const contacts = [
  {
    label: 'E-mail',
    text: profile.email,
    href: profile.email && `mailto:${profile.email}`,
  },
  {
    label: 'LinkedIn',
    text: profile.linkedin && 'Ver perfil',
    href: profile.linkedin,
  },
  {
    label: 'Currículo',
    text: profile.resume && 'Abrir PDF',
    href: profile.resume,
  },
  {
    label: 'GitHub',
    text: 'Theo-Michielin',
    href: profile.github,
  },
]

export function Contact() {
  return (
    <section className="contact" id="contato" aria-labelledby="contato-titulo">
      <div className="contact__content">
        <h2 id="contato-titulo" className="section__title">
          Vamos conversar?
        </h2>
        <p className="contact__invitation">
          Estou disponível para estágio ou vaga júnior em desenvolvimento web.
        </p>

        <dl className="contact__list">
          {contacts.map((contact) => (
            <div key={contact.label}>
              <dt>{contact.label}</dt>
              <dd>
                {contact.href ? (
                  <a href={contact.href}>{contact.text}</a>
                ) : (
                  <span className="contact__missing">A preencher</span>
                )}
              </dd>
            </div>
          ))}
        </dl>

        <footer className="contact__footer">
          <a className="text-link" href={profile.siteRepository}>
            Código deste site
          </a>
          <a className="text-link" href="#conteudo">
            Voltar ao topo
          </a>
        </footer>
      </div>
    </section>
  )
}
