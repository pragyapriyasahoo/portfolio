import { useRef } from 'react'
import { motion, useTransform } from 'framer-motion'
import { TECH_LABELS, TECHNOLOGY_HEADING } from '../data/content'
import { usePointerRoot } from '../lib/pointer'
import { useSceneProgress } from '../lib/scene'
import './TechnologyConstellation.css'

const EASE = [0.22, 1, 0.36, 1]

/* two elliptical orbits, five-ish nodes each, slightly out of phase */
const ORBITS = [
  { count: 5, radius: 25, squash: 0.8, phase: -90, z: -70 },
  { count: 5, radius: 39, squash: 0.76, phase: -54, z: 40 },
  { count: 5, radius: 48, squash: 0.72, phase: -18, z: -140 },
]

function buildNodes() {
  const nodes = []
  ORBITS.forEach((orbit, ring) => {
    for (let i = 0; i < orbit.count; i += 1) {
      const angle =
        ((orbit.phase + (360 / orbit.count) * i) * Math.PI) / 180
      nodes.push({
        id: nodes.length,
        label: TECH_LABELS[nodes.length],
        x: 50 + Math.cos(angle) * orbit.radius,
        y: 50 + Math.sin(angle) * orbit.radius * orbit.squash,
        z: orbit.z,
        ring,
      })
    }
  })
  return nodes
}

/* each node to its ring neighbour, plus every third node to the core */
function buildWires(nodes) {
  const wires = []
  nodes.forEach((node, i) => {
    const ring = nodes.filter((n) => n.ring === node.ring)
    const at = ring.indexOf(node)
    const next = ring[(at + 1) % ring.length]
    wires.push({ key: `r${node.ring}-${at}`, a: node, b: next })

    if (i % 3 === 0) wires.push({ key: `h${i}`, a: node, b: { x: 50, y: 50 } })
  })
  return wires
}

export default function TechnologyConstellation() {
  const sectionRef = useRef(null)
  const stageRef = useRef(null)
  usePointerRoot(stageRef)

  const nodes = buildNodes()
  const wires = buildWires(nodes)

  const scrollYProgress = useSceneProgress(sectionRef)

  /* the system tips toward the reader as it is approached, then past */
  const tiltX = useTransform(scrollYProgress, [0, 0.5, 1], [26, 4, -18])
  const driftY = useTransform(scrollYProgress, [0, 1], [70, -70])
  const spin = useTransform(scrollYProgress, [0, 1], [-14, 14])
  const opacity = useTransform(
    scrollYProgress,
    [0, 0.2, 0.85, 1],
    [0, 1, 1, 0],
  )

  return (
    <section
      ref={sectionRef}
      className="tech scene"
      aria-labelledby="tech-heading"
    >
      <div className="shell">
        <header className="heading tech__head">
          <h2 id="tech-heading" className="heading__title">
            {TECHNOLOGY_HEADING.title}
          </h2>
        </header>
      </div>

      <motion.div
        className="tech__stage"
        style={{ rotateX: tiltX, y: driftY, rotateZ: spin, opacity }}
      >
        <div className="tech__world" ref={stageRef}>
          <motion.div
            className="tech__orbit-drift"
            animate={{ rotate: 360 }}
            transition={{ duration: 190, ease: 'linear', repeat: Infinity }}
            aria-hidden="true"
          />

          <svg
            className="tech__wires"
            viewBox="0 0 100 100"
            preserveAspectRatio="none"
            aria-hidden="true"
          >
            {wires.map((wire) => (
              <line
                key={wire.key}
                x1={wire.a.x}
                y1={wire.a.y}
                x2={wire.b.x}
                y2={wire.b.y}
                vectorEffect="non-scaling-stroke"
              />
            ))}
          </svg>

          <span className="tech__rail tech__rail--l" aria-hidden="true" />
          <span className="tech__rail tech__rail--r" aria-hidden="true" />

          {/* anchor holds the Z; framer animates the inner surface's scale */}
          <div className="tech__core-anchor">
            <motion.div
              className="tech__core"
              initial={{ opacity: 0, scale: 0.86 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true, margin: '-20% 0px' }}
              transition={{ duration: 1.1, ease: EASE }}
            >
              <span className="tech__core-ring" aria-hidden="true" />
              <span
                className="tech__core-ring tech__core-ring--b"
                aria-hidden="true"
              />
              <span className="tech__core-label">
                {TECHNOLOGY_HEADING.centre}
              </span>
            </motion.div>
          </div>

          {nodes.map((node, i) => (
            <span
              key={node.id}
              className="tech__node"
              data-side={i % 2 === 0 ? 'left' : 'right'}
              style={{
                left: `${node.x}%`,
                top: `${node.y}%`,
                '--slot': Math.floor(i / 2),
                '--dz': `${node.z}px`,
              }}
            >
              <motion.span
                className="tech__node-inner"
                initial={{ opacity: 0, scale: 0.8 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true, margin: '-15% 0px' }}
                transition={{
                  duration: 0.7,
                  ease: EASE,
                  delay: 0.1 + i * 0.045,
                }}
              >
                <i className="tech__node-dot" aria-hidden="true" />
                {node.label}
              </motion.span>
            </span>
          ))}
        </div>
      </motion.div>
    </section>
  )
}
