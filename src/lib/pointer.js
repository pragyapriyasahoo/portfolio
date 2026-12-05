import { useEffect } from 'react'

/* ============================================================
   Pointer parallax bus
   ------------------------------------------------------------
   One window listener for the whole site. Each 3D stage
   registers its own root element; the loop writes normalised
   --px / --py onto just those elements, so a pointer move never
   triggers a React render and never invalidates the whole tree.

   CSS consumes it directly, e.g.
     transform: translate3d(calc(var(--px) * 18px), calc(var(--py) * 12px), -40px)
   ============================================================ */

const EASE = 0.065
const STOP = 0.0004

const nodes = new Set()

let aimX = 0
let aimY = 0
let curX = 0
let curY = 0
let frame = 0
let listening = false
let enabled = true

const coarse = () =>
  typeof window !== 'undefined' &&
  window.matchMedia('(pointer: coarse)').matches

const reduced = () =>
  typeof window !== 'undefined' &&
  window.matchMedia('(prefers-reduced-motion: reduce)').matches

function write() {
  for (const el of nodes) {
    el.style.setProperty('--px', curX.toFixed(4))
    el.style.setProperty('--py', curY.toFixed(4))
  }
}

function tick() {
  curX += (aimX - curX) * EASE
  curY += (aimY - curY) * EASE
  write()

  if (
    Math.abs(aimX - curX) > STOP ||
    Math.abs(aimY - curY) > STOP
  ) {
    frame = requestAnimationFrame(tick)
    return
  }

  frame = 0
}

function pump() {
  if (!frame) frame = requestAnimationFrame(tick)
}

function onMove(event) {
  aimX = (event.clientX / window.innerWidth) * 2 - 1
  aimY = (event.clientY / window.innerHeight) * 2 - 1
  pump()
}

function onLeave() {
  aimX = 0
  aimY = 0
  pump()
}

function attach() {
  window.addEventListener('pointermove', onMove, { passive: true })
  window.addEventListener('pointerleave', onLeave, { passive: true })
  window.addEventListener('blur', onLeave)
  listening = true
}

function detach() {
  if (!listening) return
  window.removeEventListener('pointermove', onMove)
  window.removeEventListener('pointerleave', onLeave)
  window.removeEventListener('blur', onLeave)
  listening = false
}

/**
 * Make the given element a pointer-parallax root. Any descendant using
 * `var(--px)` / `var(--py)` will drift. Returns nothing; pass a ref.
 */
export function usePointerRoot(ref) {
  useEffect(() => {
    const el = ref.current
    if (!el || !enabled) return

    if (coarse() || reduced()) return

    if (!listening) attach()
    nodes.add(el)

    return () => {
      nodes.delete(el)
      if (nodes.size === 0) detach()
    }
  }, [ref])
}

/** Honour the OS preference for the whole site. */
export function useMotionPreference() {
  useEffect(() => {
    if (coarse() || reduced()) {
      enabled = false
      detach()
      for (const el of nodes) {
        el.style.setProperty('--px', '0')
        el.style.setProperty('--py', '0')
      }
    } else {
      enabled = true
    }
  }, [])
}

/** Deterministic pseudo-random in [0,1) — stable across re-renders. */
export function seeded(index, salt = 1) {
  const x = Math.sin(index * 127.1 + salt * 311.7) * 43758.5453
  return x - Math.floor(x)
}
