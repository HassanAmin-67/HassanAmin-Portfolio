import { useEffect, useRef } from 'react'
import { HiX } from 'react-icons/hi'
import { FaGithub } from 'react-icons/fa'
import type { Project } from '../data/projects'

export default function ProjectDialog({ project, onClose }: { project: Project | null; onClose: () => void }) {
  const ref = useRef<HTMLDialogElement>(null)

  useEffect(() => {
    const d = ref.current
    if (project && d && !d.open) {
      d.showModal()
      d.scrollTop = 0
    }
  }, [project])

  return (
    <dialog
      ref={ref}
      className="details"
      aria-labelledby="details-title"
      onClose={onClose}
      onClick={(e) => e.target === ref.current && ref.current.close()}
    >
      {project && (
        <div className="p-6 sm:p-10">
          <div className="flex items-start justify-between gap-4">
            <div>
              <p className="soft">{project.kind}</p>
              <h2 id="details-title" className="text-4xl font-extrabold tracking-tight sm:text-5xl">
                {project.title}
              </h2>
            </div>
            <button type="button" className="round" aria-label="Close" onClick={() => ref.current?.close()}>
              <HiX aria-hidden="true" />
            </button>
          </div>

          <div className={`shots ${project.shape}`} tabIndex={0} role="group" aria-label={`Pictures of ${project.title}`}>
            {project.shots.map((s) => (
              <figure key={s.src}>
                <img src={s.src} alt={s.alt} loading="lazy" />
                {s.note && <figcaption>{s.note}</figcaption>}
              </figure>
            ))}
          </div>

          <div className="grid gap-8 md:grid-cols-2">
            <p className="text-xl leading-relaxed">{project.about}</p>
            <ul className="points">
              {project.points.map((x) => (
                <li key={x}>{x}</li>
              ))}
            </ul>
          </div>
          <div className="mt-8 flex flex-wrap items-center justify-between gap-5">
            <p className="soft">Built with {project.tags.join(', ')}</p>
            {project.code && (
              <a className="btn" href={project.code} target="_blank" rel="noopener noreferrer">
                <FaGithub aria-hidden="true" /> See the code
              </a>
            )}
          </div>
        </div>
      )}
    </dialog>
  )
}
