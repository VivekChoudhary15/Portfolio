import { useState } from 'react'
import { about, profile } from '../data'
import Icon from './Icon'
import SectionHeader from './SectionHeader'

export default function About() {
  // Falls back to the initials monogram until public/photo.jpg exists.
  const [photoMissing, setPhotoMissing] = useState(false)
  return (
    <section id="about" className="section">
      <div className="container">
        <SectionHeader index={1} eyebrow="About" title="Research-minded, product-driven." />
        <div className="about-grid">
          <div className="about-text" data-reveal>
            <div className="avatar-row">
              {profile.photo && !photoMissing ? (
                <img
                  className="avatar"
                  src={profile.photo}
                  alt={profile.name}
                  width="88"
                  height="88"
                  onError={() => setPhotoMissing(true)}
                />
              ) : (
                <div className="avatar avatar-mono" aria-hidden="true">
                  {profile.initials}
                </div>
              )}
              <div>
                <p className="avatar-name">{profile.name}</p>
                <p className="muted small">
                  <Icon name="pin" size={14} /> {profile.location}
                </p>
              </div>
            </div>
            {about.paragraphs.map((p) => (
              <p key={p.slice(0, 24)}>{p}</p>
            ))}
          </div>
          <div className="focus-grid">
            {about.focus.map((f, i) => (
              <div className="card focus-card" key={f.title} data-reveal style={{ '--d': `${i * 80}ms` }}>
                <span className="focus-num">{String(i + 1).padStart(2, '0')}</span>
                <h3>{f.title}</h3>
                <p>{f.text}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
