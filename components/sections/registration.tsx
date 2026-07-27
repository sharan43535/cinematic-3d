'use client'

import { motion } from 'motion/react'
import { ArrowRight, FileDown } from 'lucide-react'
import { staggerContainer, staggerItem } from '@/components/reveal'
import { SectionHeader } from '@/components/section-header'

import { PRIZES, REGISTRATION } from '@/lib/site-data'

export function Registration() {
  return (
    <section id="registration" className="relative py-24">
      <div className="mx-auto max-w-6xl px-5">
        <SectionHeader
          eyebrow="Join the Ideathon"
          title="Registration Information"
          description="Grab your team and submit your project idea or abstract to get shortlisted."
        />

        <motion.div
          variants={staggerContainer}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, margin: '-80px' }}
          className="mx-auto mt-14 grid max-w-4xl grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4"
        >
          {REGISTRATION.map((item) => (
            <motion.div
              key={item.label}
              variants={staggerItem}
              className="glass flex flex-col items-center gap-3 rounded-3xl p-7 text-center"
            >
              <span className="text-xs uppercase tracking-[0.2em] text-muted-foreground">
                {item.label}
              </span>
              {item.badge ? (
                <span className="relative inline-flex items-center gap-2 rounded-full border border-border px-4 py-1.5 text-base font-medium">
                  <span
                    aria-hidden
                    className="absolute inset-0 rounded-full opacity-60"
                    style={{
                      boxShadow: '0 0 20px 2px rgba(255,255,255,0.35)',
                      animation: 'soft-pulse 2.4s ease-in-out infinite',
                    }}
                  />
                  <span className="relative flex h-2 w-2 rounded-full bg-foreground" />
                  <span className="relative">{item.value}</span>
                </span>
              ) : (
                <span className="text-xl font-medium">{item.value}</span>
              )}
            </motion.div>
          ))}
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
          className="glass mx-auto mt-8 flex max-w-2xl flex-col gap-4 rounded-3xl p-7 text-center"
        >
          <div className="flex flex-wrap items-center justify-center gap-x-6 gap-y-2">
            {PRIZES.map((p) => (
              <div key={p.place} className="flex flex-col items-center">
                <span className="text-xs uppercase tracking-[0.2em] text-muted-foreground">
                  {p.place}
                </span>
                <span className="text-lg font-medium">{p.amount}</span>
              </div>
            ))}
          </div>
          <p className="text-pretty text-sm leading-relaxed text-muted-foreground">
            Registration is free — submit your project idea or abstract to get shortlisted. Only
            shortlisted teams pay ₹100 to confirm their spot.
          </p>
        </motion.div>

        <div className="mt-10 flex flex-wrap items-center justify-center gap-3">
          <motion.a
            href="https://docs.google.com/forms/d/e/1FAIpQLScaOe6OQ4MqFhjX3qqzBc-zvo-ED92wAQ7DkKUQqAftpei_fQ/viewform?usp=publish-editor"
            target="_blank"
            rel="noopener noreferrer"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
            className="group flex items-center gap-2 rounded-full bg-foreground px-7 py-3.5 text-sm font-medium text-background transition-transform hover:scale-[1.03] active:scale-95"
          >
            Register Your Team
            <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
          </motion.a>
          <motion.a
            href="/downloads/IDEATHON%20PPT%20UPDATED.pptx"
            download
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1], delay: 0.05 }}
            className="group flex items-center gap-2 rounded-full glass px-7 py-3.5 text-sm font-medium transition-colors hover:bg-glass"
          >
            Download PPT Template
            <FileDown className="h-4 w-4 transition-transform group-hover:translate-y-0.5" />
          </motion.a>
        </div>
      </div>
    </section>
  )
}
