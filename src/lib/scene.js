import { useScroll, useTransform, useReducedMotion } from 'framer-motion'

/**
 * Scroll progress for a section, frozen when the visitor has asked for
 * reduced motion.
 *
 * Returns a constant 0.5 instead of the live progress, so every
 * `useTransform` derived from it settles at a neutral pose and the page
 * stops moving under the reader. Scroll position itself is untouched.
 */
export function useSceneProgress(target, offset = ['start end', 'end start']) {
  const reduced = useReducedMotion() ?? false
  const { scrollYProgress } = useScroll({ target, offset })
  const frozen = useTransform(scrollYProgress, [0, 1], [0.5, 0.5])
  return reduced ? frozen : scrollYProgress
}
