'use client'

import { motion } from 'motion/react'
import { Phone } from 'lucide-react'
import { staggerContainer, staggerItem } from '@/components/reveal'
import { SectionHeader } from '@/components/section-header'
import { COORDINATORS } from '@/lib/site-data'

export function Coordinators() {
  return (
    <section id="coordinators" className="relative py-24">
      <div className="mx-auto max-w-6xl px-5">
        <SectionHeader
          eyebrow="Reach out"
          title="Event Coordinators"
          description="Have a question? Our student coordinators are here to help you through it."
        />

        <motion.div
          variants={staggerContainer}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, margin: '-80px' }}
          className="mx-auto mt-14 grid max-w-3xl grid-cols-1 gap-4 sm:grid-cols-3"
        >
          {COORDINATORS.map((c) => (
            <motion.div
              key={c.name}
              variants={staggerItem}
              whileHover={{ y: -6 }}
              className="group relative overflow-hidden rounded-3xl"
            >
              {/* Animated border */}
              <div
                aria-hidden
                className="absolute inset-0 rounded-3xl border border-border transition-colors duration-500 group-hover:border-foreground/40"
              />
              <div className="glass relative flex flex-col gap-4 rounded-3xl p-6 transition-shadow duration-300 group-hover:shadow-[0_0_40px_-12px_rgba(255,255,255,0.25)]">
                <div className="flex h-12 w-12 items-center justify-center rounded-full border border-border text-lg font-medium">
                  {c.name.charAt(0)}
                </div>
                <div>
                  <h3 className="text-lg font-medium">{c.name}</h3>
                  <p className="text-xs uppercase tracking-[0.2em] text-muted-foreground">
                    {c.role}
                  </p>
                </div>
                <a
                  href={`tel:${c.phone.replace(/\s/g, '')}`}
                  className="flex items-center gap-2 text-sm text-muted-foreground transition-colors hover:text-foreground"
                >
                  <Phone className="h-3.5 w-3.5" />
                  {c.phone}
                </a>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  )
}
