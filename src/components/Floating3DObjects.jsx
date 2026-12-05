import { seeded } from '../lib/pointer'
import './Floating3DObjects.css'

/* ============================================================
   Decorative bodies.
   Every part here is `aria-hidden` — they carry no information,
   they only establish depth. Never add hundreds of these: the
   point is atmosphere, not a particle demo.
   ============================================================ */

/* ---- atmospheric motes drifting toward the viewer ---- */

export function Motes({ count = 20, salt = 1, className = '' }) {
  const motes = Array.from({ length: count }, (_, i) => {
    const x = seeded(i, salt) * 100
    const y = seeded(i, salt + 1) * 100
    const size = 1 + seeded(i, salt + 2) * 2.2
    return {
      id: i,
      x,
      y,
      size,
      dx: (seeded(i, salt + 3) - 0.5) * 70,
      dy: -(60 + seeded(i, salt + 4) * 190),
      dur: 13 + seeded(i, salt + 5) * 20,
      delay: -seeded(i, salt + 6) * 30,
      opacity: 0.16 + seeded(i, salt + 7) * 0.4,
      bronze: seeded(i, salt + 8) > 0.55,
    }
  })

  return (
    <div className={`motes ${className}`.trim()} aria-hidden="true">
      {motes.map((m) => (
        <i
          key={m.id}
          className={`mote ${m.bronze ? 'mote--bronze' : ''}`}
          style={{
            left: `${m.x}%`,
            top: `${m.y}%`,
            width: `${m.size}px`,
            height: `${m.size}px`,
            '--mote-x': `${m.dx}px`,
            '--mote-y': `${m.dy}px`,
            '--mote-dur': `${m.dur}s`,
            '--mote-delay': `${m.delay}s`,
            '--mote-o': m.opacity,
          }}
        />
      ))}
    </div>
  )
}

/* ---- tilted orbital rings, each carrying a satellite ---- */

export function OrbitalRings({ count = 3, salt = 11, className = '' }) {
  const rings = Array.from({ length: count }, (_, i) => {
    const width = 40 + seeded(i, salt) * 50
    return {
      id: i,
      width,
      flat: 26 + seeded(i, salt + 1) * 26,
      tilt: 58 + seeded(i, salt + 2) * 26,
      turn: -18 + seeded(i, salt + 3) * 36,
      dur: 26 + seeded(i, salt + 4) * 26,
      z: -260 + i * 130,
      drift: 6 + seeded(i, salt + 5) * 16,
      opacity: 0.22 + seeded(i, salt + 6) * 0.36,
      spin: -(30 + seeded(i, salt + 7) * 40),
    }
  })

  return (
    <div className={`rings ${className}`.trim()} aria-hidden="true">
      {rings.map((r) => (
        <i
          key={r.id}
          className="ring drift"
          style={{
            width: `${r.width}%`,
            '--flat': r.flat / 100,
            transform: `translateZ(${r.z}px)`,
            '--dx': `${r.drift}px`,
            '--dy': `${r.drift * 0.6}px`,
            opacity: r.opacity,
          }}
        >
          <span
            className="ring__tilt"
            style={{
              transform: `rotateX(${r.tilt}deg) rotateZ(${r.turn}deg)`,
              '--spin-dur': `${r.dur}s`,
            }}
          >
            <span className="ring__orbit" />
            <span className="ring__spin">
              <span className="ring__sat" />
            </span>
          </span>
        </i>
      ))}
    </div>
  )
}

/* ---- abstract neural structure ---- */

export function NeuralMesh({ count = 8, salt = 21, className = '' }) {
  const nodes = Array.from({ length: count }, (_, i) => ({
    x: 8 + seeded(i, salt) * 84,
    y: 10 + seeded(i, salt + 1) * 80,
    r: 0.9 + seeded(i, salt + 2) * 1.9,
    delay: -seeded(i, salt + 3) * 6,
  }))

  // link each node to the two nearest neighbours — organic, not a full mesh
  const links = []
  nodes.forEach((a, i) => {
    const nearest = nodes
      .map((b, j) => ({ j, d: (a.x - b.x) ** 2 + (a.y - b.y) ** 2 }))
      .filter((entry) => entry.j !== i)
      .sort((p, q) => p.d - q.d)
      .slice(0, 2)
    nearest.forEach(({ j }) => {
      const key = i < j ? `${i}-${j}` : `${j}-${i}`
      if (!links.some((l) => l.key === key)) {
        links.push({ key, a: nodes[i], b: nodes[j] })
      }
    })
  })

  return (
    <div className={`mesh ${className}`.trim()} aria-hidden="true">
      <svg className="mesh__wires" viewBox="0 0 100 100" preserveAspectRatio="none">
        {links.map((link) => (
          <line
            key={link.key}
            x1={link.a.x}
            y1={link.a.y}
            x2={link.b.x}
            y2={link.b.y}
            vectorEffect="non-scaling-stroke"
          />
        ))}
      </svg>
      {nodes.map((n, i) => (
        <i
          key={i}
          className="mesh__node breathe"
          style={{
            left: `${n.x}%`,
            top: `${n.y}%`,
            width: `${n.r * 2}px`,
            height: `${n.r * 2}px`,
            '--breathe-dur': `${5 + seeded(i, salt + 5) * 5}s`,
            animationDelay: `${n.delay}s`,
          }}
        />
      ))}
    </div>
  )
}

