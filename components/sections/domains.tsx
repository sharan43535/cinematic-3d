'use client'

import { motion } from 'motion/react'
import { Mail, Sparkles } from 'lucide-react'
import { SectionHeader } from '@/components/section-header'

export function Domains() {
  return (
    <section id="domains" className="relative py-24">
      <div className="mx-auto max-w-6xl px-5">
        <SectionHeader eyebrow="Tracks" title="Domains" />

        <div className="mt-14 flex justify-center">
          <motion.div
            initial={{ opacity: 0, y: 30, filter: 'blur(10px)' }}
            whileInView={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
            viewport={{ once: true, margin: '-80px' }}
            transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
            className="relative w-full max-w-lg"
          >
            <motion.div
              animate={{ y: [0, -10, 0] }}
              transition={{ duration: 6, ease: 'easeInOut', repeat: Infinity }}
              className="glass relative flex flex-col items-center gap-5 rounded-3xl p-10 text-center"
            >
              <div
                aria-hidden
                className="pointer-events-none absolute inset-0 rounded-3xl opacity-70"
                style={{
                  boxShadow: 'inset 0 0 60px -20px rgba(255,255,255,0.25)',
                }}
              />
              <div className="flex h-14 w-14 items-center justify-center rounded-2xl border border-border">
                <Sparkles className="h-6 w-6" />
              </div>
              <h3 className="text-2xl font-semibold tracking-tight">To Be Updated Soon</h3>
              <p className="flex items-center gap-2 text-sm text-muted-foreground">
                <Mail className="h-4 w-4" />
                Notifications will be sent via Email.
              </p>
            </motion.div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
