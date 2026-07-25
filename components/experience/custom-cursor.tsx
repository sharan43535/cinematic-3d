'use client'

import { useEffect, useRef, useState } from 'react'

/**
 * Premium custom cursor: a crisp dot with a lagging glow ring.
 * - Scales up over interactive elements (a, button, [data-cursor])
 * - Uses transform-only updates on rAF for 60fps
 * - Renders nothing on touch / coarse pointers / reduced motion
 */
export function CustomCursor() {
  const [enabled, setEnabled] = useState(false)
  const dotRef = useRef<HTMLDivElement>(null)
  const ringRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const fine = window.matchMedia('(pointer: fine)').matches
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    if (!fine || reduced) return
    setEnabled(true)

    let x = window.innerWidth / 2
    let y = window.innerHeight / 2
    let rx = x
    let ry = y
    let hovering = false
    let pressed = false
    let raf = 0

    const onMove = (e: MouseEvent) => {
      x = e.clientX
      y = e.clientY
      const target = e.target as HTMLElement | null
      hovering = !!target?.closest('a, button, [role="button"], [data-cursor]')
    }
    const onDown = () => {
      pressed = true
    }
    const onUp = () => {
      pressed = false
    }

    const tick = () => {
      rx += (x - rx) * 0.16
      ry += (y - ry) * 0.16
      const dot = dotRef.current
      const ring = ringRef.current
      if (dot) {
        dot.style.transform = `translate3d(${x}px, ${y}px, 0) translate(-50%, -50%) scale(${
          pressed ? 0.6 : 1
        })`
      }
      if (ring) {
        const scale = hovering ? 2.2 : pressed ? 0.8 : 1
        ring.style.transform = `translate3d(${rx}px, ${ry}px, 0) translate(-50%, -50%) scale(${scale})`
        ring.style.borderColor = hovering
          ? 'oklch(0.85 0.13 195 / 70%)'
          : 'oklch(1 0 0 / 35%)'
      }
      raf = requestAnimationFrame(tick)
    }

    window.addEventListener('mousemove', onMove, { passive: true })
    window.addEventListener('mousedown', onDown)
    window.addEventListener('mouseup', onUp)
    raf = requestAnimationFrame(tick)

    return () => {
      window.removeEventListener('mousemove', onMove)
      window.removeEventListener('mousedown', onDown)
      window.removeEventListener('mouseup', onUp)
      cancelAnimationFrame(raf)
    }
  }, [])

  if (!enabled) return null

  return (
    <div aria-hidden className="pointer-events-none fixed inset-0 z-[200]">
      <div
        ref={ringRef}
        className="absolute left-0 top-0 h-9 w-9 rounded-full border transition-[border-color] duration-300"
        style={{
          borderColor: 'oklch(1 0 0 / 35%)',
          boxShadow: '0 0 20px -4px oklch(0.85 0.13 195 / 35%)',
        }}
      />
      <div
        ref={dotRef}
        className="absolute left-0 top-0 h-1.5 w-1.5 rounded-full bg-foreground"
        style={{ boxShadow: '0 0 12px 2px oklch(0.85 0.13 195 / 55%)' }}
      />
    </div>
  )
}
