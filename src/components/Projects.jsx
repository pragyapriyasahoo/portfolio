import { motion, useReducedMotion, useSpring } from 'framer-motion'
import { PROJECTS, PROJECTS_HEADING } from '../data/content'
import ProjectArtwork from './ProjectArtwork'
import './Projects.css'

const EASE = [0.22, 1, 0.36, 1]
const TILT = { stiffness: 170, damping: 18, mass: 0.4 }

/* One card in the three-across exhibition. All three share a single
   grid, so the whole body of work is visible without paging through it.
   Each card leans toward the pointer in 3D — mouse only, so a touch
   scroll never snags on a tilt. */
function ProjectCard({ project, order }) {
  const reduced = useReducedMotion() ?? false
  const rotateX = useSpring(0, TILT)
  const rotateY = useSpring(0, TILT)

  const handleMove = (event) => {
    if (reduced || event.pointerType !== 'mouse') return
    const rect = event.currentTarget.getBoundingClientRect()
    const x = (event.clientX - rect.left) / rect.width - 0.5
    const y = (event.clientY - rect.top) / rect.height - 0.5
    rotateY.set(x * 6)
    rotateX.set(-y * 5)
  }

  const reset = () => {
    rotateX.set(0)
    rotateY.set(0)
  }

  return (
    <motion.article
      className="project"
      onPointerMove={handleMove}
      onPointerLeave={reset}
      style={{ rotateX, rotateY, transformPerspective: 1000 }}
      initial={{ opacity: 0, y: 34 }}
      whileInView={{ opacity: 1, y: 0 }}
      whileHover={{ y: -6, transition: { duration: 0.4, ease: EASE } }}
      viewport={{ once: true, margin: '-10% 0px' }}
      transition={{ duration: 0.8, ease: EASE, delay: order * 0.08 }}
    >
      <div className="project__artefact">
        <ProjectArtwork kind={project.artwork} />
      </div>

      <div className="project__body">
        <div className="project__meta">
          <span className="label label--index">{project.index}</span>
          <span className="project__meta-rule" aria-hidden="true" />
          <span className="label">{project.category}</span>
        </div>

        <h3 className="project__name">{project.name}</h3>

        <p className="project__title">
          {project.titleLines.map((line) => (
            <span key={line}>{line}</span>
          ))}
        </p>

        <ul className="project__stack">
          {project.stack.map((item) => (
            <li key={item}>{item}</li>
          ))}
        </ul>

        <p className="project__copy">{project.description}</p>

        {project.recognition && (
          <p className="project__recognition">
            <span className="project__recognition-label">
              {project.recognition.label}
            </span>
            <span className="project__recognition-body">
              <em>{project.recognition.subjects}</em>
              {' — '}
              {project.recognition.outlets.join(' · ')}
            </span>
          </p>
        )}

        {project.caseStudy ? (
          <a
            className="project__cta"
            href={project.caseStudy}
            target="_blank"
            rel="noreferrer noopener"
          >
            <span>View case study</span>
            <span className="project__cta-arrow" aria-hidden="true" />
          </a>
        ) : (
          /* No destination exists yet — an interactive label, not a fake link. */
          <span className="project__cta project__cta--dormant">
            <span>View case study</span>
            <span className="project__cta-arrow" aria-hidden="true" />
          </span>
        )}
      </div>
    </motion.article>
  )
}

export default function Projects() {
  return (
    <section
      id="work"
      className="projects scene scene--ruled"
      aria-labelledby="projects-heading"
    >
      <div className="projects__ambient" aria-hidden="true">
        <div className="projects__ambient-orb" />
        <div className="projects__ambient-haze" />
      </div>

      <div className="shell">
        <motion.header
          className="heading projects__head"
          initial={{ opacity: 0, y: 26 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-12% 0px' }}
          transition={{ duration: 0.9, ease: EASE }}
        >
          <h2 id="projects-heading" className="heading__title">
            {PROJECTS_HEADING.title}
          </h2>
          <p className="heading__meta label label--bronze">
            {PROJECTS_HEADING.meta}
          </p>
        </motion.header>

        <div className="projects__grid">
          {PROJECTS.map((project, order) => (
            <ProjectCard key={project.id} project={project} order={order} />
          ))}
        </div>
      </div>
    </section>
  )
}
