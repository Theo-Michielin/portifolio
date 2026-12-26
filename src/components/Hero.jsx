import { useRef, useState } from 'react'
import { profile } from '../data/profile'
import { Portrait } from './Portrait'
import { WaveField } from './WaveField'
import './Hero.css'

function prefersReducedMotion() {
  return window.matchMedia('(prefers-reduced-motion: reduce)').matches
}

export function Hero() {
  const portraitRef = useRef(null)
  const [isMoving, setIsMoving] = useState(() => !prefersReducedMotion())

  return (
    <section className="hero" aria-labelledby="nome">
      <WaveField sourceRef={portraitRef} isMoving={isMoving} />

      <div className="hero__intro">
        <h1 id="nome">{profile.name}</h1>
        <p className="hero__role">Desenvolvedor web, React e Laravel.</p>
        <p>Busco estágio ou vaga júnior.</p>
        <div className="hero__actions">
          <a className="button" href="#contato">
            Falar comigo
          </a>
          <a href={profile.github}>GitHub</a>
        </div>
      </div>

      <Portrait ref={portraitRef} />

      <div className="hero__note">
        <p>
          Pense em duas pedras caindo na água. Uma sou eu, a outra é você. Onde as ondas se
          encontram, acende um ponto.
        </p>
        <button type="button" onClick={() => setIsMoving(!isMoving)}>
          {isMoving ? 'Pausar' : 'Animar'}
        </button>
      </div>
    </section>
  )
}
