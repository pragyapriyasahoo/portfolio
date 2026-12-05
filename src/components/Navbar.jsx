import { useEffect, useRef, useState } from 'react'
import { IDENTITY } from '../data/content'
import { NAV_LINKS } from '../data/site'
import SocialLinks from './SocialLinks'
import './Navbar.css'

export default function Navbar() {
  const [lifted, setLifted] = useState(false)
  const [open, setOpen] = useState(false)
  const [active, setActive] = useState('')
  const toggleRef = useRef(null)

  /* header condenses + gains a glass ground once the hero is behind it */
  useEffect(() => {
    const onScroll = () => setLifted(window.scrollY > 40)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  /* highlight whichever exhibition room you are standing in */
  useEffect(() => {
    const sections = NAV_LINKS.map((link) =>
      document.querySelector(link.href),
    ).filter(Boolean)

    if (!sections.length) return

    const observer = new IntersectionObserver(
      (entries) => {
        const hit = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0]
        if (hit) setActive(`#${hit.target.id}`)
      },
      { rootMargin: '-45% 0px -50% 0px', threshold: [0, 0.2, 0.6] },
    )

    sections.forEach((section) => observer.observe(section))
    return () => observer.disconnect()
  }, [])

  /* lock the page behind the mobile menu, and close it on Escape */
  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : ''
    if (!open) return

    const onKey = (event) => {
      if (event.key === 'Escape') {
        setOpen(false)
        toggleRef.current?.focus()
      }
    }
    window.addEventListener('keydown', onKey)
    return () => {
      window.removeEventListener('keydown', onKey)
      document.body.style.overflow = ''
    }
  }, [open])

  return (
    <header className={`nav ${lifted ? 'is-lifted' : ''} ${open ? 'is-open' : ''}`}>
      <div className="nav__inner shell">
        <a className="nav__id" href="#top">
          <span className="nav__name">{IDENTITY.nameDisplay}</span>
          <span className="nav__role">{IDENTITY.navRole}</span>
        </a>

        <div className="nav__right">
          <span className="nav__portfolio">{IDENTITY.portfolioLabel}</span>

          <nav className="nav__links" aria-label="Primary">
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className={`nav__link ${active === link.href ? 'is-active' : ''}`}
                aria-current={active === link.href ? 'true' : undefined}
              >
                {link.label}
              </a>
            ))}
          </nav>

          <SocialLinks
            size="sm"
            variant="tip"
            className="nav__social"
            idPrefix="nav"
          />

          <button
            ref={toggleRef}
            type="button"
            className="nav__toggle"
            aria-expanded={open}
            aria-controls="nav-drawer"
            onClick={() => setOpen((value) => !value)}
          >
            <span className="nav__toggle-label">
              {open ? 'Close' : 'Menu'}
            </span>
            <span className="nav__toggle-bars" aria-hidden="true">
              <i />
              <i />
            </span>
          </button>
        </div>
      </div>

      <div
        id="nav-drawer"
        className="nav__drawer"
        hidden={!open}
        onClick={(event) => {
          if (event.target.closest('a')) setOpen(false)
        }}
      >
        <ul className="nav__drawer-list">
          {NAV_LINKS.map((link, index) => (
            <li key={link.href}>
              <a href={link.href} className="nav__drawer-link">
                <span className="nav__drawer-index">
                  {String(index + 1).padStart(2, '0')}
                </span>
                <span>{link.label}</span>
              </a>
            </li>
          ))}
        </ul>
        <SocialLinks
          size="md"
          variant="tip"
          className="nav__drawer-social"
          idPrefix="drawer"
        />
      </div>
    </header>
  )
}
