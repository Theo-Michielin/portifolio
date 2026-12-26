import { legacyRescue, provisions, taskList } from '../data/projects'
import { AnnotatedScreenshot } from './AnnotatedScreenshot'
import { Project } from './Project'
import { RequestStates } from './RequestStates'
import { StudyFindings } from './StudyFindings'
import './Projects.css'

export function Projects() {
  return (
    <section className="section projects" id="projetos" aria-labelledby="projetos-titulo">
      <h2 id="projetos-titulo" className="section__title">
        Projetos
      </h2>

      <Project project={provisions}>
        <AnnotatedScreenshot
          screenshot={provisions.screenshot}
          decisions={provisions.decisions}
        />
      </Project>

      <div className="projects__pair">
        <Project project={legacyRescue}>
          <StudyFindings findings={legacyRescue.studyFindings} />
        </Project>
        <Project project={taskList}>
          <RequestStates />
        </Project>
      </div>
    </section>
  )
}
