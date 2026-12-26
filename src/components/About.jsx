import { path } from '../data/profile'
import './About.css'

export function About() {
  return (
    <section className="section" id="sobre" aria-labelledby="sobre-titulo">
      <div className="about">
        <h2 id="sobre-titulo">Sobre mim</h2>
        <div className="about__text">
          <p>
            Tenho 18 anos e procuro minha primeira experiência profissional, em uma equipe onde
            eu possa contribuir e aprender com revisão de código.
          </p>
          <p>
            Também estou entrando em Engenharia Física. As ondas deste site vêm daí.
          </p>
        </div>
      </div>

      <div className="path">
        <svg viewBox="0 0 300 40" preserveAspectRatio="none" aria-hidden="true">
          <path d="M0 4C18 4 32 36 50 36S82 4 100 4s32 32 50 32S182 4 200 4s32 32 50 32S282 4 300 4" />
        </svg>
        <ol>
          {path.map((step) => (
            <li key={step.title}>
              <h3>{step.title}</h3>
              <p>{step.text}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  )
}
