'use client'

import { useEffect, useState } from 'react'
import { motion } from 'motion/react'
import { EVENT } from '@/lib/site-data'

function getRemaining(target: number) {
  const diff = Math.max(0, target - Date.now())
  return {
    days: Math.floor(diff / (1000 * 60 * 60 * 24)),
    hours: Math.floor((diff / (1000 * 60 * 60)) % 24),
    minutes: Math.floor((diff / (1000 * 60)) % 60),
    seconds: Math.floor((diff / 1000) % 60),
  }
}

export function Countdown() {
  const target = new Date(EVENT.date).getTime()
  const [time, setTime] = useState(() => getRemaining(target))
  const [mounted, setMounted] = useState(false)

  useEffect(() => {
    setMounted(true)
    const interval = setInterval(() => setTime(getRemaining(target)), 1000)
    return () => clearInterval(interval)
  }, [target])

  const units = [
    { label: 'Days', value: time.days },
    { label: 'Hours', value: time.hours },
    { label: 'Minutes', value: time.minutes },
    { label: 'Seconds', value: time.seconds },
  ]

  return (
    <div className="flex gap-2.5 sm:gap-3">
      {units.map((unit, i) => (
        <motion.div
          key={unit.label}
          initial={{ opacity: 0, y: 20, filter: 'blur(8px)' }}
          animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
          transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1], delay: 1.1 + i * 0.1 }}
          className="glass flex min-w-[62px] flex-col items-center gap-1 rounded-xl px-3 py-3 sm:min-w-[76px] sm:px-4"
        >
          <span className="font-mono text-2xl font-semibold tabular-nums sm:text-3xl">
            {mounted ? String(unit.value).padStart(2, '0') : '--'}
          </span>
          <span className="text-[10px] uppercase tracking-[0.2em] text-muted-foreground sm:text-xs">
            {unit.label}
          </span>
        </motion.div>
      ))}
    </div>
  )
}
