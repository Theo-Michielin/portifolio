import './Header.css'

export function Header() {
  return (
    <header className="header">
      <a className="skip-link" href="#conteudo">
        Pular para o conteúdo
      </a>
      <a className="header__mark" href="#conteudo" aria-label="Início">
        <svg viewBox="0 0 40 28" aria-hidden="true">
          <circle cx="14" cy="14" r="11" />
          <circle cx="26" cy="14" r="11" />
          <circle className="header__crossing" cx="20" cy="4.8" r="3" />
          <circle className="header__crossing" cx="20" cy="23.2" r="3" />
        </svg>
      </a>
      <nav aria-label="Seções da página">
        <a href="#projetos">Projetos</a>
        <a href="#habilidades">Habilidades</a>
        <a href="#sobre">Sobre</a>
        <a href="#contato">Contato</a>
      </nav>
    </header>
  )
}
