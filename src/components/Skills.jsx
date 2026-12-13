import { useMemo, useState } from 'react'
import { experience, projects, skills } from '../data'
import SectionHeader from './SectionHeader'

// Hovering a skill shows which projects / jobs used it.
export default function Skills() {
  const [hover, setHover] = useState(null)

  // Map each skill to the projects/jobs whose stack mentions it
  // (exact match, or a longer name such as "MongoDB Atlas" for "MongoDB").
  const usage = useMemo(() => {
    const sources = [
      ...projects.map((p) => ({ name: p.title, stack: p.stack })),
      ...experience.map((j) => ({ name: j.company, stack: j.stack })),
    ]
    const map = {}
    skills.forEach((g) =>
      g.items.forEach((skill) => {
        const k = skill.toLowerCase()
        map[skill] = sources
          .filter((src) => src.stack.some((t) => t.toLowerCase() === k || t.toLowerCase().startsWith(k + ' ')))
          .map((src) => src.name)
      }),
    )
    return map
  }, [])

  const usedIn = (s) => usage[s] || []

  return (
    <section id="skills" className="section">
      <div className="container">
        <SectionHeader index={4} eyebrow="Skills" title="My toolbox.">
          Hover or focus a skill to see where I’ve used it.
        </SectionHeader>
        <div className="skills-grid">
          {skills.map((g, gi) => (
            <div className="card skill-group" key={g.group} data-reveal style={{ '--d': `${(gi % 3) * 70}ms` }}>
              <h3>{g.group}</h3>
              <ul className="chips">
                {g.items.map((s) => {
                  const where = usedIn(s)
                  return (
                    <li key={s}>
                      <button
                        className={`chip chip-skill ${where.length ? 'has-usage' : ''} ${hover === s ? 'hot' : ''}`}
                        onMouseEnter={() => setHover(s)}
                        onMouseLeave={() => setHover(null)}
                        onFocus={() => setHover(s)}
                        onBlur={() => setHover(null)}
                        aria-describedby={hover === s && where.length ? 'skill-usage' : undefined}
                      >
                        {s}
                        {where.length > 0 && <span className="chip-count">{where.length}</span>}
                      </button>
                    </li>
                  )
                })}
              </ul>
              <p className="skill-usage" id={g.items.includes(hover) ? 'skill-usage' : undefined} aria-live="polite">
                {g.items.includes(hover)
                  ? usedIn(hover).length
                    ? `Used in: ${usedIn(hover).join(', ')}`
                    : 'Used in coursework and smaller projects'
                  : ' '}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