/* ---- brushed-metal fragments ---- */

export function MetalFragments({ count = 6, salt = 31, className = '' }) {
  const shards = Array.from({ length: count }, (_, i) => ({
    id: i,
    x: 6 + seeded(i, salt) * 88,
    y: 8 + seeded(i, salt + 1) * 84,
    w: 14 + seeded(i, salt + 2) * 54,
    h: 1 + seeded(i, salt + 3) * 2,
    rot: seeded(i, salt + 4) * 360,
    tilt: -40 + seeded(i, salt + 5) * 80,
    z: -180 + seeded(i, salt + 6) * 460,
    dur: 8 + seeded(i, salt + 7) * 12,
    delay: -seeded(i, salt + 8) * 14,
    rise: 10 + seeded(i, salt + 9) * 26,
  }))

  return (
    <div className={`frags ${className}`.trim()} aria-hidden="true">
      {shards.map((s) => (
        <i
          key={s.id}
          className="frag metal float drift"
          style={{
            left: `${s.x}%`,
            top: `${s.y}%`,
            width: `${s.w}px`,
            height: `${s.h}px`,
            transform: `rotate(${s.rot}deg) rotateY(${s.tilt}deg) translateZ(${s.z}px)`,
            '--dx': `${9 + s.z / 40}px`,
            '--dy': `${7 + s.z / 55}px`,
            '--float-y': `${-s.rise}px`,
            '--float-dur': `${s.dur}s`,
            '--float-delay': `${s.delay}s`,
          }}
        />
      ))}
    </div>
  )
}

/* ---- translucent exhibition planes ---- */

export function GlassShards({ count = 4, salt = 41, className = '' }) {
  const panes = Array.from({ length: count }, (_, i) => ({
    id: i,
    x: 4 + seeded(i, salt) * 80,
    y: 6 + seeded(i, salt + 1) * 78,
    w: 20 + seeded(i, salt + 2) * 26,
    h: 30 + seeded(i, salt + 3) * 34,
    rot: -22 + seeded(i, salt + 4) * 44,
    tilt: -34 + seeded(i, salt + 5) * 68,
    z: -120 + seeded(i, salt + 6) * 400,
    dur: 11 + seeded(i, salt + 7) * 13,
    delay: -seeded(i, salt + 8) * 16,
    rise: 12 + seeded(i, salt + 9) * 22,
  }))

  return (
    <div className={`shards ${className}`.trim()} aria-hidden="true">
      {panes.map((p) => (
        <i
          key={p.id}
          className="shard glass float drift"
          style={{
            left: `${p.x}%`,
            top: `${p.y}%`,
            width: `${p.w}%`,
            height: `${p.h}%`,
            transform: `rotate(${p.rot}deg) rotateY(${p.tilt}deg) translateZ(${p.z}px)`,
            '--dx': `${10 + p.z / 34}px`,
            '--dy': `${8 + p.z / 48}px`,
            '--float-y': `${-p.rise}px`,
            '--float-dur': `${p.dur}s`,
            '--float-delay': `${p.delay}s`,
          }}
        />
      ))}
    </div>
  )
}

/** Full atmospheric stack for a section. */
export default function Floating3DObjects({
  rings = true,
  mesh = true,
  frags = true,
  shards = false,
  motes = true,
  moteCount = 20,
  className = '',
}) {
  return (
    <div className={`floaters ${className}`.trim()} aria-hidden="true">
      {mesh && <NeuralMesh className="floaters__mesh" />}
      {rings && <OrbitalRings className="floaters__rings" />}
      {shards && <GlassShards className="floaters__shards" />}
      {frags && <MetalFragments className="floaters__frags" />}
      {motes && <Motes count={moteCount} className="floaters__motes" />}
    </div>
  )
}
