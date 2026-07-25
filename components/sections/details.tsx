'use client'

import { useRef } from 'react'
import { motion, useScroll, useSpring, useTransform, type MotionValue } from 'motion/react'
import { CalendarDays, Clock3, Hourglass, MapPin } from 'lucide-react'
import { ScrambleText } from '@/components/text/scramble-text'
import { EVENT } from '@/lib/site-data'

const READOUTS = [
  { icon: CalendarDays, label: 'DATE', value: EVENT.date, range: [0.35, 0.5] },
  { icon: Clock3, label: 'TIME', value: EVENT.time, range: [0.42, 0.57] },
  { icon: MapPin, label: 'VENUE', value: EVENT.venue, range: [0.49, 0.64] },
  { icon: Hourglass, label: 'DURATION', value: EVENT.duration, range: [0.56, 0.71] },
]

function HudReadout({
  progress,
  icon: Icon,
  label,
  value,
  range,
}: {
  progress: MotionValue<number>
  icon: React.ComponentType<{ className?: string }>
  label: string
  value: string
  range: number[]
}) {
  const opacity = useTransform(progress, range, [0, 1])
  const x = useTransform(progress, range, [48, 0])
  const blur = useTransform(progress, range, ['blur(8px)', 'blur(0px)'])

  return (
    <motion.li
      style={{ opacity, x, filter: blur }}
      className="glass-deep flex items-center gap-4 rounded-2xl px-5 py-4"
    >
      <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border border-accent/25 text-accent">
        <Icon className="h-4 w-4" />
      </span>
      <div className="min-w-0">
        <span className="font-mono text-[10px] uppercase tracking-[0.35em] text-accent/70">
          {label}
        </span>
        <p className="truncate text-base font-medium sm:text-lg">
          <ScrambleText text={value} />
        </p>
      </div>
    </motion.li>
  )
}

/**
 * Pinned "mission briefing" — the date assembles out of deep space as
 * you scroll, then HUD readouts decode in one by one.
 */
export function Details() {
  const ref = useRef<HTMLElement>(null)
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ['start start', 'end end'],
  })
  const progress = useSpring(scrollYProgress, { stiffness: 90, damping: 24 })

  // Giant date: flies in from depth, outline crossfades to filled glow
  const dateScale = useTransform(progress, [0, 0.4], [1.6, 1])
  const dateY = useTransform(progress, [0, 0.4], ['12%', '0%'])
  const outlineOpacity = useTransform(progress, [0, 0.28, 0.45], [0.5, 1, 0])
  const fillOpacity = useTransform(progress, [0.3, 0.48], [0, 1])
  const eyebrowOpacity = useTransform(progress, [0.05, 0.2], [0, 1])
  const ringRotate = useTransform(progress, [0, 1], [0, 160])
  const ringOpacity = useTransform(progress, [0.05, 0.3], [0, 0.5])
  const scanY = useTransform(progress, [0.2, 0.9], ['-10%', '110%'])
  const scanOpacity = useTransform(progress, [0.2, 0.3, 0.8, 0.9], [0, 1, 1, 0])
  const footerOpacity = useTransform(progress, [0.7, 0.85], [0, 1])

  return (
    <section id="details" ref={ref} className="relative h-[260vh]">
      <div className="sticky top-0 flex h-screen items-center overflow-hidden">
        {/* Orbital ring driven by scroll */}
        <motion.div
          aria-hidden
          style={{ rotate: ringRotate, opacity: ringOpacity }}
          className="pointer-events-none absolute left-1/2 top-1/2 h-[130vmin] w-[130vmin] -translate-x-1/2 -translate-y-1/2 rounded-full border border-dashed border-accent/20"
        />
        <motion.div
          aria-hidden
          style={{ rotate: useTransform(ringRotate, (v) => -v * 0.6), opacity: ringOpacity }}
          className="pointer-events-none absolute left-1/2 top-1/2 h-[95vmin] w-[95vmin] -translate-x-1/2 -translate-y-1/2 rounded-full border border-accent/10"
        />

        {/* Scanning beam */}
        <motion.div
          aria-hidden
          style={{ top: scanY, opacity: scanOpacity }}
          className="pointer-events-none absolute left-0 h-px w-full bg-gradient-to-r from-transparent via-accent/50 to-transparent shadow-[0_0_20px_1px_oklch(0.85_0.13_195/40%)]"
        />

        <div className="relative z-10 mx-auto grid w-full max-w-6xl grid-cols-1 items-center gap-10 px-5 lg:grid-cols-[1.2fr_1fr] lg:gap-6">
          {/* Left — giant assembling date */}
          <div className="text-center lg:text-left">
            <motion.span
              style={{ opacity: eyebrowOpacity }}
              className="font-mono text-xs uppercase tracking-[0.4em] text-accent/80"
            >
              [ Mission Briefing ]
            </motion.span>

            <motion.div
              style={{ scale: dateScale, y: dateY }}
              className="relative mt-4 select-none leading-[0.85]"
            >
              {/* Outline layer */}
              <motion.p
                aria-hidden
                style={{ opacity: outlineOpacity }}
                className="text-outline whitespace-nowrap text-[22vw] font-bold tracking-tighter lg:text-[11rem]"
              >
                AUG 12
              </motion.p>
              {/* Filled glow layer */}
              <motion.p
                style={{ opacity: fillOpacity }}
                className="gradient-text text-glow absolute inset-0 whitespace-nowrap text-[22vw] font-bold tracking-tighter lg:text-[11rem]"
              >
                AUG 12
              </motion.p>
            </motion.div>

            <motion.p
              style={{ opacity: fillOpacity }}
              className="mt-4 font-mono text-sm uppercase tracking-[0.3em] text-muted-foreground"
            >
              2026 — {EVENT.time}
            </motion.p>
          </div>

          {/* Right — HUD readouts decode in sequence */}
          <ul className="flex flex-col gap-3">
            {READOUTS.map((r) => (
              <HudReadout key={r.label} progress={progress} {...r} />
            ))}
            <motion.li
              style={{ opacity: footerOpacity }}
              className="mt-2 text-center font-mono text-[10px] uppercase tracking-[0.35em] text-muted-foreground/60 lg:text-left"
            >
              All systems nominal — see you on campus
            </motion.li>
          </ul>
        </div>
      </div>
    </section>
  )
}
