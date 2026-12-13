import { profile } from '../data'
import Icon from './Icon'

export default function Footer() {
  return (
    <footer className="footer">
      <div className="container footer-inner">
        <p>
          © {new Date().getFullYear()} {profile.name}
        </p>
        <ul className="footer-links">
          {profile.socials.slice(0, 2).map((s) => (
            <li key={s.label}>
              <a href={s.url} target="_blank" rel="noreferrer" aria-label={s.label}>
                <Icon name={s.icon} size={18} />
              </a>
            </li>
          ))}
          <li>
            <a href={`mailto:${profile.email}`} aria-label="Email">
              <Icon name="mail" size={18} />
            </a>
          </li>
        </ul>
        <a href="#top" className="muted small back-top">
          Back to top ↑
        </a>
      </div>
    </footer>
  )
}
