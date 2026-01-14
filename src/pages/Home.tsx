import { Hero } from '../components/Hero.tsx'
import { About } from '../components/About.tsx'
import { Skills } from '../components/Skills.tsx'
import { Contact } from '../components/Contact.tsx'

export function HomePage() {
  return (
    <>
      <Hero />
      <About />
      <Skills />
      <Contact />
    </>
  )
}


