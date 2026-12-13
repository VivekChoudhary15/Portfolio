import { achievements, competitive, leadership } from '../data'
import Icon from './Icon'
import SectionHeader from './SectionHeader'

function RatingCard({ p, i }) {
  return (
    <a
      className="card cp-card"
      href={p.url}
      target="_blank"
      rel="noreferrer"
      data-reveal
      style={{ '--d': `${i * 80}ms`, '--brand': p.color }}
    >
      <div className="cp-top">
        <span className="cp-platform">{p.platform}</span>
        <Icon name="external" size={14} className="ext" />
      </div>
      <div className="cp-rating">
        <span className="cp-number">{p.rating}</span>
        <span className="cp-title">{p.title}</span>
      </div>
      <p className="cp-handle">@{p.handle}</p>
      <ul className="cp-details">
        {p.details.map((d) => (
          <li key={d}>{d}</li>
        ))}
      </ul>
    </a>
  )
}

export default function Achievements({ onOpen }) {
  return (
    <section id="achievements" className="section">
      <div className="container">
        <SectionHeader index={5} eyebrow="Achievements & Leadership" title="Beyond the code." />
        <div className="ach-grid">
          {achievements.map((a, i) => (
            <div className="card ach-card" key={a.title} data-reveal style={{ '--d': `${i * 80}ms` }}>
              <span className="ach-icon">
                <Icon name={a.icon} size={22} />
              </span>
              <div>
                <h3>{a.title}</h3>
                <p className="muted">{a.text}</p>
                {a.project && (
                  <button className="btn-link" onClick={() => onOpen(a.project)}>
                    See the project <Icon name="arrow" size={14} />
                  </button>
                )}
              </div>
            </div>
          ))}
        </div>

        <h3 className="subhead" data-reveal>
          <Icon name="code" size={18} /> Competitive programming
          <span className="muted small subhead-note">as of {competitive.asOf}</span>
        </h3>
        <div className="cp-grid">
          {competitive.profiles.map((p, i) => (
            <RatingCard key={p.platform} p={p} i={i} />
          ))}
        </div>

        <h3 className="subhead" data-reveal>
          <Icon name="users" size={18} /> Positions of responsibility
        </h3>
        <ul className="lead-list">
          {leadership.map((l, i) => (
            <li className="lead-item" key={l.title} data-reveal style={{ '--d': `${i * 70}ms` }}>
              <div>
                <p className="lead-title">{l.title}</p>
                <p className="muted small">{l.org}</p>
                <p className="lead-text">{l.text}</p>
                {l.terms && (
                  <ul className="terms">
                    {l.terms.map((t) => (
                      <li key={t.course + t.period}>
                        <span className="term-course">
                          {t.course}
                          {t.batch && <span className="term-batch">{t.batch}</span>}
                        </span>
                        <span className="term-period">{t.period}</span>
                      </li>
                    ))}
                  </ul>
                )}
              </div>
              {l.period && <span className="lead-period">{l.period}</span>}
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
