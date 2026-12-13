import { useEffect, useRef, useState } from 'react'
import { profile, stats } from '../data'
import Icon from './Icon'
import NetworkCanvas from './NetworkCanvas'
import Terminal from './Terminal'

function RotatingRole() {
  const [i, setI] = useState(0)
  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    const t = setInterval(() => setI((n) => (n + 1) % profile.roles.length), 2600)
    return () => clearInterval(t)
  }, [])
  return (
    <span className="role-rotator" aria-live="off">
      <span key={i} className="role-word">
        {profile.roles[i]}
      </span>
    </span>
  )
}

function CountUp({ value, decimals = 0, suffix = '' }) {
  const ref = useRef(null)
  const [shown, setShown] = useState(0)
  useEffect(() => {
    const el = ref.current
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    if (reduce) {
      setShown(value)
      return
    }
    let raf = 0
    const io = new IntersectionObserver(([e]) => {
      if (!e.isIntersecting) return
      io.disconnect()
      const start = performance.now()
      const dur = 1400
      const tick = (now) => {
        const p = Math.min(1, (now - start) / dur)
        const eased = 1 - Math.pow(1 - p, 3)
        setShown(value * eased)
        if (p < 1) raf = requestAnimationFrame(tick)
      }
      raf = requestAnimationFrame(tick)
    })
    io.observe(el)
    return () => {
      io.disconnect()
      cancelAnimationFrame(raf)
    }
  }, [value])
  return (
    <span ref={ref}>
      {shown.toFixed(decimals)}
      {suffix}
    </span>
  )
}

export default function Hero() {
  return (
    <header className="hero" id="top">
      <NetworkCanvas />
      <div className="container hero-grid">
        <div className="hero-copy">
          <p className="badge">
            <span className="pulse" /> {profile.openTo}
          </p>
          <h1>
            <span className="hi">Hi, I’m</span>
            <span className="name gradient-text">{profile.name}</span>
          </h1>
          <p className="hero-role">
            <RotatingRole />
          </p>
          <p className="hero-headline">{profile.headline}</p>
          <p className="hero-intro">{profile.intro}</p>
          <div className="hero-ctas">
            <a className="btn btn-primary" href="#projects">
              See my work <Icon name="arrow" size={16} />
            </a>
            {profile.resume && (
              <a className="btn btn-ghost" href={profile.resume} target="_blank" rel="noreferrer">
                <Icon name="download" size={16} /> Resume
              </a>
            )}
            <a className="btn btn-ghost" href="#contact">
              <Icon name="mail" size={16} /> Get in touch
            </a>
          </div>
          <ul className="hero-socials" aria-label="Profiles">
            {profile.socials.map((s) => (
              <li key={s.label}>
                <a href={s.url} target="_blank" rel="noreferrer" aria-label={s.label} title={s.label}>
                  <Icon name={s.icon} size={18} />
                  <span>{s.label}</span>
                </a>
              </li>
            ))}
          </ul>
        </div>
        <div className="hero-side">
          <Terminal />
        </div>
      </div>

      <div className="container">
        <dl className="stats">
          {stats.map((s) => (
            <div className="stat" key={s.label}>
              <dt className="stat-value">
                <CountUp value={s.value} decimals={s.decimals} suffix={s.suffix} />
              </dt>
              <dd className="stat-label">{s.label}</dd>
            </div>
          ))}
        </dl>
      </div>
      <a className="scroll-hint" href="#about" aria-label="Scroll to About">
        <span />
      </a>
    </header>
  )
}
