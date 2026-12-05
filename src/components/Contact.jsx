import { useRef } from 'react'
import { motion, useTransform } from 'framer-motion'
import { CONTACT, IDENTITY } from '../data/content'
import { usePointerRoot } from '../lib/pointer'
import { useSceneProgress } from '../lib/scene'
import SocialLinks from './SocialLinks'
import './Contact.css'

const EASE = [0.22, 1, 0.36, 1]

export default function Contact() {
  const sectionRef = useRef(null)
  const stageRef = useRef(null)
  usePointerRoot(stageRef)

  const scrollYProgress = useSceneProgress(sectionRef)

  /* the plate is cropped, not framed: editorial, never a thumbnail */
  const imageY = useTransform(scrollYProgress, [0, 1], [130, -130])
  const imageScale = useTransform(scrollYProgress, [0, 0.5, 1], [1.14, 1.04, 1.14])
  const imageFade = useTransform(scrollYProgress, [0, 0.3, 1], [0.4, 0.9, 1])
  const copyY = useTransform(scrollYProgress, [0, 1], [80, -60])

  return (
    <section
      id="contact"
      ref={sectionRef}
      className="contact scene"
      aria-labelledby="contact-heading"
    >
      <div className="contact__grid shell">
        <div className="contact__left" ref={stageRef}>
          <motion.div className="contact__plate" style={{ y: copyY }}>
            <motion.div
              className="contact__plate-inner"
              initial={{ opacity: 0, scale: 0.94 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true, margin: '-15% 0px' }}
              transition={{ duration: 1.1, ease: EASE }}
            >
              <motion.img
                src={IDENTITY.contactPortrait}
                alt="Pragya Priya Sahoo, monochrome portrait"
                width="720"
                height="960"
                loading="lazy"
                decoding="async"
                style={{ y: imageY, scale: imageScale, opacity: imageFade }}
              />
              <span className="contact__plate-wash" aria-hidden="true" />
              <span className="contact__plate-edge" aria-hidden="true" />
            </motion.div>
          </motion.div>
        </div>

        <div className="contact__right">
          <p className="contact__eyebrow label label--bronze">Contact</p>

          <h2 id="contact-heading" className="contact__heading">
            {CONTACT.headingLines.map((line, i) => (
              <motion.span
                key={line}
                className={`contact__heading-line ${i ? 'contact__heading-line--in' : ''}`}
                initial={{ opacity: 0, y: 28 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-18% 0px' }}
                transition={{ duration: 0.95, ease: EASE, delay: 0.1 * i }}
              >
                {line}
              </motion.span>
            ))}
          </h2>

          <motion.p
            className="script contact__script"
            initial={{ opacity: 0, rotate: -3 }}
            whileInView={{ opacity: 1, rotate: -1.5 }}
            viewport={{ once: true, margin: '-15% 0px' }}
            transition={{ duration: 1, ease: EASE, delay: 0.3 }}
          >
            {CONTACT.scriptNote}
          </motion.p>

          <motion.div
            className="contact__actions"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-12% 0px' }}
            transition={{ duration: 0.9, ease: EASE, delay: 0.38 }}
          >
            {/* icons only — no raw URL is ever rendered */}
            <SocialLinks
              size="lg"
              variant="bordered tip"
              idPrefix="contact"
            />
          </motion.div>
        </div>
      </div>
    </section>
  )
}
