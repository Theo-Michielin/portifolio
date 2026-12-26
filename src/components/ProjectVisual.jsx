import './ProjectVisual.css'
import { VersionWaves } from './VersionWaves'

// Mostra as telas do projeto. Sem telas, usa o desenho das duas versões do PHP.
export function ProjectVisual({ id, screens }) {
  return (
    <div className={`project-visual project-visual--${id}`}>
      {screens ? (
        screens.map((screen) => (
          <img
            key={screen.src}
            src={screen.src}
            width={screen.width}
            height={screen.height}
            alt={screen.alt}
            loading="lazy"
          />
        ))
      ) : (
        <VersionWaves />
      )}
    </div>
  )
}
