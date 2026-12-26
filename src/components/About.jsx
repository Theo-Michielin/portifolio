import { education, profile } from '../data/profile'
import './About.css'

export function About() {
  return (
    <section className="section about" id="sobre" aria-labelledby="sobre-titulo">
      <div className="about__text">
        <h2 id="sobre-titulo" className="section__title">
          Sobre mim
        </h2>
        <p>
          Sou {profile.fullName}, tenho 18 anos e moro no {profile.location}. Terminei o técnico
          em Informática para Internet no IFRS e agora começo Engenharia Física na UFRGS.
        </p>
        <p>
          Ainda não tenho experiência profissional. O que posso mostrar são projetos pequenos,
          com decisões que sei explicar e sem esconder o que ainda falta neles.
        </p>
        <p>
          Procuro uma equipe em que eu possa contribuir desde cedo, receber revisão de código e
          aprender como um sistema se mantém depois de entregue.
        </p>
      </div>

      <div className="about__education">
        <h3>Formação</h3>
        <ul>
          {education.map((item) => (
            <li key={item.course}>
              <h4>{item.course}</h4>
              <p>
                <abbr title={item.schoolName}>{item.school}</abbr>, {item.level.toLowerCase()}
              </p>
              <p className="about__status">{item.status}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
