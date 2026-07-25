'use client'

import { useRef } from 'react'
import {
  motion,
  useMotionValue,
  useScroll,
  useSpring,
  useTransform,
} from 'motion/react'
import { SplineScene } from '@/components/spline-scene'
import { WordReveal } from '@/components/text/split-reveal'
import { EVENT, FEATURES, SPLINE_ABOUT } from '@/lib/site-data'

const EASE = [0.16, 1, 0.3, 1] as const

function FeatureNode({
  index,
  title,
  description,
}: {
  index: number
  title: string
  description: string
}) {
  return (
    <motion.li
      initial={{ opacity: 0, x: 56, filter: 'blur(8px)' }}
      whileInView={{ opacity: 1, x: 0, filter: 'blur(0px)' }}
      viewport={{ once: true, margin: '-100px' }}
      transition={{ duration: 0.9, ease: EASE, delay: index * 0.08 }}
      className="group relative pl-12"
    >
      {/* Node on the energy line */}
      <span
        aria-hidden
        className="absolute left-0 top-1.5 flex h-6 w-6 items-center justify-center"
      >
        <span className="absolute h-6 w-6 rounded-full border border-accent/30 transition-all duration-500 group-hover:scale-125 group-hover:border-accent/70" />
        <span className="h-1.5 w-1.5 rounded-full bg-accent shadow-[0_0_12px_2px_oklch(0.85_0.13_195/50%)]" />
      </span>

      <div className="glass-deep rounded-2xl p-5 transition-all duration-500 group-hover:-translate-y-1 group-hover:border-accent/25 group-hover:shadow-[0_8px_40px_-12px_oklch(0.85_0.13_195/25%)]">
        <div className="flex items-baseline gap-3">
          <span className="font-mono text-xs text-accent/70">
            {String(index + 1).padStart(2, '0')}
          </span>
          <h3 className="text-lg font-medium">{title}</h3>
        </div>
        <p className="mt-1.5 text-sm leading-relaxed text-muted-foreground">
          {description}
        </p>
      </div>
    </motion.li>
  )
}

export function About() {
  const ref = useRef<HTMLElement>(null)
  const listRef = useRef<HTMLUListElement>(null)
  const mx = useMotionValue(0)
  const my = useMotionValue(0)
  const sx = useSpring(mx, { stiffness: 120, damping: 20 })
  const sy = useSpring(my, { stiffness: 120, damping: 20 })
  const splineX = useTransform(sx, [-0.5, 0.5], [-18, 18])
  const splineY = useTransform(sy, [-0.5, 0.5], [-18, 18])

  // Energy line draws as you scroll through the features
  const { scrollYProgress } = useScroll({
    target: listRef,
    offset: ['start 80%', 'end 55%'],
  })
  const lineScale = useSpring(scrollYProgress, { stiffness: 90, damping: 24 })

  // Whole section drifts in with perspective
  const { scrollYProgress: sectionProgress } = useScroll({
    target: ref,
    offset: ['start end', 'start 20%'],
  })
  const sectionY = useTransform(sectionProgress, [0, 1], [80, 0])
  const sectionRotate = useTransform(sectionProgress, [0, 1], [4, 0])

  const onMove = (e: React.MouseEvent<HTMLElement>) => {
    const rect = ref.current?.getBoundingClientRect()
    if (!rect) return
    mx.set((e.clientX - rect.left) / rect.width - 0.5)
    my.set((e.clientY - rect.top) / rect.height - 0.5)
  }

  return (
    <section
      id="about"
      ref={ref}
      onMouseMove={onMove}
      className="relative flex min-h-screen items-center overflow-hidden py-24"
    >
      <motion.div
        style={{ y: sectionY, rotateX: sectionRotate, transformPerspective: 1200 }}
        className="mx-auto grid w-full max-w-6xl grid-cols-1 items-center gap-10 px-5 lg:grid-cols-2 lg:gap-6"
      >
        {/* Left — Spline with parallax, sticky on desktop */}
        <motion.div
          style={{ x: splineX, y: splineY }}
          className="relative order-2 h-[340px] w-full sm:h-[440px] lg:order-1 lg:sticky lg:top-24 lg:h-[560px]"
        >
          <div
            aria-hidden
            className="absolute left-1/2 top-1/2 h-2/3 w-2/3 -translate-x-1/2 -translate-y-1/2 rounded-full bg-accent-dim/10 blur-3xl"
          />
          <SplineScene scene={SPLINE_ABOUT} className="relative h-full w-full" />
        </motion.div>

        {/* Right — Content */}
        <div className="order-1 flex flex-col gap-10 lg:order-2">
          <div>
            <motion.span
              initial={{ opacity: 0, letterSpacing: '0.6em' }}
              whileInView={{ opacity: 1, letterSpacing: '0.3em' }}
              viewport={{ once: true, margin: '-80px' }}
              transition={{ duration: 1.1, ease: EASE }}
              className="inline-block text-xs uppercase text-accent/80"
            >
              About the event
            </motion.span>
            <h2 className="mt-3 text-4xl font-semibold leading-[1.05] tracking-tight text-balance sm:text-5xl">
              <WordReveal text="What is Imagine X?" />
            </h2>
            <motion.p
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-80px' }}
              transition={{ duration: 0.9, ease: EASE, delay: 0.3 }}
              className="mt-5 max-w-lg text-pretty leading-relaxed text-muted-foreground"
            >
              {EVENT.description} It&apos;s a space where curiosity meets execution —
              bringing together makers, thinkers, and mentors under one roof.
            </motion.p>
          </div>

          {/* Feature timeline connected by a scroll-drawn energy line */}
          <ul ref={listRef} className="relative flex flex-col gap-6">
            <span
              aria-hidden
              className="absolute bottom-3 left-[11px] top-3 w-px bg-border"
            />
            <motion.span
              aria-hidden
              style={{ scaleY: lineScale }}
              className="absolute bottom-3 left-[11px] top-3 w-px origin-top bg-gradient-to-b from-accent via-accent/70 to-transparent shadow-[0_0_12px_1px_oklch(0.85_0.13_195/40%)]"
            />
            {FEATURES.map((feature, i) => (
              <FeatureNode key={feature.title} index={i} {...feature} />
            ))}
          </ul>
        </div>
      </motion.div>
    </section>
  )
}
