import { useEffect, useRef, useState } from 'react'
import { motion, useInView } from 'framer-motion'
import { ACHIEVEMENTS } from '../data/content'
import './Achievements.css'

const EASE = [0.22, 1, 0.36, 1]

function Achievement({ item, index, active }) {
  const ref = useRef(null)
  const seen = useInView(ref, { once: true, margin: '-18% 0px' })

  return (
    <motion.li
      ref={ref}
      data-index={index}
      className={`ach ${active ? 'is-active' : ''}`}
    >
      <motion.span
        className="ach__medal metal"
        aria-hidden="true"
        animate={{
          opacity: active ? 0.9 : 0.18,
          scale: active ? 1 : 0.78,
          rotate: active ? 0 : -18,
        }}
        transition={{ duration: 1, ease: EASE }}
      />

      <motion.span
        className="ach__number"
        aria-hidden="true"
        initial={{ y: '55%', opacity: 0 }}
        animate={seen ? { y: '0%', opacity: 1 } : {}}
        transition={{ duration: 1.05, ease: EASE, delay: 0.05 }}
      >
        {item.index}
      </motion.span>

      <motion.div
        className="ach__text"
        initial={{ x: -22, opacity: 0 }}
        animate={seen ? { x: 0, opacity: 1 } : {}}
        transition={{ duration: 0.95, ease: EASE, delay: 0.16 }}
      >
        <h3 className="ach__title">{item.title}</h3>
        <p className="ach__subtitle">{item.subtitle}</p>
      </motion.div>

      <motion.span
        className="ach__rule"
        aria-hidden="true"
        initial={{ scaleX: 0 }}
        animate={seen ? { scaleX: 1 } : {}}
        transition={{ duration: 1.15, ease: EASE, delay: 0.26 }}
      />
    </motion.li>
  )
}

export default function Achievements() {
  const listRef = useRef(null)
  const [active, setActive] = useState(0)

  /* whichever achievement is nearest the reading line gets the emphasis */
  useEffect(() => {
    const items = listRef.current?.querySelectorAll('.ach')
    if (!items?.length) return

    const observer = new IntersectionObserver(
      (entries) => {
        const hit = entries
          .filter((entry) => entry.isIntersecting)
          .sort(
            (a, b) =>
              Math.abs(a.boundingClientRect.top) -
              Math.abs(b.boundingClientRect.top),
          )[0]
        if (hit) setActive(Number(hit.target.dataset.index))
      },
      { threshold: [0, 0.25, 0.6] },
    )

    items.forEach((item) => observer.observe(item))
    return () => observer.disconnect()
  }, [])

  return (
    <section
      id="achievements"
      className="ach-section scene"
      aria-labelledby="ach-heading"
    >
      <div className="ach-section__glow" aria-hidden="true" />

      <div className="shell">
        <motion.header
          className="heading ach-section__head"
          initial={{ opacity: 0, y: 26 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-12% 0px' }}
          transition={{ duration: 0.9, ease: EASE }}
        >
          <h2 id="ach-heading" className="heading__title">
            Achievements
          </h2>
        </motion.header>

        <ol className="ach-list" ref={listRef}>
          {ACHIEVEMENTS.map((item, index) => (
            <Achievement
              key={item.index}
              item={item}
              index={index}
              active={active === index}
            />
          ))}
        </ol>
      </div>
    </section>
  )
}
