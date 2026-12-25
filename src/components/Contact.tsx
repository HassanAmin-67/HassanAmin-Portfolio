import { useState } from 'react'
import { me } from '../data/me'

export default function Contact() {
  const [copied, setCopied] = useState(false)
  const copy = async () => {
    try {
      await navigator.clipboard.writeText(me.email)
      setCopied(true)
      setTimeout(() => setCopied(false), 2000)
    } catch {
      window.location.href = `mailto:${me.email}`
    }
  }
  return (
    <section id="contact" className="wrap pb-10">
      <div className="contact">
        <h2 className="big">Let's build something.</h2>
        <p className="mt-4 text-xl">Hiring, or have an idea? Email is the fastest way to reach me.</p>
        <a href={`mailto:${me.email}`} className="mail">
          {me.email}
        </a>
        <div className="mt-8 flex flex-wrap gap-3">
          <button type="button" className="pill" onClick={copy} aria-live="polite">
            {copied ? 'Copied' : 'Copy email'}
          </button>
          <a className="pill" href={me.resume} target="_blank" rel="noopener noreferrer">
            Resume
          </a>
          <a className="pill" href={me.linkedin} target="_blank" rel="noopener noreferrer">
            LinkedIn
          </a>
          <a className="pill" href={me.github} target="_blank" rel="noopener noreferrer">
            GitHub
          </a>
        </div>
      </div>
      <footer className="soft flex flex-wrap justify-between gap-3 pt-8">
        <span>Hassan Amin, Lahore, {new Date().getFullYear()}</span>
        <a href="#top" className="underline underline-offset-4">
          Back to top
        </a>
      </footer>
    </section>
  )
}
