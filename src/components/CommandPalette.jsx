import { useEffect, useMemo, useRef, useState } from 'react'
import { profile, projects } from '../data'
import Icon from './Icon'
import { sections } from './Nav'

export default function CommandPalette({ open, onClose, onOpenProject, onToggleTheme }) {
  const [q, setQ] = useState('')
  const [sel, setSel] = useState(0)
  const ref = useRef(null)
  const inputRef = useRef(null)

  const actions = useMemo(() => {
    const go = (id) => () => document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' })
    const link = (url) => () => window.open(url, '_blank', 'noopener')
    return [
      ...sections.map((s) => ({ group: 'Go to', label: s.label, icon: 'arrow', run: go(s.id) })),
      ...projects.map((p) => ({ group: 'Projects', label: p.title, hint: p.tagline, icon: 'spark', run: () => onOpenProject(p.id) })),
      ...profile.socials.map((s) => ({ group: 'Links', label: `Open ${s.label}`, icon: s.icon, run: link(s.url) })),
      {
        group: 'Actions',
        label: 'Copy email address',
        hint: profile.email,
        icon: 'copy',
        run: () => navigator.clipboard?.writeText(profile.email),
      },
      { group: 'Actions', label: 'Send an email', icon: 'mail', run: () => (window.location.href = `mailto:${profile.email}`) },
      ...(profile.resume ? [{ group: 'Actions', label: 'Download resume', icon: 'download', run: link(profile.resume) }] : []),
      { group: 'Actions', label: 'Toggle light / dark theme', icon: 'sun', run: onToggleTheme },
    ]
  }, [onOpenProject, onToggleTheme])

  const results = useMemo(() => {
    const t = q.trim().toLowerCase()
    if (!t) return actions
    return actions.filter((a) => `${a.group} ${a.label} ${a.hint || ''}`.toLowerCase().includes(t))
  }, [q, actions])

  useEffect(() => {
    const d = ref.current
    if (open && !d.open) {
      setQ('')
      setSel(0)
      d.showModal()
      setTimeout(() => inputRef.current?.focus(), 0)
    }
    if (!open && d.open) d.close()
  }, [open])

  useEffect(() => setSel(0), [q])

  useEffect(() => {
    ref.current?.querySelector('.pal-item.selected')?.scrollIntoView({ block: 'nearest' })
  }, [sel])

  const run = (a) => {
    onClose()
    setTimeout(a.run, 10)
  }

  const onKeyDown = (e) => {
    if (e.key === 'ArrowDown') {
      e.preventDefault()
      setSel((s) => Math.min(results.length - 1, s + 1))
    } else if (e.key === 'ArrowUp') {
      e.preventDefault()
      setSel((s) => Math.max(0, s - 1))
    } else if (e.key === 'Enter' && results[sel]) {
      e.preventDefault()
      run(results[sel])
    }
  }

  let lastGroup = ''
  return (
    <dialog
      ref={ref}
      className="palette"
      aria-label="Command palette"
      onClose={onClose}
      onClick={(e) => {
        if (e.target === ref.current) onClose()
      }}
    >
      <div className="pal-inner" onKeyDown={onKeyDown}>
        <div className="pal-search">
          <Icon name="search" size={17} />
          <input
            ref={inputRef}
            value={q}
            onChange={(e) => setQ(e.target.value)}
            placeholder="Jump to a section, project or link…"
            aria-label="Search commands"
            role="combobox"
            aria-expanded="true"
            aria-controls="pal-list"
            aria-activedescendant={results[sel] ? `pal-${sel}` : undefined}
          />
          <kbd>Esc</kbd>
        </div>
        <ul className="pal-list" id="pal-list" role="listbox">
          {results.length === 0 && <li className="pal-empty">No results for “{q}”</li>}
          {results.map((a, i) => {
            const header = a.group !== lastGroup ? a.group : null
            lastGroup = a.group
            return (
              <li key={`${a.group}-${a.label}`} role="presentation">
                {header && <p className="pal-group">{header}</p>}
                <div
                  id={`pal-${i}`}
                  role="option"
                  aria-selected={i === sel}
                  className={`pal-item ${i === sel ? 'selected' : ''}`}
                  onMouseMove={() => setSel(i)}
                  onClick={() => run(a)}
                >
                  <Icon name={a.icon} size={16} />
                  <span className="pal-label">{a.label}</span>
                  {a.hint && <span className="pal-hint">{a.hint}</span>}
                </div>
              </li>
            )
          })}
        </ul>
        <div className="pal-foot">
          <span>
            <kbd>↑</kbd>
            <kbd>↓</kbd> navigate
          </span>
          <span>
            <kbd>↵</kbd> open
          </span>
        </div>
      </div>
    </dialog>
  )
}
