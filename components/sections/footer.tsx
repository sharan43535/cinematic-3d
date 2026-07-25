'use client'

import { motion } from 'motion/react'
import { ArrowRight, AtSign, Globe, Link2, Send } from 'lucide-react'
import { scrollToSection } from '@/components/smooth-scroll'
import { EVENT } from '@/lib/site-data'

const SOCIALS = [
  { icon: Globe, label: 'Website', href: '#' },
  { icon: AtSign, label: 'Email', href: '#' },
  { icon: Send, label: 'Telegram', href: '#' },
  { icon: Link2, label: 'Share', href: '#' },
]

export function Footer() {
  return (
    <footer className="relative overflow-hidden border-t border-border py-16">
      <div className="mx-auto max-w-6xl px-5">
        <motion.div
          initial={{ opacity: 0, y: 30, filter: 'blur(10px)' }}
          whileInView={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
          viewport={{ once: true, margin: '-60px' }}
          transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
          className="flex flex-col items-center gap-10 text-center"
        >
          <button
            onClick={() => scrollToSection('home')}
            className="flex items-center gap-3 text-xl font-semibold tracking-[0.25em]"
          >
            IMAGINE
            <span className="flex h-8 w-8 items-center justify-center rounded-md border border-border text-lg">
              X
            </span>
          </button>

          <p className="max-w-md text-pretty leading-relaxed text-muted-foreground">
            {EVENT.tagline}. Be part of the Ideathon that turns imagination into impact.
          </p>

          <button
            onClick={() => scrollToSection('registration')}
            className="group flex items-center gap-2 rounded-full bg-foreground px-7 py-3.5 text-sm font-medium text-background transition-transform hover:scale-[1.03] active:scale-95"
          >
            Register Now
            <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
          </button>

          <div className="flex items-center gap-3">
            {SOCIALS.map(({ icon: Icon, label, href }) => (
              <a
                key={label}
                href={href}
                aria-label={label}
                className="glass flex h-10 w-10 items-center justify-center rounded-full transition-transform hover:scale-110"
              >
                <Icon className="h-4 w-4" />
              </a>
            ))}
          </div>

          <div className="mt-4 w-full border-t border-border pt-6 text-xs text-muted-foreground">
            © {new Date().getFullYear()} IMAGINE X. All rights reserved.
          </div>
        </motion.div>
      </div>
    </footer>
  )
}
