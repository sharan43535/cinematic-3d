'use client'

import { useEffect, useState } from 'react'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { SmoothScroll } from '@/components/smooth-scroll'
import { LoadingScreen } from '@/components/loading-screen'
import { Navbar } from '@/components/navbar'
import { BackToTop } from '@/components/back-to-top'
import { Cosmos } from '@/components/three/cosmos'
import { Hero } from '@/components/sections/hero'
import { About } from '@/components/sections/about'
import { Statistics } from '@/components/sections/statistics'
import { Details } from '@/components/sections/details'
import { Registration } from '@/components/sections/registration'
import { Domains } from '@/components/sections/domains'
import { Coordinators } from '@/components/sections/coordinators'
import { Footer } from '@/components/sections/footer'

if (typeof window !== 'undefined') {
  gsap.registerPlugin(ScrollTrigger)
}

export default function Page() {
  const [loaded, setLoaded] = useState(false)

  useEffect(() => {
    if (!loaded) return

    const ctx = gsap.context(() => {
      // Pin the hero briefly and "zoom the camera" toward the robot
      // by scaling the robot container while fading the hero content.
      const robot = document.querySelector<HTMLElement>('[data-hero-robot]')
      const content = document.querySelector<HTMLElement>('[data-hero-content]')

      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: '#home',
          start: 'top top',
          end: '+=80%',
          pin: true,
          pinSpacing: true,
          scrub: 1,
        },
      })

      if (robot) {
        tl.to(robot, { scale: 1.35, y: -30, ease: 'power2.inOut' }, 0)
      }
      if (content) {
        tl.to(content, { opacity: 0, y: -40, filter: 'blur(8px)', ease: 'power2.inOut' }, 0)
      }
      tl.to('#home', { opacity: 0.35, ease: 'power1.in' }, 0.4)
    })

    // Ensure triggers measure correctly after mount
    const refresh = setTimeout(() => ScrollTrigger.refresh(), 300)

    return () => {
      clearTimeout(refresh)
      ctx.revert()
    }
  }, [loaded])

  return (
    <SmoothScroll>
      {!loaded && <LoadingScreen onComplete={() => setLoaded(true)} />}
      {loaded && <Cosmos />}
      <Navbar />
      <main className="relative z-10">
        <Hero />
        <About />
        <Statistics />
        <Details />
        <Registration />
        <Domains />
        <Coordinators />
        <Footer />
      </main>
      <BackToTop />
    </SmoothScroll>
  )
}
