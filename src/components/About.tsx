import { jobs, learning, me, skills } from '../data/me'

export default function About() {
  return (
    <section id="about" className="wrap section">
      <h2 className="big">About me</h2>
      <p className="lead">{me.about}</p>

      <div className="mt-14 grid gap-12 lg:grid-cols-[1.35fr_1fr]">
        <div>
          <h3 className="sub">Where I've worked</h3>
          {jobs.map((j, i) => (
            <details key={j.when} className="job-row" open={i === 1}>
              <summary>
                <span>
                  <b>{j.role}</b>
                  <span className="soft block">
                    {j.company}, {j.where}
                  </span>
                </span>
                <span className="soft shrink-0">{j.when}</span>
              </summary>
              <ul className="points pb-6">
                {j.points.map((p) => (
                  <li key={p}>{p}</li>
                ))}
              </ul>
            </details>
          ))}
        </div>
        <div>
          <h3 className="sub">What I use</h3>
          <dl className="facts">
            {skills.map((s) => (
              <div key={s.name}>
                <dt>{s.name}</dt>
                <dd>{s.items}</dd>
              </div>
            ))}
          </dl>
          <h3 className="sub mt-12">What I've studied</h3>
          <dl className="facts">
            {learning.map((l) => (
              <div key={l.name}>
                <dt>{l.name}</dt>
                <dd>{l.when}</dd>
              </div>
            ))}
          </dl>
        </div>
      </div>
    </section>
  )
}
