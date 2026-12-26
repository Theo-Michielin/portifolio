import { projects } from '../data/projects'
import { Project } from './Project'
import './Projects.css'

export function Projects() {
  return (
    <section className="section projects" id="projetos" aria-labelledby="projetos-titulo">
      <h2 id="projetos-titulo">Projetos</h2>
      {projects.map((project) => (
        <Project key={project.id} project={project} />
      ))}
    </section>
  )
}
