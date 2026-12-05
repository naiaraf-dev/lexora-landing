'use client'

import { useCallback, useState } from 'react'
import { motion, useScroll, useSpring } from 'motion/react'
import { demos } from '@/lib/data'
import { Nav } from './Nav'
import { Hero } from './Hero'
import { Problem, Proposal } from './Problem'
import { DemoTour } from './DemoTour'
import { Modules } from './Modules'
import { Security } from './Security'
import { Plans, Roadmap } from './Future'
import { Contact } from './Contact'
import { Footer } from './Footer'
import { VideoModal } from './VideoModal'

export function Landing() {
  const [modal, setModal] = useState<string | null>(null)
  const [activo, setActivo] = useState(0)
  const { scrollYProgress } = useScroll()
  const barra = useSpring(scrollYProgress, { stiffness: 120, damping: 30 })

  const cerrar = useCallback(() => setModal(null), [])

  // Desde una tarjeta de módulo: salta al recorrido en la demo correspondiente
  const irADemo = (id: string) => {
    const i = demos.findIndex((d) => d.id === id)
    if (i >= 0) setActivo(i)
    document.getElementById('demos')?.scrollIntoView({ behavior: 'smooth' })
  }

  return (
    <>
      <motion.div style={{ scaleX: barra }} className="fixed inset-x-0 top-0 z-[60] h-0.5 origin-left bg-gradient-to-r from-brand-400 to-brand-300" />
      <Nav />
      <main>
        <Hero onPlay={setModal} />
        <Problem />
        <Proposal />
        <DemoTour onPlay={setModal} active={activo} setActive={setActivo} />
        <Modules onDemo={irADemo} />
        <Security />
        <Roadmap />
        <Plans />
        <Contact />
      </main>
      <Footer />
      <VideoModal id={modal} onClose={cerrar} />
    </>
  )
}
