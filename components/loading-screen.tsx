'use client'

import { useEffect, useState } from 'react'
import { AnimatePresence, motion } from 'motion/react'

export function LoadingScreen({ onComplete }: { onComplete: () => void }) {
  const [progress, setProgress] = useState(0)
  const [done, setDone] = useState(false)

  useEffect(() => {
    const DURATION = 2600
    const start = performance.now()
    let raf = 0
    const tick = (now: number) => {
      const t = Math.min(1, (now - start) / DURATION)
      // easeOutCubic for a natural deceleration
      const eased = 1 - Math.pow(1 - t, 3)
      setProgress(Math.round(eased * 100))
      if (t < 1) {
        raf = requestAnimationFrame(tick)
      } else {
        setTimeout(() => setDone(true), 450)
      }
    }
    raf = requestAnimationFrame(tick)
    return () => cancelAnimationFrame(raf)
  }, [])

  return (
    <AnimatePresence onExitComplete={onComplete}>
      {!done && (
        <motion.div
          className="fixed inset-0 z-[100] flex flex-col items-center justify-center bg-background"
          exit={{ opacity: 0, filter: 'blur(12px)' }}
          transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
        >
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
            className="flex flex-col items-center gap-8"
          >
            <div className="flex items-center gap-3">
              <span className="text-2xl font-semibold tracking-[0.3em] text-foreground">
                IMAGINE
              </span>
              <span className="flex h-9 w-9 items-center justify-center rounded-md border border-border text-2xl font-semibold text-foreground">
                X
              </span>
            </div>

            <div className="flex flex-col items-center gap-4">
              <div className="h-px w-56 overflow-hidden bg-border">
                <motion.div
                  className="h-full bg-foreground"
                  animate={{ width: `${progress}%` }}
                  transition={{ ease: 'linear', duration: 0.1 }}
                />
              </div>
              <div className="font-mono text-sm tabular-nums text-muted-foreground">
                {String(progress).padStart(3, '0')}%
              </div>
            </div>
          </motion.div>

          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.4, duration: 1 }}
            className="absolute bottom-10 text-xs uppercase tracking-[0.35em] text-muted-foreground"
          >
            Imagine Your Future
          </motion.p>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
