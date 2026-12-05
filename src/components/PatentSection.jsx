import { useRef } from 'react'
import { motion, useTransform } from 'framer-motion'
import { PATENT } from '../data/content'
import { usePointerRoot } from '../lib/pointer'
import { useSceneProgress } from '../lib/scene'
import './PatentSection.css'

const EASE = [0.22, 1, 0.36, 1]

export default function PatentSection() {
  const sectionRef = useRef(null)
  const stageRef = useRef(null)
  usePointerRoot(stageRef)

  const scrollYProgress = useSceneProgress(sectionRef)

  /* the plaque turns to face the reader as it comes into the room */
  const rotateX = useTransform(scrollYProgress, [0, 0.5, 1], [26, 2, -14])
  const rotateY = useTransform(scrollYProgress, [0, 0.5, 1], [-18, 0, 12])
  const y = useTransform(scrollYProgress, [0, 1], [90, -80])
  const scale = useTransform(scrollYProgress, [0, 0.5, 1], [0.9, 1, 0.96])

  return (
    <section
      ref={sectionRef}
      className="patent scene"
      aria-labelledby="patent-heading"
    >
      <span className="patent__glow" aria-hidden="true" />

      <div className="shell patent__inner">
        <header className="heading patent__head">
          <h2 id="patent-heading" className="heading__title">
            {PATENT.heading}
          </h2>
        </header>

        <div className="patent__stage" ref={stageRef}>
          <motion.figure
            className="plaque metal"
            style={{ rotateX, rotateY, y, scale }}
          >
            <motion.div
              className="plaque__face"
              initial={{ opacity: 0, y: 26 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-18% 0px' }}
              transition={{ duration: 1, ease: EASE, delay: 0.1 }}
            >
              <span className="plaque__rivet plaque__rivet--tl" aria-hidden="true" />
              <span className="plaque__rivet plaque__rivet--tr" aria-hidden="true" />
              <span className="plaque__rivet plaque__rivet--bl" aria-hidden="true" />
              <span className="plaque__rivet plaque__rivet--br" aria-hidden="true" />

              <p className="plaque__eyebrow label">
                {PATENT.fieldLabel}
              </p>

              <h3 className="plaque__name">{PATENT.name}</h3>

              <p className="plaque__title">
                {PATENT.titleLines.map((line) => (
                  <span key={line}>{line}</span>
                ))}
              </p>

              <hr className="plaque__rule" />

              <p className="plaque__number">{PATENT.application}</p>
            </motion.div>
          </motion.figure>
        </div>
      </div>
    </section>
  )
}
