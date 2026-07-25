'use client'

import { useEffect, useRef, useState } from 'react'

const GLYPHS = '!<>-_\\/[]{}—=+*^?#________'

/**
 * Decode / scramble text effect. Characters resolve left-to-right
 * once the element scrolls into view.
 */
export function ScrambleText({
  text,
  className,
  speed = 35,
  startDelay = 0,
}: {
  text: string
  className?: string
  speed?: number
  startDelay?: number
}) {
  const [display, setDisplay] = useState(text)
  const ref = useRef<HTMLSpanElement>(null)
  const started = useRef(false)

  useEffect(() => {
    const el = ref.current
    if (!el) return
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    if (reduced) return

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting || started.current) return
          started.current = true
          let frame = 0
          let interval: ReturnType<typeof setInterval>
          const run = () => {
            interval = setInterval(() => {
              frame++
              const resolved = Math.floor(frame / 2.5)
              setDisplay(
                Array.from(text)
                  .map((char, i) => {
                    if (char === ' ') return ' '
                    if (i < resolved) return char
                    return GLYPHS[Math.floor(Math.random() * GLYPHS.length)]
                  })
                  .join(''),
              )
              if (resolved >= text.length) clearInterval(interval)
            }, speed)
          }
          const timeout = setTimeout(run, startDelay)
          return () => {
            clearTimeout(timeout)
            clearInterval(interval)
          }
        })
      },
      { threshold: 0.4 },
    )
    observer.observe(el)
    return () => observer.disconnect()
  }, [text, speed, startDelay])

  return (
    <span ref={ref} className={className} aria-label={text}>
      <span aria-hidden className="font-mono tabular-nums">
        {display}
      </span>
    </span>
  )
}
