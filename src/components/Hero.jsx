import { profile } from '../data/profile'
import { WaveField } from './WaveField'
import './Hero.css'

export function Hero() {
  return (
    <section className="hero" aria-labelledby="nome">
      <div className="hero__intro">
        <h1 id="nome" className="hero__name">
          {profile.name}
        </h1>
        <p className="hero__role">
          Desenvolvedor web em início de carreira. React no frontend, PHP e Laravel no
          backend.
        </p>
        <p className="hero__goal">
          Busco <strong>estágio ou vaga júnior</strong> em desenvolvimento web, frontend ou
          full-stack.
        </p>
        <div className="hero__actions">
          <a className="button" href="#contato">
            Falar comigo
          </a>
          <a className="text-link" href="#projetos">
            Ver projetos
          </a>
          <a className="text-link" href={profile.github}>
            GitHub
          </a>
        </div>
      </div>
      <WaveField />
    </section>
  )
}
