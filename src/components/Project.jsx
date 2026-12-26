import './Project.css'

export function Project({ project }) {
  const { title, summary, context, technologies, repository, demo, image, details } = project

  return (
    <article className={image ? 'project project--with-image' : 'project'}>
      {image && (
        <img
          className="project__image"
          src={image.src}
          width={image.width}
          height={image.height}
          alt={image.alt}
          loading="lazy"
        />
      )}

      <h3>{title}</h3>

      <div className="project__text">
        <p className="project__summary">{summary}</p>
        <p className="project__context">
          {context}
          <br />
          {technologies}
        </p>

        <div className="project__links">
          {demo && <a href={demo}>Abrir projeto</a>}
          {repository ? <a href={repository}>Código</a> : <span>Código privado da equipe</span>}
        </div>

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
      </div>
    </article>
  )
}
