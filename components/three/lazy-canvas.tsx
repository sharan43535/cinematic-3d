'use client'

import { useEffect, useRef, useState, type ReactNode } from 'react'

/**
 * Mounts children (a WebGL canvas) only when the wrapper is near the
 * viewport, and unmount-pauses when far away — keeps GPU cost low
 * with multiple 3D scenes on one page.
 */
export function LazyCanvas({
  children,
  className,
  rootMargin = '400px 0px',
}: {
  children: ReactNode
  className?: string
  rootMargin?: string
}) {
  const ref = useRef<HTMLDivElement>(null)
  const [visible, setVisible] = useState(false)

  useEffect(() => {
    const el = ref.current
    if (!el) return
    const observer = new IntersectionObserver(
      ([entry]) => setVisible(entry.isIntersecting),
      { rootMargin },
    )
    observer.observe(el)
    return () => observer.disconnect()
  }, [rootMargin])

  return (
    <div ref={ref} className={className}>
      {visible && children}
    </div>
  )
}
