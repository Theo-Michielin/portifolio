import './Project.css'

export function Project({ project, children }) {
  const titleId = `${project.id}-titulo`

  return (
    <article className="project" id={project.id} aria-labelledby={titleId}>
      <header className="project__header">
        <h3 id={titleId} className="project__title">
          {project.title}
        </h3>
        <p className="project__context">{project.context}</p>
      </header>

      <div className="project__evidence">{children}</div>

      <dl className="project__story">
        <div>
          <dt>Problema</dt>
          <dd>{project.problem}</dd>
        </div>
        <div>
          <dt>Solução</dt>
          <dd>{project.solution}</dd>
        </div>
        <div>
          <dt>Resultado</dt>
          <dd>{project.result}</dd>
        </div>
        {project.lesson && (
          <div>
            <dt>O que aprendi</dt>
            <dd>{project.lesson}</dd>
          </div>
        )}
      </dl>

      <footer className="project__footer">
        <p>{project.technologies.join(', ')}</p>
        <p className="project__links">
          {project.repository ? (
            <a className="text-link" href={project.repository}>
              Código no GitHub
            </a>
          ) : (
            <span>{project.repositoryNote}</span>
          )}
          {project.demo && (
            <a className="text-link" href={project.demo}>
              Demonstração
            </a>
          )}
        </p>
      </footer>
    </article>
  )
}
