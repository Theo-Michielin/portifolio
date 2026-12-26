import './AnnotatedScreenshot.css'

export function AnnotatedScreenshot({ screenshot, decisions }) {
  return (
    <div className="annotated">
      <figure className="annotated__figure">
        <div className="annotated__image">
          <img
            src={screenshot.src}
            width={screenshot.width}
            height={screenshot.height}
            alt={screenshot.alt}
            loading="lazy"
          />
          {decisions.map((decision, index) => (
            <span
              key={decision.title}
              className="annotated__marker annotated__marker--on-image"
              style={{ left: `${decision.left}%`, top: `${decision.top}%` }}
              aria-hidden="true"
            >
              {index + 1}
            </span>
          ))}
        </div>
        <figcaption>{screenshot.caption}</figcaption>
      </figure>

      <ol className="annotated__decisions">
        {decisions.map((decision, index) => (
          <li key={decision.title}>
            <span className="annotated__marker" aria-hidden="true">
              {index + 1}
            </span>
            <h4>{decision.title}</h4>
            <p>{decision.text}</p>
          </li>
        ))}
      </ol>
    </div>
  )
}
