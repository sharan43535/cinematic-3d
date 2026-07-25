'use client'

import { Suspense, lazy, useEffect, useRef, useState } from 'react'
import { motion } from 'motion/react'
import type { Application } from '@splinetool/runtime'

const Spline = lazy(() => import('@splinetool/react-spline'))

export function SplineScene({
  scene,
  className,
}: {
  scene: string
  className?: string
}) {
  const [loaded, setLoaded] = useState(false)
  const containerRef = useRef<HTMLDivElement>(null)
  const appRef = useRef<Application | null>(null)

  // Pause the WebGL render loop while the scene is scrolled out of view so
  // it doesn't compete with the compositor for GPU/main-thread time.
  useEffect(() => {
    const el = containerRef.current
    if (!el) return
    const observer = new IntersectionObserver(
      ([entry]) => {
        const app = appRef.current
        if (!app) return
        if (entry.isIntersecting) app.play()
        else app.stop()
      },
      { rootMargin: '200px 0px' },
    )
    observer.observe(el)
    return () => observer.disconnect()
  }, [])

  return (
    <div ref={containerRef} className={className}>
      {!loaded && (
        <div className="absolute inset-0 flex items-center justify-center">
          <div className="h-8 w-8 animate-spin rounded-full border-2 border-border border-t-foreground" />
        </div>
      )}
      <Suspense fallback={null}>
        <motion.div
          className="h-full w-full"
          initial={{ opacity: 0 }}
          animate={{ opacity: loaded ? 1 : 0 }}
          transition={{ duration: 1.2, ease: 'easeOut' }}
        >
          <Spline
            scene={scene}
            onLoad={(app) => {
              appRef.current = app
              setLoaded(true)
            }}
          />
        </motion.div>
      </Suspense>
    </div>
  )
}
