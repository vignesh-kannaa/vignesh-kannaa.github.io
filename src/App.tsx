import Hero from './components/Hero'
import Nav from './components/Nav'
import { About, Contact, Experience, Featured, Footer, Projects, Skills } from './components/Sections'

export default function App() {
  return (
    <>
      <a className="skip" href="#about">Skip to content</a>
      <Nav />
      <main>
        <Hero />
        <About />
        <Featured />
        <Experience />
        <Projects />
        <Skills />
        <Contact />
      </main>
      <Footer />
    </>
  )
}
