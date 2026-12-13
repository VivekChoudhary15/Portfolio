import { useState } from 'react'
import { profile } from '../data'
import Icon from './Icon'
import SectionHeader from './SectionHeader'

export default function Contact() {
  const [copied, setCopied] = useState(false)
  const copy = async () => {
    try {
      await navigator.clipboard.writeText(profile.email)
      setCopied(true)
      setTimeout(() => setCopied(false), 1800)
    } catch {
      window.location.href = `mailto:${profile.email}`
    }
  }

  return (
    <section id="contact" className="section contact">
      <div className="container">
        <SectionHeader index={7} eyebrow="Contact" title="Let’s build something.">
          I’m looking for SDE, ML and GenAI roles. If you’re hiring or want to talk about a project, my inbox is open.
        </SectionHeader>
        <div className="contact-card card" data-reveal>
          <div className="contact-email">
            <a className="email-link gradient-text" href={`mailto:${profile.email}`}>
              {profile.email}
            </a>
            <button className="btn btn-ghost" onClick={copy} aria-live="polite">
              <Icon name={copied ? 'check' : 'copy'} size={16} /> {copied ? 'Copied!' : 'Copy email'}
            </button>
          </div>
          <div className="contact-ctas">
            <a className="btn btn-primary" href={`mailto:${profile.email}`}>
              <Icon name="mail" size={16} /> Say hello
            </a>
            {profile.resume && (
              <a className="btn btn-ghost" href={profile.resume} target="_blank" rel="noreferrer">
                <Icon name="download" size={16} /> Download resume
              </a>
            )}
          </div>
          <ul className="contact-socials">
            {profile.socials.map((s) => (
              <li key={s.label}>
                <a href={s.url} target="_blank" rel="noreferrer">
                  <Icon name={s.icon} size={18} />
                  <span>
                    <strong>{s.label}</strong>
                    <span className="muted small">{s.handle}</span>
                  </span>
                  <Icon name="external" size={14} className="ext" />
                </a>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  )
}
