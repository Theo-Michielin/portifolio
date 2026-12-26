import { About } from './components/About'
import { Contact } from './components/Contact'
import { Header } from './components/Header'
import { Hero } from './components/Hero'
import { Projects } from './components/Projects'
import { Skills } from './components/Skills'

export function App() {
  return (
    <>
      <Header />
      <main id="conteudo" tabIndex="-1">
        <Hero />
        <Projects />
        <Skills />
        <About />
        <Contact />
      </main>
    </>
  )
}
