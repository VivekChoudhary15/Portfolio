import { experience } from '../data'
import Icon from './Icon'
import RichText from './RichText'
import SectionHeader from './SectionHeader'

export default function Experience() {
  return (
    <section id="experience" className="section">
      <div className="container">
        <SectionHeader index={2} eyebrow="Experience" title="Where I’ve worked.">
          Industry and research internships, with the numbers that came out of them.
        </SectionHeader>
        <ol className="timeline">
          {experience.map((job) => (
            <li className="timeline-item" key={job.company} data-reveal>
              <span className="timeline-dot" aria-hidden="true" />
              <article className="card job">
                <header className="job-head">
                  <div>
                    <h3>
                      {job.role} <span className="at">@ {job.company}</span>
                    </h3>
                    <p className="muted small job-meta">
                      <span>{job.period}</span>
                      <span aria-hidden="true">·</span>
                      <span>
                        <Icon name="pin" size={13} /> {job.location}
                      </span>
                    </p>
                  </div>
                  <div className="job-metrics">
                    {job.metrics.map((m) => (
                      <div className="metric" key={m.label}>
                        <span className="metric-value">{m.value}</span>
                        <span className="metric-label">{m.label}</span>
                      </div>
                    ))}
                  </div>
                </header>
                <p className="job-summary">{job.summary}</p>
                <ul className="bullets">
                  {job.points.map((p) => (
                    <li key={p.slice(0, 30)}>
                      <RichText text={p} />
                    </li>
                  ))}
                </ul>
                <ul className="chips" aria-label="Technologies">
                  {job.stack.map((s) => (
                    <li className="chip" key={s}>
                      {s}
                    </li>
                  ))}
                </ul>
              </article>
            </li>
          ))}
        </ol>
      </div>
    </section>
  )
}
