import './Header.css'

export function Header() {
  return (
    <header className="header">
      <a className="skip-link" href="#conteudo">
        Pular para o conteúdo
      </a>
      <nav aria-label="Seções da página">
        <a href="#projetos">Projetos</a>
        <a href="#sobre">Sobre</a>
        <a href="#contato">Contato</a>
      </nav>
    </header>
  )
}
