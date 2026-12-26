import { classroomTools, education, projectSkills } from '../data/profile'
import './About.css'

export function About() {
  return (
    <section className="section about" id="sobre" aria-labelledby="sobre-titulo">
      <h2 id="sobre-titulo">Sobre</h2>
      <p className="about__text">
        Tenho 18 anos e procuro minha primeira experiência profissional, em uma equipe onde eu
        possa contribuir e aprender com revisão de código.
      </p>

      <div className="about__lists">
        <div>
          <h3>Formação</h3>
          <ul>
            {education.map((item) => (
              <li key={item.course}>
                {item.course}
                <span>
                  {item.school}, {item.status}
                </span>
              </li>
            ))}
          </ul>
        </div>
        <div>
          <h3>Uso nos projetos</h3>
          <p>{projectSkills.join(', ')}</p>
        </div>
        <div>
          <h3>Já usei em aula</h3>
          <p>{classroomTools.join(', ')}</p>
        </div>
      </div>
    </section>
  )
}
