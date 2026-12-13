import { useEffect, useRef } from 'react'
import { categories, projects } from '../data'
import Icon from './Icon'

export default function ProjectModal({ id, onClose, onNavigate }) {
  const ref = useRef(null)
  const idx = projects.findIndex((p) => p.id === id)
  const p = projects[idx]

  useEffect(() => {
    const d = ref.current
    if (!d) return
    if (p && !d.open) d.showModal()
    if (!p && d.open) d.close()
    if (p) d.querySelector('.modal-scroll')?.scrollTo(0, 0)
  }, [p])

  useEffect(() => {
    if (!p) return
    const onKey = (e) => {
      if (e.key === 'ArrowRight') onNavigate(projects[(idx + 1) % projects.length].id)
      if (e.key === 'ArrowLeft') onNavigate(projects[(idx - 1 + projects.length) % projects.length].id)
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [p, idx, onNavigate])

  const catLabel = (c) => categories.find((x) => x.id === c)?.label

  return (
    <dialog
      ref={ref}
      className="modal"
      aria-labelledby="modal-title"
      onClose={onClose}
      onClick={(e) => {
        if (e.target === ref.current) onClose()
      }}
    >
      {p && (
        <div className="modal-scroll">
          <header className="modal-head">
            <div>
              <p className="eyebrow">
                {p.year} · {p.categories.map(catLabel).join(' · ')}
              </p>
              <h2 id="modal-title">{p.title}</h2>
              <p className="modal-tagline">{p.tagline}</p>
            </div>
            <button className="icon-btn" onClick={onClose} aria-label="Close" autoFocus>
              <Icon name="close" />
            </button>
          </header>

          <div className="modal-metrics">
            {p.metrics.map((m) => (
              <div className="metric big" key={m.label}>
                <span className="metric-value">{m.value}</span>
                <span className="metric-label">{m.label}</span>
              </div>
            ))}
          </div>

          <div className="modal-body">
            <section>
              <h3>The problem</h3>
              <p>{p.problem}</p>
            </section>
            <section>
              <h3>What I built</h3>
              <ul className="bullets">
                {p.approach.map((a) => (
                  <li key={a.slice(0, 30)}>{a}</li>
                ))}
              </ul>
            </section>
            <section>
              <h3>Results</h3>
              <ul className="bullets results">
                {p.results.map((r) => (
                  <li key={r.slice(0, 30)}>{r}</li>
                ))}
              </ul>
            </section>
            <section>
              <h3>Stack</h3>
              <ul className="chips">
                {p.stack.map((s) => (
                  <li className="chip" key={s}>
                    {s}
                  </li>
                ))}
              </ul>
            </section>
          </div>

          <footer className="modal-foot">
            <div className="modal-ctas">
              {p.links.github && (
                <a className="btn btn-ghost" href={p.links.github} target="_blank" rel="noreferrer">
                  <Icon name="github" size={16} /> Source
                </a>
              )}
              {p.links.demo && (
                <a className="btn btn-primary" href={p.links.demo} target="_blank" rel="noreferrer">
                  Live demo <Icon name="external" size={15} />
                </a>
              )}
            </div>
            <div className="modal-nav">
              <button className="btn btn-text" onClick={() => onNavigate(projects[(idx - 1 + projects.length) % projects.length].id)}>
                ← Prev
              </button>
              <span className="muted small">
                {idx + 1} / {projects.length}
              </span>
              <button className="btn btn-text" onClick={() => onNavigate(projects[(idx + 1) % projects.length].id)}>
                Next →
              </button>
            </div>
          </footer>
        </div>
      )}
    </dialog>
  )
}
