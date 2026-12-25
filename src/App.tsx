import { useState } from 'react'
import { HiMoon, HiSun } from 'react-icons/hi'
import About from './components/About'
import Contact from './components/Contact'
import ProjectDialog from './components/ProjectDialog'
import { JobFitTile, MovieTile, PrayerTile, SmallerTile, SmartSwitchTile, TallywiseTile } from './components/tiles'
import { me } from './data/me'
import type { Project } from './data/projects'
import { useTheme } from './hooks/useTheme'

export default function App() {
  const { theme, toggleTheme } = useTheme()
  const [project, setProject] = useState<Project | null>(null)

  return (
    <div id="top">
      <a href="#projects" className="skip">
        Skip to projects
      </a>
      <header className="wrap nav">
        <a href="#top" className="text-xl font-extrabold">
          {me.name}
        </a>
        <nav aria-label="Main">
          <a href="#projects">Projects</a>
          <a href="#about">About</a>
          <a href="#contact">Contact</a>
        </nav>
        <div className="flex items-center gap-2">
          <button
            type="button"
            className="round"
            onClick={toggleTheme}
            aria-label={`Switch to ${theme === 'dark' ? 'light' : 'dark'} mode`}
          >
            {theme === 'dark' ? <HiSun aria-hidden="true" /> : <HiMoon aria-hidden="true" />}
          </button>
          <a className="btn" href={me.resume} target="_blank" rel="noopener noreferrer">
            Resume
          </a>
        </div>
      </header>

      <main>
        <section className="wrap hero">
          <h1>I build things you can try.</h1>
          <div>
            <p>Web apps, Android apps and AI agents. Go ahead: switch on a lamp, buy a coffee or tick a prayer.</p>
            <p className="status">Open to work, in Lahore or remote</p>
          </div>
        </section>

        <section id="projects" className="wrap" aria-label="Projects">
          <div className="grid gap-4 sm:gap-5 lg:grid-cols-12">
            <SmartSwitchTile open={setProject} />
            <TallywiseTile open={setProject} />
            <PrayerTile open={setProject} />
            <JobFitTile open={setProject} />
            <MovieTile open={setProject} />
            <SmallerTile />
          </div>
        </section>

        <About />
        <Contact />
      </main>
      <ProjectDialog project={project} onClose={() => setProject(null)} />
    </div>
  )
}
