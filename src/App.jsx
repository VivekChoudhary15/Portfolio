import { useCallback, useEffect, useState } from 'react'
import { projects } from './data'
import useReveal from './hooks/useReveal'
import Nav from './components/Nav'
import Hero from './components/Hero'
import About from './components/About'
import Experience from './components/Experience'
import Projects from './components/Projects'
import ProjectModal from './components/ProjectModal'
import Skills from './components/Skills'
import Achievements from './components/Achievements'
import Education from './components/Education'
import Contact from './components/Contact'
import Footer from './components/Footer'
import CommandPalette from './components/CommandPalette'

const projectFromHash = () => {
  const m = window.location.hash.match(/^#projects\/(.+)$/)
  return m && projects.some((p) => p.id === m[1]) ? m[1] : null
}

export default function App() {
  const [theme, setTheme] = useState(() => document.documentElement.dataset.theme || 'dark')
  const [paletteOpen, setPaletteOpen] = useState(false)
  const [projectId, setProjectId] = useState(projectFromHash)

  useReveal()

  // Theme
  useEffect(() => {
    document.documentElement.dataset.theme = theme
    document.querySelector('meta[name="theme-color"]')?.setAttribute('content', theme === 'dark' ? '#0a0c10' : '#f7f7f4')
    try {
      localStorage.setItem('theme', theme)
    } catch {
      /* storage unavailable */
    }
    window.dispatchEvent(new Event('themechange'))
  }, [theme])
  const toggleTheme = useCallback(() => setTheme((t) => (t === 'dark' ? 'light' : 'dark')), [])

  // Ctrl/Cmd + K opens the command palette
  useEffect(() => {
    const onKey = (e) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault()
        setPaletteOpen((o) => !o)
      }
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [])

  // Project case studies are deep-linkable: /#projects/<id>
  const openProject = useCallback((id) => {
    setProjectId(id)
    history.replaceState(null, '', `#projects/${id}`)
  }, [])
  const closeProject = useCallback(() => {
    setProjectId(null)
    if (window.location.hash.startsWith('#projects/')) history.replaceState(null, '', '#projects')
  }, [])
  useEffect(() => {
    const onHash = () => setProjectId(projectFromHash())
    window.addEventListener('hashchange', onHash)
    return () => window.removeEventListener('hashchange', onHash)
  }, [])
  useEffect(() => {
    if (projectFromHash()) document.getElementById('projects')?.scrollIntoView()
  }, [])

  return (
    <>
      <a className="skip-link" href="#main">
        Skip to content
      </a>
      <Nav theme={theme} onToggleTheme={toggleTheme} onOpenPalette={() => setPaletteOpen(true)} />
      <Hero />
      <main id="main">
        <About />
        <Experience />
        <Projects onOpen={openProject} />
        <Skills />
        <Achievements onOpen={openProject} />
        <Education />
        <Contact />
      </main>
      <Footer />
      <ProjectModal id={projectId} onClose={closeProject} onNavigate={openProject} />
      <CommandPalette
        open={paletteOpen}
        onClose={() => setPaletteOpen(false)}
        onOpenProject={openProject}
        onToggleTheme={toggleTheme}
      />
    </>
  )
}
