/* ============================================================
   SITE CONFIG
   ------------------------------------------------------------
   >>> FILL THESE IN. They are the only three real destinations
   >>> on the site. Everything else is an on-page anchor.
   ============================================================ */

export const SOCIAL = {
  github: {
    label: 'GitHub',
    // TODO: replace with the real profile URL
    href: 'https://github.com/pragyapriyasahoo',
  },
  linkedin: {
    label: 'LinkedIn',
    // TODO: replace with the real profile URL
    href: 'https://www.linkedin.com/in/pragya-priya-sahoo',
  },
  email: {
    label: 'Email',
    // TODO: replace with the real address
    address: 'pragya.priya.sahoo@example.com',
  },
}

export const mailto = `mailto:${SOCIAL.email.address}`

export const NAV_LINKS = [
  { label: 'Work', href: '#work' },
  { label: 'About', href: '#about' },
  { label: 'Achievements', href: '#achievements' },
  { label: 'Contact', href: '#contact' },
]
