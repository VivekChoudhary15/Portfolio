import { education } from '../data'
import Icon from './Icon'
import SectionHeader from './SectionHeader'

export default function Education() {
  return (
    <section id="education" className="section">
      <div className="container">
        <SectionHeader index={6} eyebrow="Education" title="Where I study." />
        <article className="card edu" data-reveal>
          <div className="edu-head">
            <span className="ach-icon">
              <Icon name="cap" size={22} />
            </span>
            <div className="edu-title">
              <h3>{education.school}</h3>
              <p className="muted">{education.degree}</p>
            </div>
            <div className="edu-side">
              <span className="edu-cgpa">
                <span className="metric-value">{education.cgpa}</span>
                <span className="metric-label">CGPA</span>
              </span>
              <span className="muted small">{education.period}</span>
            </div>
          </div>
          <p className="edu-label">Relevant coursework</p>
          <ul className="chips">
            {education.coursework.map((c) => (
              <li className="chip" key={c}>
                {c}
              </li>
            ))}
          </ul>
        </article>
      </div>
    </section>
  )
}
