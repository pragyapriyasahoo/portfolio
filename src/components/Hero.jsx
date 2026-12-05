import { useRef } from 'react'
import { motion, useReducedMotion, useTransform } from 'framer-motion'
import { HERO, IDENTITY } from '../data/content'
import { usePointerRoot } from '../lib/pointer'
import { useSceneProgress } from '../lib/scene'
import './Hero.css'

const EASE = [0.22, 1, 0.36, 1]

/* staggered entrance — collapses to a static pose under reduced motion */
const rise = (delay, y = 24) => ({
  initial: { opacity: 0, y },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 1.05, ease: EASE, delay },
})

const still = { initial: false }

export default function Hero() {
  const sectionRef = useRef(null)
  const stageRef = useRef(null)
  const reduced = useReducedMotion() ?? false
  usePointerRoot(stageRef)

  /* the cover recedes as the reader moves past it */
  const scrollYProgress = useSceneProgress(sectionRef, [
    'start start',
    'end start',
  ])

  const lockupY = useTransform(scrollYProgress, [0, 1], [0, -30])
  const lockupFade = useTransform(scrollYProgress, [0, 0.78, 1], [1, 1, 0])
  const portraitY = useTransform(scrollYProgress, [0, 1], [0, -62])
  const glowY = useTransform(scrollYProgress, [0, 1], [0, 70])

  const inTop = reduced ? still : rise(0.12, -12)
  const inName = reduced ? still : rise(0.3, 44)
  const inLead = reduced ? still : rise(0.62)
  const inAside = reduced ? still : rise(0.74)
  const inPortrait = reduced
    ? still
    : {
        initial: { opacity: 0, scale: 1.06 },
        animate: { opacity: 1, scale: 1 },
        transition: { duration: 1.5, ease: EASE, delay: 0.18 },
      }

  return (
    <section
      id="top"
      ref={sectionRef}
      className="hero scene"
      aria-labelledby="hero-name"
    >
      <div className="hero__frame" ref={stageRef}>
        {/* deep burgundy glow, furthest layer */}
        <motion.div
          className="hero__glow"
          style={{ y: glowY }}
          aria-hidden="true"
        />

        {/* ---- top editorial rail ---- */}
        <motion.div
          className="hero__top shell"
          {...(reduced ? still : inTop)}
        >
          <div className="hero__role">
            <span className="label label--bronze">{HERO.role}</span>
            <span className="label hero__disciplines">{HERO.disciplines}</span>
          </div>
          <span className="label hero__folio">{HERO.folio}</span>
        </motion.div>

        {/* ---- the masthead: type and portrait in one composition ---- */}
        <div className="hero__mid">
          <motion.div
            className="hero__lockup"
            style={{ y: lockupY, opacity: lockupFade }}
          >
            <h1 id="hero-name" className="hero__name">
              <motion.span
                className="hero__name-word"
                {...(reduced ? still : inName)}
              >
                {HERO.titleLines.join(' ')}
              </motion.span>
            </h1>

            <div className="hero__portrait">
              <motion.div
                className="hero__portrait-par drift"
                style={{ y: portraitY }}
              >
                <motion.img
                  src={IDENTITY.heroPortrait}
                  alt={HERO.portraitAlt}
                  width="408"
                  height="612"
                  fetchPriority="high"
                  decoding="async"
                  {...(reduced ? still : inPortrait)}
                />
              </motion.div>
            </div>
          </motion.div>
        </div>

        {/* ---- bottom editorial rail ---- */}
        <motion.div
          className="hero__bottom shell"
          {...(reduced ? still : inLead)}
        >
          <div className="hero__lead">
            <p className="hero__id">
              <span className="hero__id-name">{HERO.nameLabel}</span>
              <span className="hero__id-degree">{HERO.degree}</span>
            </p>

            <p className="hero__intro">{HERO.intro}</p>

            <div className="hero__actions">
              <a className="btn btn--solid" href="#work">
                <span>{HERO.primaryCta}</span>
                <span className="btn__arrow" aria-hidden="true">
                  &rarr;
                </span>
              </a>
              <a className="btn btn--ghost" href="#contact">
                <span>{HERO.secondaryCta}</span>
                <span className="btn__arrow" aria-hidden="true">
                  &rarr;
                </span>
              </a>
            </div>
          </div>

          <motion.aside
            className="hero__aside"
            {...(reduced ? still : inAside)}
          >
            <p className="label hero__meta">{HERO.location}</p>
            <p className="label hero__meta">{HERO.period}</p>

            <ul className="hero__focus">
              {HERO.focusLines.map((line) => (
                <li key={line} className="label">
                  {line}
                </li>
              ))}
            </ul>

            <a
              className="hero__cue"
              href="#work"
              aria-label="Scroll to selected projects"
            >
              <span className="label">{HERO.scrollCue}</span>
              <span className="hero__cue-line" aria-hidden="true" />
            </a>
          </motion.aside>
        </motion.div>
      </div>
    </section>
  )
}
