'use client'

import { useState } from 'react'
import { motion, AnimatePresence } from 'motion/react'
import { ChevronDown } from 'lucide-react'
import { SectionHeader } from '@/components/section-header'
import { staggerContainer, staggerItem } from '@/components/reveal'

const FAQS = [
  {
    q: 'What is an Ideathon?',
    a: 'An Ideathon is a creative marathon where students form teams and brainstorm innovative solutions to real-world problems. Participants develop ideas, build prototypes, and pitch their concepts to a panel of judges — all within a single day.',
  },
  {
    q: 'Who can participate?',
    a: 'All students are welcome to participate. There are no restrictions on department or year of study. Bring your creativity and willingness to solve problems.',
  },
  {
    q: 'What is the team size?',
    a: 'Each team must have 2–4 members. We encourage interdisciplinary teams so you have diverse perspectives and skills.',
  },
  {
    q: 'Is there a registration fee?',
    a: 'Registration is completely free. Only teams shortlisted after the abstract submission round will need to pay a confirmation fee of ₹100 per team.',
  },
  {
    q: 'What should we bring on event day?',
    a: 'Bring your laptop, charger, any necessary hardware for prototypes, and a positive attitude. We will provide Wi-Fi, power outlets, and refreshments.',
  },
  {
    q: 'How will the teams be judged?',
    a: 'Judging is based on innovation, feasibility, impact, presentation quality, and how well the solution addresses the chosen problem statement.',
  },
  {
    q: 'Will there be mentorship?',
    a: 'Yes, experienced mentors and industry professionals will be available throughout the event to guide teams with their ideas and prototypes.',
  },
  {
    q: 'What are the prizes?',
    a: 'The top three teams win ₹2,000, ₹1,500, and ₹1,000 respectively. All shortlisted teams receive certificates of participation.',
  },
]

function FaqItem({ q, a }: { q: string; a: string }) {
  const [open, setOpen] = useState(false)

  return (
    <motion.div
      variants={staggerItem}
      className="glass cursor-pointer rounded-2xl px-6 py-4"
      onClick={() => setOpen(!open)}
    >
      <div className="flex items-center justify-between gap-4">
        <span className="text-sm font-medium">{q}</span>
        <motion.div
          animate={{ rotate: open ? 180 : 0 }}
          transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
          className="shrink-0"
        >
          <ChevronDown className="h-4 w-4 text-muted-foreground" />
        </motion.div>
      </div>
      <AnimatePresence initial={false}>
        {open && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
            className="overflow-hidden"
          >
            <p className="pt-3 text-sm leading-relaxed text-muted-foreground">{a}</p>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  )
}

export function Faq() {
  return (
    <section id="faq" className="relative py-24">
      <div className="mx-auto max-w-6xl px-5">
        <SectionHeader eyebrow="Got Questions?" title="Frequently Asked Questions" />

        <motion.div
          variants={staggerContainer}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, margin: '-80px' }}
          className="mx-auto mt-14 flex max-w-2xl flex-col gap-3"
        >
          {FAQS.map((item) => (
            <FaqItem key={item.q} q={item.q} a={item.a} />
          ))}
        </motion.div>
      </div>
    </section>
  )
}
