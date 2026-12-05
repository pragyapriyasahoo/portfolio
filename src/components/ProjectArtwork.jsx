import { seeded } from '../lib/pointer'
import './ProjectArtwork.css'

/* ============================================================
   Abstract 3D exhibits for the project rooms.
   Built from CSS/SVG surfaces only — no WebGL, no textures.
   Each is decorative (aria-hidden) and sits at its own Z depth.
   ============================================================ */

/* ---------- 01 · VOKA — conversational memory ---------- */

function VokaExhibit() {
  const frags = Array.from({ length: 7 }, (_, i) => {
    const angle = seeded(i, 3) * Math.PI * 2
    const radius = 16 + seeded(i, 4) * 30
    return {
      id: i,
      x: 50 + Math.cos(angle) * radius,
      y: 50 + Math.sin(angle) * radius * 0.72,
      w: 52 + seeded(i, 5) * 66,
      lines: 2 + Math.floor(seeded(i, 6) * 2),
      z: -110 + seeded(i, 7) * 250,
      dur: 7 + seeded(i, 8) * 7,
      delay: -seeded(i, 9) * 12,
      lift: 8 + seeded(i, 10) * 16,
      persona: seeded(i, 11) > 0.62,
    }
  })

  const spokes = frags
    .filter((f) => f.persona)
    .map((f) => ({ x: f.x, y: f.y }))

  return (
    <div className="exhibit exhibit--voka">
      <span className="voka__halo" aria-hidden="true" />

      {/* memory core: nested shells that breathe at different rates */}
      <span className="voka__core" aria-hidden="true">
        <i className="voka__shell voka__shell--1" />
        <i className="voka__shell voka__shell--2" />
        <i className="voka__shell voka__shell--3" />
        <i className="voka__pulse" />
      </span>

      <svg
        className="voka__wires"
        viewBox="0 0 100 100"
        preserveAspectRatio="none"
        aria-hidden="true"
      >
        {spokes.map((s, i) => (
          <line key={i} x1="50" y1="50" x2={s.x} y2={s.y} vectorEffect="non-scaling-stroke" />
        ))}
      </svg>

      {/* floating dialogue fragments — each is a remembered exchange */}
      {frags.map((f) => (
        <span
          key={f.id}
          className={`voka__frag ${f.persona ? 'voka__frag--persona' : ''} float drift`}
          style={{
            left: `${f.x}%`,
            top: `${f.y}%`,
            width: `${f.w}px`,
            transform: `translateZ(${f.z}px)`,
            '--dx': `${8 + f.z / 28}px`,
            '--dy': `${6 + f.z / 40}px`,
            '--float-y': `${-f.lift}px`,
            '--float-dur': `${f.dur}s`,
            '--float-delay': `${f.delay}s`,
          }}
          aria-hidden="true"
        >
          {Array.from({ length: f.lines }, (_, line) => (
            <i key={line} className="voka__frag-line" />
          ))}
        </span>
      ))}
    </div>
  )
}

/* ---------- 02 · NYAY AI — retrieval across documents ---------- */

