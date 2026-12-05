import { useRef } from 'react'
import { motion, useTransform } from 'framer-motion'
import { ABOUT } from '../data/content'
import { usePointerRoot } from '../lib/pointer'
import { useSceneProgress } from '../lib/scene'
import './About.css'

const EASE = [0.22, 1, 0.36, 1]

export default function About() {
  const sectionRef = useRef(null)
  const stageRef = useRef(null)
  usePointerRoot(stageRef)

  const scrollYProgress = useSceneProgress(sectionRef)

  /* the quiet room: almost no motion, only a slow settling in Z */
  const sculptureY = useTransform(scrollYProgress, [0, 1], [140, -140])
  const sculptureRotate = useTransform(scrollYProgress, [0, 1], [12, -12])
  const headingReveal = useTransform(scrollYProgress, [0, 0.55, 1], [60, 0, -40])

  const record = [
    { label: 'Degree', value: ABOUT.education.degree },
    { label: 'Institution', value: ABOUT.education.institution },
    { label: 'Location', value: ABOUT.education.location },
    { label: 'Period', value: ABOUT.education.period },
    { label: 'Outlook', value: ABOUT.education.expected },
    { label: 'Academic', value: ABOUT.education.cgpa },
  ]

  return (
    <section
      id="about"
      ref={sectionRef}
      className="about scene"
      aria-labelledby="about-heading"
    >
      <div className="about__stage" ref={stageRef} aria-hidden="true">
        <motion.div
          className="about__sculpture"
          style={{ y: sculptureY, rotate: sculptureRotate }}
        >
          <i className="about__plane about__plane--1" />
          <i className="about__plane about__plane--2" />
          <i className="about__plane about__plane--3" />
          <i className="about__plane about__plane--4" />
          <i className="about__core" />
        </motion.div>
      </div>

      <div className="shell about__inner">
        <motion.h2
          id="about-heading"
          className="about__heading"
          style={{ y: headingReveal }}
        >
          {ABOUT.headingLines.map((line, i) => (
            <motion.span
              key={line}
              className={`about__heading-line ${i % 2 ? 'about__heading-line--in' : ''}`}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-20% 0px' }}
              transition={{ duration: 0.95, ease: EASE, delay: 0.08 * i }}
            >
              {line}
            </motion.span>
          ))}
        </motion.h2>

        <div className="about__lower">
          <motion.p
            className="prose about__body"
            initial={{ opacity: 0, y: 22 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-15% 0px' }}
            transition={{ duration: 0.9, ease: EASE, delay: 0.2 }}
          >
            {ABOUT.body}
          </motion.p>

          <motion.dl
            className="record"
            initial={{ opacity: 0, y: 22 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-15% 0px' }}
            transition={{ duration: 0.9, ease: EASE, delay: 0.3 }}
          >
            <p className="record__head label label--bronze">Education</p>
            {record.map((row) => (
              <div className="record__row" key={row.label}>
                <dt className="label">{row.label}</dt>
                <dd>{row.value}</dd>
              </div>
            ))}
          </motion.dl>
        </div>
      </div>
    </section>
  )
}
