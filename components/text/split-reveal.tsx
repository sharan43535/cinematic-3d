'use client'

import { motion } from 'motion/react'

const EASE = [0.16, 1, 0.3, 1] as const

/**
 * Per-character 3D flip reveal. Each char rotates up from below its mask.
 */
export function CharReveal({
  text,
  className,
  delay = 0,
  stagger = 0.035,
  once = true,
  viewport = true,
}: {
  text: string
  className?: string
  delay?: number
  stagger?: number
  once?: boolean
  viewport?: boolean
}) {
  const chars = Array.from(text)
  return (
    <span className={className} aria-label={text} role="text">
      {chars.map((char, i) => (
        <span
          key={i}
          aria-hidden
          className="inline-block overflow-hidden align-top"
          style={{ perspective: 600 }}
        >
          <motion.span
            className="inline-block will-change-transform"
            initial={{ y: '110%', rotateX: -80, opacity: 0 }}
            {...(viewport
              ? {
                  whileInView: { y: 0, rotateX: 0, opacity: 1 },
                  viewport: { once, margin: '-60px' },
                }
              : {
                  animate: { y: 0, rotateX: 0, opacity: 1 },
                })}
            transition={{ duration: 0.8, ease: EASE, delay: delay + i * stagger }}
          >
            {char === ' ' ? '\u00A0' : char}
          </motion.span>
        </span>
      ))}
    </span>
  )
}

/**
 * Per-word rise reveal with blur-to-focus.
 */
export function WordReveal({
  text,
  className,
  delay = 0,
  stagger = 0.08,
}: {
  text: string
  className?: string
  delay?: number
  stagger?: number
}) {
  const words = text.split(' ')
  return (
    <span className={className} aria-label={text} role="text">
      {words.map((word, i) => (
        <motion.span
          key={i}
          aria-hidden
          className="mr-[0.3em] inline-block will-change-transform"
          initial={{ opacity: 0, y: 18, filter: 'blur(10px)' }}
          whileInView={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
          viewport={{ once: true, margin: '-60px' }}
          transition={{ duration: 0.7, ease: EASE, delay: delay + i * stagger }}
        >
          {word}
        </motion.span>
      ))}
    </span>
  )
}
