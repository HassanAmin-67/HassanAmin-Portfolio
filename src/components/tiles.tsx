import { useState, type ReactNode } from 'react'
import { HiArrowRight, HiCheck } from 'react-icons/hi'
import { FaGithub } from 'react-icons/fa'
import { me } from '../data/me'
import { projects, smaller, type Project } from '../data/projects'

type Open = (p: Project) => void

function Head({ p, open, children }: { p: Project; open: Open; children?: ReactNode }) {
  return (
    <div className="tile-head">
      <h3>{p.title}</h3>
      <p>{p.line}</p>
      {children}
      <button type="button" className="more" onClick={() => open(p)} aria-label={`See details of ${p.title}`}>
        See details <HiArrowRight aria-hidden="true" />
      </button>
    </div>
  )
}

const rooms = ['Bedroom', 'Kitchen', 'Drawing room']

export function SmartSwitchTile({ open }: { open: Open }) {
  const [on, setOn] = useState([true, false, true])
  const lit = on.filter(Boolean).length
  return (
    <article className="tile t-switch lg:col-span-7">
      <div className="lamps" aria-hidden="true">
        {on.map((v, i) => (
          <div key={i} className={`lamp ${v ? 'on' : ''}`}>
            <span className="cord" />
            <span className="shade" />
            <span className="bulb" />
            <span className="glow" />
          </div>
        ))}
      </div>
      <Head p={projects.smartswitch} open={open} />
      <div className="mt-auto pt-6">
        <p className="mb-3 text-base" aria-live="polite">
          {lit === 0 ? 'All lights are off. Good night.' : `${lit} of 3 lights on`}
        </p>
        <div className="flex flex-wrap gap-3">
          {rooms.map((r, i) => (
            <button
              key={r}
              type="button"
              className="room"
              aria-pressed={on[i]}
              onClick={() => setOn(on.map((v, n) => (n === i ? !v : v)))}
            >
              {r}
            </button>
          ))}
        </div>
      </div>
    </article>
  )
}

const BUDGET = 60
const treats = [
  { name: 'Coffee', cost: 4 },
  { name: 'Lunch', cost: 9 },
  { name: 'Dinner', cost: 18 },
]

export function TallywiseTile({ open }: { open: Open }) {
  const [spent, setSpent] = useState([24])
  const total = spent.reduce((a, b) => a + b, 0)
  const left = BUDGET - total
  return (
    <article className="tile t-tally lg:col-span-5">
      <Head p={projects.tallywise} open={open} />
      <div className="mt-6 grid flex-1 grid-cols-[1fr_auto] gap-5">
        <div className="self-end">
          <p className="text-base">Food budget</p>
          <p className="text-[2.6rem] font-extrabold leading-none tracking-tight" aria-live="polite">
            ${Math.abs(left)} {left < 0 ? 'over' : 'left'}
          </p>
          <div className="bar" aria-hidden="true">
            <span className={left < 0 ? 'over' : ''} style={{ width: `${Math.min(100, (total / BUDGET) * 100)}%` }} />
          </div>
          <div className="mt-4 flex flex-col items-start gap-2">
            {treats.map((t) => (
              <button key={t.name} type="button" className="spend" onClick={() => setSpent([...spent, t.cost])}>
                {t.name} <b>${t.cost}</b>
              </button>
            ))}
            <button
              type="button"
              className="undo"
              onClick={() => setSpent(spent.length > 1 ? spent.slice(0, -1) : spent)}
            >
              Undo
            </button>
          </div>
        </div>
        <img src="/projects/tallywise/home.webp" alt="" width={540} height={1200} loading="lazy" className="tally-phone" />
      </div>
    </article>
  )
}

const prayers = ['Fajr', 'Dhuhr', 'Asr', 'Maghrib', 'Isha']

