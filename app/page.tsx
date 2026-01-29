import { Hero } from './sections/Hero'
import { TechStack } from './sections/TechStack'
import { Experience } from './sections/Experience'
import { Projects } from './sections/Projects'
import { Services } from './sections/Services'
import { Contact } from './sections/Contact'

export default function Home() {
  return (
    <>
      <Hero />
      <TechStack />
      <Experience />
      <Projects />
      <Services />
      <Contact />
    </>
  )
}