import './Header.css'

const sections = [
  { label: 'Projetos', href: '#projetos' },
  { label: 'Habilidades', href: '#habilidades' },
  { label: 'Sobre', href: '#sobre' },
  { label: 'Contato', href: '#contato' },
]

export function Header() {
  return (
    <header className="header">
      <a className="skip-link" href="#conteudo">
        Pular para o conteúdo
      </a>
      <nav aria-label="Seções da página">
        <ul className="header__links">
          {sections.map((section) => (
            <li key={section.href}>
              <a href={section.href}>{section.label}</a>
            </li>
          ))}
        </ul>
      </nav>
    </header>
  )
}
