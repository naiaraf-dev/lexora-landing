'use client'

import { motion, useScroll, useTransform } from 'motion/react'
import { useRef } from 'react'
import { ArrowRight, Bot, Layers, Play, ShieldCheck } from 'lucide-react'
import { BrowserFrame } from './ui'
import { demos } from '@/lib/data'

const chips = [
  { icono: Layers, texto: 'Expediente agrupado en su causa', pos: 'left-[-1.5rem] top-[18%]', delay: 0.9 },
  { icono: Bot, texto: 'Litis respondió con 3 enlaces', pos: 'right-[-1.5rem] top-[42%]', delay: 1.1 },
  { icono: ShieldCheck, texto: 'Edición de expediente en el log', pos: 'left-[8%] bottom-[-1.25rem]', delay: 1.3 },
]

export function Hero({ onPlay }: { onPlay: (id: string) => void }) {
  const ref = useRef<HTMLElement>(null)
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end start'] })
  const rotate = useTransform(scrollYProgress, [0, 1], [14, 0])
  const scale = useTransform(scrollYProgress, [0, 1], [0.96, 1.02])
  const d = demos[0]

  return (
    <section ref={ref} id="inicio" className="relative overflow-hidden px-4 pb-24 pt-36 sm:pt-44">
      {/* fondo */}
      <div className="pointer-events-none absolute inset-0 -z-10">
        <div className="bg-grid absolute inset-0 [mask-image:radial-gradient(ellipse_70%_60%_at_50%_0%,black,transparent)]" />
        <div className="absolute left-1/2 top-[-10%] h-[38rem] w-[60rem] -translate-x-1/2 rounded-full bg-brand-600/30 blur-[120px]" />
        <div className="absolute right-[-10%] top-[30%] h-80 w-80 rounded-full bg-sky-500/10 blur-[100px]" />
      </div>

      <div className="mx-auto max-w-6xl 2xl:max-w-7xl text-center">
        <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }}>
          <span className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 py-1 pl-1 pr-3 text-xs text-slate-300 backdrop-blur">
            <span className="rounded-full bg-brand-500 px-2 py-0.5 font-semibold text-white">Nuevo</span>
            Litis, el asistente con IA de tu estudio
          </span>
        </motion.div>

        <motion.h1
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
          className="mx-auto mt-7 max-w-4xl font-display text-[2.6rem] font-semibold leading-[1.04] tracking-tight text-white sm:text-6xl lg:text-7xl"
        >
          La causa completa,{' '}
          <span className="bg-gradient-to-r from-brand-300 via-white to-brand-300 bg-clip-text text-transparent">en un solo lugar.</span>
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="mx-auto mt-6 max-w-2xl text-lg leading-relaxed text-slate-400"
        >
          Lexora es el sistema de gestión de expedientes que reúne clientes, causas, documentos, estados, previsiones y pagos de
          sentencia. Los sistemas judiciales te dicen qué pasó en el juzgado; Lexora te dice qué pasa con tu causa.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.3 }}
          className="mt-9 flex flex-col items-center justify-center gap-3 sm:flex-row"
        >
          <a
            href="#demos"
            className="group inline-flex h-12 items-center gap-2 rounded-xl bg-brand-500 px-6 font-semibold text-white shadow-lg shadow-brand-500/30 transition hover:bg-brand-400"
          >
            <Play className="size-4 fill-current" />
            Ver el sistema en acción
          </a>
          <a
            href="#contacto"
            className="group inline-flex h-12 items-center gap-2 rounded-xl border border-white/15 px-6 font-semibold text-white transition hover:bg-white/5"
          >
            Pedí una demo privada
            <ArrowRight className="size-4 transition group-hover:translate-x-0.5" />
          </a>
        </motion.div>
      </div>

      <motion.div
        initial={{ opacity: 0, y: 60 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1, delay: 0.45, ease: [0.22, 1, 0.36, 1] }}
        className="relative mx-auto mt-16 max-w-5xl [perspective:1600px]"
      >
        <motion.div style={{ rotateX: rotate, scale }} className="relative origin-top">
          <button onClick={() => onPlay(d.id)} className="block w-full text-left" aria-label="Ampliar demo">
            <BrowserFrame src={d.video} poster={d.poster} label="Lexora · Gestión de expedientes" />
          </button>
          {chips.map((c) => (
            <motion.div
              key={c.texto}
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: c.delay, duration: 0.5 }}
              className={`absolute hidden xl:block ${c.pos}`}
            >
              <div className="flex animate-float items-center gap-2.5 rounded-xl border border-white/10 bg-ink-850/90 px-3.5 py-2.5 text-sm text-slate-200 shadow-xl shadow-black/40 backdrop-blur-xl">
                <span className="grid size-7 place-items-center rounded-lg bg-brand-500/20 text-brand-300">
                  <c.icono className="size-4" />
                </span>
                {c.texto}
              </div>
            </motion.div>
          ))}
        </motion.div>
        <p className="mt-6 text-center text-xs text-slate-500">Grabación real del sistema, con datos de ejemplo.</p>
      </motion.div>
    </section>
  )
}
