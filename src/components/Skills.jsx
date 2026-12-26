import { classroomTools, skills } from '../data/skills'
import { Icon } from './Icon'
import './Skills.css'

export function Skills() {
  return (
    <section className="section" id="habilidades" aria-labelledby="habilidades-titulo">
      <h2 id="habilidades-titulo">Habilidades</h2>

      <ul className="skills">
        {skills.map((skill) => (
          <li key={skill.name}>
            <Icon name={skill.icon} />
            <h3>{skill.name}</h3>
            <p>{skill.text}</p>
            <a href={skill.project.href}>{skill.project.title}</a>
          </li>
        ))}
      </ul>

      <div className="classroom-tools">
        <h3>Já usei em aula</h3>
        <ul className="tags">
          {classroomTools.map((tool) => (
            <li key={tool.name}>
              <Icon name={tool.icon} />
              {tool.name}
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