export function PrayerTile({ open }: { open: Open }) {
  const [done, setDone] = useState([true, true, true, false, false])
  const n = done.filter(Boolean).length
  return (
    <article className="tile t-prayer lg:col-span-5">
      <Head p={projects['prayer-tracker']} open={open} />
      <div className="mt-auto pt-7">
        <div className="flex justify-between gap-1">
          {prayers.map((p, i) => (
            <button
              key={p}
              type="button"
              className="prayer"
              aria-pressed={done[i]}
              onClick={() => setDone(done.map((v, k) => (k === i ? !v : v)))}
            >
              <span>{done[i] && <HiCheck aria-hidden="true" />}</span>
              {p}
            </button>
          ))}
        </div>
        <p className="mt-4 text-base" aria-live="polite">
          {n === 5 ? 'All five prayed today.' : `${n} of 5 prayed`}
        </p>
      </div>
    </article>
  )
}

const samples = [
  { job: 'Frontend', score: 82, gap: 'GraphQL' },
  { job: 'Full stack', score: 74, gap: 'Cloud deployment' },
  { job: 'Data science', score: 38, gap: 'Statistics and machine learning' },
]
const RING = 2 * Math.PI * 76

export function JobFitTile({ open }: { open: Open }) {
  const [i, setI] = useState(0)
  const s = samples[i]
  return (
    <article className="tile t-job lg:col-span-7">
      <div className="flex h-full flex-col gap-6 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex h-full flex-col">
          <Head p={projects['job-fit']} open={open} />
          <div className="mt-auto pt-6">
            <p className="mb-3 text-base">Pick a sample job</p>
            <div className="flex flex-wrap gap-2">
              {samples.map((x, n) => (
                <button key={x.job} type="button" className="job" aria-pressed={n === i} onClick={() => setI(n)}>
                  {x.job}
                </button>
              ))}
            </div>
          </div>
        </div>
        <div className="shrink-0 text-center sm:w-52" aria-live="polite">
          <svg viewBox="0 0 190 190" className="mx-auto w-44" role="img" aria-label={`Sample fit score ${s.score} out of 100`}>
            <circle cx="95" cy="95" r="76" fill="none" stroke="#cf9558" strokeWidth="22" />
            <circle
              className="ring"
              cx="95"
              cy="95"
              r="76"
              fill="none"
              stroke="#2b1b08"
              strokeWidth="22"
              strokeDasharray={`${(RING * s.score) / 100} ${RING}`}
              transform="rotate(-90 95 95)"
            />
            <text x="95" y="114" textAnchor="middle" fontSize="56" fontWeight="800" fill="#2b1b08">
              {s.score}
            </text>
          </svg>
          <p className="mt-2 text-base leading-snug">
            Gap to work on: <b>{s.gap}</b>
          </p>
        </div>
      </div>
    </article>
  )
}

export function MovieTile({ open }: { open: Open }) {
  const p = projects['movie-search']
  const [i, setI] = useState(0)
  const names = ['Search', 'Details', 'Favourites']
  return (
    <article className="tile t-movie lg:col-span-7">
      <Head p={p} open={open} />
      <div className="mt-6 flex flex-wrap gap-2">
        {names.map((n, k) => (
          <button key={n} type="button" className="film" aria-pressed={k === i} onClick={() => setI(k)}>
            {n}
          </button>
        ))}
      </div>
      <img src={p.shots[i].src} alt={p.shots[i].alt} width={1280} height={605} loading="lazy" className="mt-4 w-full rounded-2xl" />
    </article>
  )
}

export function SmallerTile() {
  return (
    <article className="tile t-small lg:col-span-5">
      <h3>Smaller builds</h3>
      <ul className="mt-5">
        {smaller.map((s) => (
          <li key={s.title}>
            <div>
              <b>{s.title}</b>
              <p>{s.line}</p>
            </div>
            {s.code && (
              <a href={s.code} target="_blank" rel="noopener noreferrer" aria-label={`${s.title} code on GitHub`}>
                <FaGithub aria-hidden="true" />
              </a>
            )}
          </li>
        ))}
      </ul>
      <p className="mt-auto pt-6">
        <a className="more" href={me.github} target="_blank" rel="noopener noreferrer">
          More on GitHub <HiArrowRight aria-hidden="true" />
        </a>
      </p>
    </article>
  )
}
