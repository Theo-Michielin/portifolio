import { About } from './components/About'
import { Contact } from './components/Contact'
import { Header } from './components/Header'
import { Hero } from './components/Hero'
import { Projects } from './components/Projects'

export function App() {
  return (
    <>
      <Header />
      <main id="conteudo" tabIndex="-1">
        <Hero />
        <Projects />
        <About />
        <Contact />
      </main>
    </>
  )
}
