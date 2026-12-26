import { useId, useState } from 'react'
import './ProjectDetails.css'

export function ProjectDetails({ details }) {
  const [isOpen, setIsOpen] = useState(false)
  const contentId = useId()

  return (
    <div className="project-details">
      <button
        type="button"
        aria-expanded={isOpen}
        aria-controls={contentId}
        onClick={() => setIsOpen(!isOpen)}
      >
        Detalhes
      </button>

      <div className="project-details__content" id={contentId}>
        <dl>
          {details.map((detail) => (
            <div key={detail.title}>
              <dt>{detail.title}</dt>
              <dd>{detail.text}</dd>
            </div>
          ))}
        </dl>
      </div>
    </div>
  )
}
