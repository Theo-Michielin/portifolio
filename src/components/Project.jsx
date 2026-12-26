import { Icon } from './Icon'
import './Project.css'
import { ProjectVisual } from './ProjectVisual'

export function Project({ project }) {
  const { id, title, summary, kind, role, technologies, repository, demo, screens, details } =
    project

  return (
    <article className="project" id={id}>
      <ProjectVisual id={id} screens={screens} />

      <div className="project__text">
        <p className="project__kind">{kind}</p>
        <h3>{title}</h3>
        <p className="project__summary">{summary}</p>
        <p className="project__role">{role}</p>

        <ul className="tags" aria-label="Tecnologias">
          {technologies.map((technology) => (
            <li key={technology}>{technology}</li>
          ))}
        </ul>

        <details>
          <summary>Detalhes</summary>
          <dl>
            {details.map((detail) => (
              <div key={detail.title}>
                <dt>{detail.title}</dt>
                <dd>{detail.text}</dd>
              </div>
            ))}
          </dl>
        </details>

        <div className="project__links">
          {demo && <a href={demo}>Abrir projeto</a>}
          {repository ? (
            <a href={repository}>
              <Icon name="github" />
              Código no GitHub
            </a>
          ) : (
            <span>Código privado da equipe</span>
          )}
        </div>
      </div>
    </article>
  )
}
