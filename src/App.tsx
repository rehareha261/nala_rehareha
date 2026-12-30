import Header from './components/Header'
import Cover from './components/Cover'
import Hero from './components/Hero'
import SectionLayout from './components/SectionLayout'
import SectionHeader from './components/SectionHeader'
import ProjectCard from './components/ProjectCard'
import Resume from './components/Resume'
import SoftSkills from './components/SoftSkills'
import Contact from './components/Contact'
import Footer from './components/Footer'
import { useEffect, useRef } from 'react'
import { useContent } from './useContent'
import { useActiveSection } from './useActiveSection'

export default function App() {
  const { c } = useContent()
  const active = useActiveSection()

  // Only the active section is rendered, so the browser can't jump to it on
  // its own: bring it into view once it is mounted.
  const firstRender = useRef(true)
  useEffect(() => {
    if (firstRender.current) {
      firstRender.current = false
      return
    }
    document.getElementById(active)?.scrollIntoView()
  }, [active])

  // A visit always opens on the cover, even on a reload or a link that carries
  // a section hash (the browser would otherwise restore or jump further down).
  useEffect(() => {
    window.history.scrollRestoration = 'manual'
    const toCover = () => window.scrollTo({ top: 0, behavior: 'instant' })
    toCover()
    window.addEventListener('load', toCover, { once: true })
    return () => window.removeEventListener('load', toCover)
  }, [])

  return (
    <>
      <a
        href="#projects"
        className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:z-[60] focus:rounded-md focus:bg-ink focus:px-4 focus:py-2 focus:text-white"
      >
        Skip to content
      </a>

      <Cover />
      <Header />

      {/* Tall enough for a short section to still scroll up under the header */}
      <main className="min-h-[calc(100svh-6rem)]">
        {/* One shell for every section: the profile card stays put when the content changes */}
        <SectionLayout
          id={active}
          portraitOnSmall={active === 'intro'}
          portraitNote={active === 'intro' ? c.hero.portraitNote : undefined}
        >
          {active === 'intro' && <Hero />}

          {active === 'experience' && <Resume />}

          {/* Projects */}
          {active === 'projects' && (
            <>
              <SectionHeader title={c.projects.title} />
              <div className="max-w-4xl">
                {c.projects.items.map((project, i) => (
                  <ProjectCard key={i} project={project} />
                ))}
              </div>
            </>
          )}

          {active === 'soft' && <SoftSkills />}
          {active === 'contact' && <Contact />}
        </SectionLayout>
      </main>

      <Footer />
    </>
  )
}
