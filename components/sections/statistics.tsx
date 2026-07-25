'use client'

import { useRef } from 'react'
import { motion, useMotionValue, useSpring, useTransform } from 'motion/react'
import { CountUp } from '@/components/count-up'
import { LazyCanvas } from '@/components/three/lazy-canvas'
import { PrizePodium } from '@/components/three/prize-podium'
import { CharReveal } from '@/components/text/split-reveal'
import { STATS } from '@/lib/site-data'

const EASE = [0.16, 1, 0.3, 1] as const

function TiltStat({
  value,
  prefix,
  suffix,
  label,
  index,
}: {
  value: number
  prefix?: string
  suffix: string
  label: string
  index: number
}) {
  const ref = useRef<HTMLDivElement>(null)
  const mx = useMotionValue(0)
  const my = useMotionValue(0)
  const rx = useSpring(useTransform(my, [-0.5, 0.5], [10, -10]), {
    stiffness: 200,
    damping: 18,
  })
  const ry = useSpring(useTransform(mx, [-0.5, 0.5], [-10, 10]), {
    stiffness: 200,
    damping: 18,
  })

  const onMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = ref.current?.getBoundingClientRect()
    if (!rect) return
    mx.set((e.clientX - rect.left) / rect.width - 0.5)
    my.set((e.clientY - rect.top) / rect.height - 0.5)
  }

  const reset = () => {
    mx.set(0)
    my.set(0)
  }

  return (
    <motion.div
      ref={ref}
      onMouseMove={onMove}
      onMouseLeave={reset}
      initial={{ opacity: 0, y: 60, rotateX: -18 }}
      whileInView={{ opacity: 1, y: 0, rotateX: 0 }}
      viewport={{ once: true, margin: '-80px' }}
      transition={{ duration: 1, ease: EASE, delay: index * 0.1 }}
      style={{ rotateX: rx, rotateY: ry, transformPerspective: 900 }}
      className="glass-deep group relative flex flex-col items-center justify-center gap-2 rounded-3xl p-8 text-center transition-shadow duration-300 hover:shadow-[0_0_50px_-8px_oklch(0.85_0.13_195/30%)]"
    >
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 rounded-3xl opacity-0 transition-opacity duration-300 group-hover:opacity-100"
        style={{
          background:
            'radial-gradient(circle at 50% 0%, oklch(0.85 0.13 195 / 14%), transparent 70%)',
        }}
      />
      <span className="relative text-5xl font-semibold tracking-tight sm:text-6xl">
        <CountUp value={value} prefix={prefix} suffix={suffix} />
      </span>
      <span className="relative text-sm uppercase tracking-[0.2em] text-muted-foreground">
        {label}
      </span>
    </motion.div>
  )
}

export function Statistics() {
  return (
    <section id="statistics" className="relative overflow-hidden py-24">
      {/* Giant background word */}
      <div
        aria-hidden
        className="pointer-events-none absolute left-1/2 top-10 -translate-x-1/2 select-none whitespace-nowrap text-[16vw] font-bold leading-none tracking-tighter text-outline opacity-40"
      >
        REWARDS
      </div>

      <div className="relative mx-auto max-w-6xl px-5">
        <div className="flex flex-col items-center text-center">
          <motion.span
            initial={{ opacity: 0, scale: 1.4, filter: 'blur(6px)' }}
            whileInView={{ opacity: 1, scale: 1, filter: 'blur(0px)' }}
            viewport={{ once: true, margin: '-80px' }}
            transition={{ duration: 0.9, ease: EASE }}
            className="text-xs uppercase tracking-[0.3em] text-accent/80"
          >
            Rewards
          </motion.span>
          <h2 className="mt-3 text-4xl font-semibold tracking-tight text-balance sm:text-5xl">
            <CharReveal text="Prizes" stagger={0.06} />
          </h2>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-80px' }}
            transition={{ duration: 0.9, ease: EASE, delay: 0.25 }}
            className="mt-4 max-w-xl text-pretty leading-relaxed text-muted-foreground"
          >
            Cash prizes for the top 3 teams, plus an e-certificate for every
            participant.
          </motion.p>
        </div>

        {/* Interactive 3D prize podium */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-60px' }}
          transition={{ duration: 1.1, ease: EASE }}
          className="relative mt-8"
        >
          <LazyCanvas className="h-[380px] w-full sm:h-[460px]">
            <PrizePodium />
          </LazyCanvas>
          <p className="mt-2 text-center font-mono text-[10px] uppercase tracking-[0.3em] text-muted-foreground/60">
            Move your cursor to orbit the podium
          </p>
        </motion.div>

        <div className="mt-12 grid grid-cols-2 gap-4 lg:grid-cols-4">
          {STATS.map((stat, i) => (
            <TiltStat key={stat.label} index={i} {...stat} />
          ))}
        </div>
      </div>
    </section>
  )
}
