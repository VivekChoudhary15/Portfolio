import { useMemo, useState } from 'react'
import { categories, projects } from '../data'
import Icon from './Icon'
import SectionHeader from './SectionHeader'

function onCardMove(e) {
  const r = e.currentTarget.getBoundingClientRect()
  e.currentTarget.style.setProperty('--mx', `${e.clientX - r.left}px`)
  e.currentTarget.style.setProperty('--my', `${e.clientY - r.top}px`)
}

function ProjectCard({ p, onOpen, i }) {
  return (
    <li className={`project-card card ${p.featured ? 'is-featured' : ''}`} onPointerMove={onCardMove} style={{ '--d': `${(i % 3) * 70}ms` }}>
      <div className="project-top">
        <span className="project-year">{p.year}</span>
        {p.featured && <span className="tag-featured">Featured</span>}
        <div className="project-links">
          {p.links.github && (
            <a href={p.links.github} target="_blank" rel="noreferrer" aria-label={`${p.title} on GitHub`} title="Source code">
              <Icon name="github" size={17} />
            </a>
          )}
          {p.links.demo && (
            <a href={p.links.demo} target="_blank" rel="noreferrer" aria-label={`${p.title} live demo`} title="Live demo">
              <Icon name="external" size={17} />
            </a>
          )}
        </div>
      </div>
      <h3>
        <button className="project-title-btn" onClick={() => onOpen(p.id)}>
          {p.title}
        </button>
      </h3>
      <p className="project-tagline">{p.tagline}</p>
      <div className="project-metrics">
        {p.metrics.map((m) => (
          <div className="metric" key={m.label}>
            <span className="metric-value">{m.value}</span>
            <span className="metric-label">{m.label}</span>
          </div>
        ))}
      </div>
      <ul className="chips" aria-label="Technologies">
        {p.stack.slice(0, 5).map((s) => (
          <li className="chip" key={s}>
            {s}
          </li>
        ))}
        {p.stack.length > 5 && <li className="chip chip-more">+{p.stack.length - 5}</li>}
      </ul>
      <span className="read-more" aria-hidden="true">
        Read case study <Icon name="arrow" size={14} />
      </span>
    </li>
  )
}

export default function Projects({ onOpen }) {
  const [filter, setFilter] = useState('all')
  const list = useMemo(() => {
    const l = filter === 'all' ? projects : projects.filter((p) => p.categories.includes(filter))
    return [...l].sort((a, b) => Number(b.featured) - Number(a.featured))
  }, [filter])

  const counts = useMemo(() => {
    const c = { all: projects.length }
    projects.forEach((p) => p.categories.forEach((cat) => (c[cat] = (c[cat] || 0) + 1)))
    return c
  }, [])

  return (
    <section id="projects" className="section">
      <div className="container">
        <SectionHeader index={3} eyebrow="Projects" title="Things I’ve built.">
          From diffusion models to job portals. Open any card for the problem, my approach and the results.
        </SectionHeader>
        <div className="filters" role="group" aria-label="Filter projects by category" data-reveal>
          {categories
            .filter((c) => counts[c.id])
            .map((c) => (
              <button
                key={c.id}
                className={`filter ${filter === c.id ? 'active' : ''}`}
                aria-pressed={filter === c.id}
                onClick={() => setFilter(c.id)}
              >
                {c.label} <span className="filter-count">{counts[c.id]}</span>
              </button>
            ))}
        </div>
        <ul className="project-grid" key={filter}>
          {list.map((p, i) => (
            <ProjectCard key={p.id} p={p} onOpen={onOpen} i={i} />
          ))}
        </ul>
        <p className="more-on-gh" data-reveal>
          More experiments on{' '}
          <a href="https://github.com/VivekChoudhary15?tab=repositories" target="_blank" rel="noreferrer">
            GitHub <Icon name="external" size={13} />
          </a>
        </p>
      </div>
    </section>
  )
}
