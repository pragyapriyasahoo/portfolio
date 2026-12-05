import { IDENTITY } from '../data/content'
import { NAV_LINKS } from '../data/site'
import SocialLinks from './SocialLinks'
import './Footer.css'

export default function Footer() {
  return (
    <footer className="foot">
      <span className="foot__rule" aria-hidden="true" />

      <div className="shell foot__inner">
        <div className="foot__id">
          <p className="foot__name">{IDENTITY.nameDisplay}</p>
          <p className="foot__role label">
            {IDENTITY.roleDisplay}
          </p>
        </div>

        <nav className="foot__nav" aria-label="Footer">
          {NAV_LINKS.map((link) => (
            <a key={link.href} href={link.href} className="foot__link">
              {link.label}
            </a>
          ))}
        </nav>

        <SocialLinks size="md" variant="tip" idPrefix="foot" />
      </div>

      <div className="shell foot__base">
        <p className="foot__copy">
          &copy; 2026 {IDENTITY.nameDisplay}
        </p>
        <a className="foot__top label" href="#top">
          Back to top
        </a>
      </div>
    </footer>
  )
}
