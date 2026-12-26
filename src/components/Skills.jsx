import { classroomTools, skills } from '../data/skills'
import './Skills.css'

export function Skills() {
  return (
    <section className="section skills" id="habilidades" aria-labelledby="habilidades-titulo">
      <h2 id="habilidades-titulo" className="section__title">
        Habilidades, e onde usei cada uma
      </h2>

      <ul className="skills__list">
        {skills.map((skill) => (
          <li key={skill.name} className="skills__item">
            <h3>{skill.name}</h3>
            <p>{skill.evidence}</p>
            <a className="text-link" href={skill.source.href}>
              {skill.source.label}
            </a>
          </li>
        ))}
      </ul>

      <p className="skills__others">
        Também já usei em aula e nos projetos: {classroomTools.join(', ')}.
      </p>
    </section>
  )
}
