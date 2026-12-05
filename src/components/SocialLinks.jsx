import { SOCIAL, mailto } from '../data/site'
import { GitHubIcon, LinkedInIcon, MailIcon } from './Icons'
import './SocialLinks.css'

/**
 * Icon-only social treatment — never renders a raw URL.
 * `size` is the icon box in px; `variant` only changes chrome.
 */
export default function SocialLinks({
  size = 'md',
  variant = 'bare',
  className = '',
  idPrefix = 'social',
}) {
  const items = [
    {
      key: 'github',
      label: SOCIAL.github.label,
      href: SOCIAL.github.href,
      Icon: GitHubIcon,
      external: true,
    },
    {
      key: 'linkedin',
      label: SOCIAL.linkedin.label,
      href: SOCIAL.linkedin.href,
      Icon: LinkedInIcon,
      external: true,
    },
    {
      key: 'email',
      label: SOCIAL.email.label,
      href: mailto,
      Icon: MailIcon,
      external: false,
    },
  ]

  return (
    <ul className={`social social--${size} social--${variant} ${className}`.trim()}>
      {items.map(({ key, label, href, Icon, external }) => (
        <li key={key} className="social__item">
          <a
            className="social__link"
            href={href}
            aria-label={label}
            data-tip={label}
            data-tip-id={`${idPrefix}-${key}`}
            {...(external
              ? { target: '_blank', rel: 'noreferrer noopener' }
              : {})}
          >
            <Icon className="social__icon" width="100%" height="100%" />
          </a>
        </li>
      ))}
    </ul>
  )
}