function NyayExhibit() {
  const sheets = Array.from({ length: 4 }, (_, i) => ({
    id: i,
    x: 14 + i * 17,
    y: 12 + i * 9,
    z: -180 + i * 130,
    rotY: -34 + i * 15,
    rotZ: -7 + i * 4,
    dur: 9 + i * 2.4,
    delay: -i * 2.2,
    lift: 7 + i * 3,
  }))

  const marks = Array.from({ length: 5 }, (_, i) => ({
    id: i,
    x: 16 + i * 16,
    y: 74 - (i % 3) * 9,
    w: 30 + seeded(i, 4) * 44,
  }))

  return (
    <div className="exhibit exhibit--nyay">
      <span className="nyay__ground" aria-hidden="true" />

      {/* stacked translucent legal documents receding into Z */}
      {sheets.map((s) => (
        <span
          key={s.id}
          className="nyay__sheet glass float drift"
          style={{
            left: `${s.x}%`,
            top: `${s.y}%`,
            transform: `rotateY(${s.rotY}deg) rotateZ(${s.rotZ}deg) translateZ(${s.z}px)`,
            '--dx': `${9 + s.z / 30}px`,
            '--dy': `${7 + s.z / 44}px`,
            '--float-y': `${-s.lift}px`,
            '--float-dur': `${s.dur}s`,
            '--float-delay': `${s.delay}s`,
          }}
          aria-hidden="true"
        >
          <i className="nyay__sheet-head" />
          {Array.from({ length: 4 }, (_, l) => (
            <i
              key={l}
              className="nyay__sheet-line"
              style={{ width: `${48 + seeded(l, s.id + 2) * 46}%` }}
            />
          ))}
          <i className="nyay__sheet-clause" />
        </span>
      ))}

      {/* vector-search fan: one query retrieving many passages */}
      <svg
        className="nyay__vectors"
        viewBox="0 0 100 100"
        preserveAspectRatio="none"
        aria-hidden="true"
      >
        <circle cx="16" cy="78" r="1.4" className="nyay__origin" vectorEffect="non-scaling-stroke" />
        {sheets.map((s) => (
          <line
            key={s.id}
            x1="16"
            y1="78"
            x2={s.x + 14}
            y2={s.y + 12}
            vectorEffect="non-scaling-stroke"
            style={{ animationDelay: `${s.id * 0.5}s` }}
          />
        ))}
      </svg>

      {/* multilingual markers — Hindi and Latin script hints */}
      <span className="nyay__scripts" aria-hidden="true">
        <i className="nyay__script">अधिकार</i>
        <i className="nyay__script">कानून</i>
        <i className="nyay__script">Rights</i>
        <i className="nyay__script">Tenant</i>
      </span>

      {marks.map((m) => (
        <i
          key={m.id}
          className="nyay__mark"
          style={{ left: `${m.x}%`, top: `${m.y}%`, width: `${m.w}px` }}
          aria-hidden="true"
        />
      ))}
    </div>
  )
}

/* ---------- 03 · VOXLENS — speech becoming caption ---------- */

function VoxExhibit() {
  const bars = Array.from({ length: 14 }, (_, i) => i)
  // amplitude tapers away from the centre of the lens — no `abs()` needed
  const amplitude = (i) =>
    0.9 - (Math.abs(i - (bars.length - 1) / 2) / ((bars.length - 1) / 2)) * 0.58
  const caption = Array.from({ length: 3 }, (_, i) => i)

  return (
    <div className="exhibit exhibit--voxlens">
      <span className="voxlens__aura" aria-hidden="true" />

      <div className="voxlens__glasses drift" aria-hidden="true">
        <span className="voxlens__temple voxlens__temple--l" />
        <span className="voxlens__temple voxlens__temple--r" />
        <span className="voxlens__bridge" />

        <span className="voxlens__lens voxlens__lens--l">
          <i className="voxlens__glass" />
          <i className="voxlens__spec" />
          <span className="voxlens__wave">
            {bars.map((i) => (
              <i key={i} style={{ '--delay': `${(i / bars.length) * -2.1}s`, '--peak': amplitude(i) }} />
            ))}
          </span>
        </span>

        <span className="voxlens__lens voxlens__lens--r">
          <i className="voxlens__glass" />
          <i className="voxlens__spec" />
          <span className="voxlens__wave voxlens__wave--soft">
            {bars.map((i) => (
              <i key={i} style={{ '--delay': `${(i / bars.length) * -3.1}s`, '--peak': amplitude(i) }} />
            ))}
          </span>
        </span>
      </div>

      {/* speech in, caption out */}
      <span className="voxlens__inflow" aria-hidden="true" />

      <div className="voxlens__caption glass" aria-hidden="true">
        {caption.map((i) => (
          <i
            key={i}
            style={{ width: `${88 - i * 22}%`, animationDelay: `${i * 0.28}s` }}
          />
        ))}
      </div>
    </div>
  )
}

const EXHIBITS = {
  voka: VokaExhibit,
  nyay: NyayExhibit,
  voxlens: VoxExhibit,
}

export default function ProjectArtwork({ kind }) {
  const Exhibit = EXHIBITS[kind] ?? VokaExhibit
  return (
    <div className="artwork" aria-hidden="true">
      <div className="artwork__stage">
        <Exhibit />
      </div>
      <span className="artwork__floor" />
      <span className="artwork__frame" />
    </div>
  )
}
