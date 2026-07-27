'use client'

import { useRef } from 'react'
import { motion, useMotionValue, useSpring, useTransform } from 'motion/react'
import { ArrowRight, ChevronDown } from 'lucide-react'
import { Countdown } from '@/components/countdown'
import { Magnetic } from '@/components/experience/magnetic'
import { SplineScene } from '@/components/spline-scene'
import { scrollToSection } from '@/components/smooth-scroll'
import { CharReveal } from '@/components/text/split-reveal'
import { ScrambleText } from '@/components/text/scramble-text'
import { EVENT, SPLINE_HERO } from '@/lib/site-data'

const EASE = [0.16, 1, 0.3, 1] as const

export function Hero() {
  const ref = useRef<HTMLElement>(null)
  const mx = useMotionValue(0)
  const my = useMotionValue(0)
  const sx = useSpring(mx, { stiffness: 90, damping: 22 })
  const sy = useSpring(my, { stiffness: 90, damping: 22 })
  const robotX = useTransform(sx, [-0.5, 0.5], [-22, 22])
  const robotY = useTransform(sy, [-0.5, 0.5], [-14, 14])
  const glowX = useTransform(sx, [-0.5, 0.5], ['35%', '65%'])
  const glowY = useTransform(sy, [-0.5, 0.5], ['35%', '65%'])

  const onMove = (e: React.MouseEvent<HTMLElement>) => {
    const rect = ref.current?.getBoundingClientRect()
    if (!rect) return
    mx.set((e.clientX - rect.left) / rect.width - 0.5)
    my.set((e.clientY - rect.top) / rect.height - 0.5)
  }

  return (
    <section
      id="home"
      ref={ref}
      onMouseMove={onMove}
      className="relative flex min-h-screen items-center overflow-hidden pt-28 pb-16"
    >
      {/* Interactive light that follows the cursor */}
      <motion.div
        aria-hidden
        className="pointer-events-none absolute h-[90vh] w-[90vh] -translate-x-1/2 -translate-y-1/2 rounded-full opacity-[0.1]"
        style={{
          left: glowX,
          top: glowY,
          background:
            'radial-gradient(circle, oklch(0.85 0.13 195), transparent 60%)',
        }}
      />

      {/* Sweeping light beams */}
      <div aria-hidden className="pointer-events-none absolute inset-0 overflow-hidden">
        <div
          className="absolute top-0 h-full w-40 bg-gradient-to-b from-accent/8 via-accent/3 to-transparent"
          style={{ animation: 'beam-sweep 14s ease-in-out infinite' }}
        />
        <div
          className="absolute top-0 h-full w-24 bg-gradient-to-b from-foreground/6 via-foreground/2 to-transparent"
          style={{ animation: 'beam-sweep 19s ease-in-out 4s infinite' }}
        />
      </div>

      <div className="relative z-10 mx-auto grid w-full max-w-6xl grid-cols-1 items-center gap-8 px-5 lg:grid-cols-2 lg:gap-4">
        {/* Left */}
        <div data-hero-content className="flex flex-col items-start gap-6">
          <motion.p
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: EASE, delay: 0.4 }}
            className="mb-1 whitespace-nowrap text-sm font-semibold uppercase tracking-[0.15em] text-white text-glow sm:text-base"
          >
            DEPARTMENT OF ARTIFICIAL INTELLIGENCE AND DATA SCIENCE
          </motion.p>
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: EASE, delay: 0.5 }}
            className="glass flex items-center gap-2 rounded-full px-3.5 py-1.5"
          >
            <span className="relative flex h-2 w-2">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-accent opacity-60" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-accent" />
            </span>
            <span className="text-xs uppercase tracking-[0.2em] text-muted-foreground">
              Registration Open
            </span>
          </motion.div>

          <h1 className="text-6xl font-semibold leading-[0.95] tracking-tight text-balance sm:text-7xl xl:text-8xl">
            <CharReveal text="IMAGINE" delay={0.55} stagger={0.05} viewport={false} />{' '}
            <span className="gradient-text text-glow">
              <CharReveal text="X" delay={1} stagger={0.05} viewport={false} />
            </span>
          </h1>

          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.6, delay: 1.1 }}
            className="text-lg font-light tracking-tight text-muted-foreground"
          >
            <ScrambleText text={EVENT.tagline} startDelay={900} />
          </motion.p>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, ease: EASE, delay: 1.15 }}
            className="max-w-md text-pretty leading-relaxed text-muted-foreground"
          >
            {EVENT.description}
          </motion.p>

          <Countdown />

          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, ease: EASE, delay: 1.5 }}
            className="flex flex-wrap items-center gap-3"
          >
            <Magnetic>
              <button
                onClick={() => scrollToSection('registration')}
                className="group flex items-center gap-2 rounded-full bg-foreground px-6 py-3 text-sm font-medium text-background transition-shadow hover:shadow-[0_0_32px_-6px_oklch(0.85_0.13_195/60%)] active:scale-95"
              >
                Register Now
                <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
              </button>
            </Magnetic>
            <Magnetic>
              <button
                onClick={() => scrollToSection('about')}
                className="glass rounded-full px-6 py-3 text-sm font-medium transition-colors hover:border-accent/40"
              >
                Learn More
              </button>
            </Magnetic>
          </motion.div>
        </div>

        {/* Right — Spline robot with mouse parallax + grounding glow */}
        <motion.div
          data-hero-robot
          style={{ x: robotX, y: robotY }}
          className="relative h-[360px] w-full sm:h-[460px] lg:h-[600px]"
        >
          <div
            aria-hidden
            className="absolute bottom-6 left-1/2 h-10 w-3/4 -translate-x-1/2 rounded-[100%] bg-accent/15 blur-2xl"
          />
          <SplineScene scene={SPLINE_HERO} className="relative h-full w-full" />
        </motion.div>
      </div>

      {/* Scroll indicator */}
      <motion.button
        onClick={() => scrollToSection('about')}
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 2, duration: 1 }}
        className="absolute bottom-6 left-1/2 z-10 flex -translate-x-1/2 flex-col items-center gap-2 text-muted-foreground"
        aria-label="Scroll to about section"
      >
        <span className="text-[10px] uppercase tracking-[0.3em]">Scroll</span>
        <ChevronDown
          className="h-4 w-4"
          style={{ animation: 'soft-pulse 2s ease-in-out infinite' }}
        />
      </motion.button>
    </section>
  )
}
