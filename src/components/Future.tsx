'use client'

import { motion } from 'motion/react'
import { Check, Sparkles } from 'lucide-react'
import { planes, roadmap, vision } from '@/lib/data'
import { SectionHeader, trackSpotlight } from './ui'

export function Roadmap() {
  return (
    <section id="futuro" className="relative px-4 py-24 sm:py-32">
      <div className="mx-auto max-w-6xl 2xl:max-w-7xl">
        <SectionHeader
          eyebrow="Lo que viene"
          title="Un producto que sigue creciendo."
          text="Lexora ya cubre el ciclo completo de la causa. Esto es lo próximo en el camino."
        />

        <div className="relative mt-14">
          <div className="absolute left-0 right-0 top-5 hidden h-px bg-gradient-to-r from-brand-400/60 via-white/10 to-transparent lg:block" />
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {roadmap.map((r, i) => (
              <motion.div
                key={r.titulo}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: i * 0.1 }}
                className="relative"
              >
                <span className="relative z-10 grid size-10 place-items-center rounded-full border border-brand-400/40 bg-ink-900 text-brand-300">
                  <r.icono className="size-4" />
                </span>
                <h3 className="mt-5 font-display text-lg font-semibold text-white">{r.titulo}</h3>
                <p className="mt-1.5 text-sm leading-relaxed text-slate-400">{r.texto}</p>
              </motion.div>
            ))}
          </div>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          onMouseMove={trackSpotlight}
          className="spotlight relative mt-14 overflow-hidden rounded-3xl border border-brand-400/30 bg-gradient-to-br from-ink-800 via-ink-850 to-ink-900 p-8 sm:p-10"
        >
          <div className="absolute -right-20 -top-20 size-72 rounded-full bg-brand-500/25 blur-3xl" />
          <div className="relative flex flex-col gap-6 sm:flex-row sm:items-center">
            <span className="grid size-14 shrink-0 place-items-center rounded-2xl bg-brand-500 text-white shadow-lg shadow-brand-500/40">
              <vision.icono className="size-6" />
            </span>
            <div>
              <span className="inline-flex items-center gap-1.5 text-sm text-brand-300">
                <Sparkles className="size-4" /> Visión a mediano plazo
              </span>
              <h3 className="mt-1 font-display text-2xl font-semibold text-white">{vision.titulo}</h3>
              <p className="mt-2 max-w-2xl text-slate-400">{vision.texto}</p>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  )
}

export function Plans() {
  return (
    <section id="planes" className="relative px-4 py-24 sm:py-32">
      <div className="mx-auto max-w-6xl 2xl:max-w-7xl">
        <SectionHeader
          center
          eyebrow="Modelo de negocio"
          title="Una suscripción para cada forma de ejercer."
          text="Mensual o anual. La infraestructura en la nube, las actualizaciones y el resguardo de los datos ya están incluidos."
        />
        <div className="mx-auto mt-14 grid max-w-xl items-stretch gap-5 md:max-w-none md:grid-cols-3 md:gap-4 lg:gap-5">
          {planes.map((p, i) => (
            <motion.div
              key={p.nombre}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: i * 0.1 }}
              className={`relative flex flex-col rounded-3xl p-7 md:p-6 lg:p-7 ${
                p.destacado
                  ? 'bg-gradient-to-b from-brand-500 to-brand-600 text-white shadow-[0_30px_80px_-20px_rgb(99_102_241/0.6)] lg:-my-4 lg:py-11'
                  : 'border border-white/10 bg-ink-850/60'
              }`}
            >
              {p.destacado && <span className="mb-4 self-start rounded-full bg-white/15 px-3 py-1 text-xs font-medium">Recomendado para estudios</span>}
              <p className={`text-sm font-medium ${p.destacado ? 'text-white/80' : 'text-brand-300'}`}>{p.para}</p>
              <h3 className="mt-1 font-display text-2xl font-semibold text-white">{p.nombre}</h3>
              <p className={`mt-3 text-sm leading-relaxed ${p.destacado ? 'text-white/80' : 'text-slate-400'}`}>{p.texto}</p>
              <ul className="mt-7 flex-1 space-y-3 border-t border-white/10 pt-6">
                {p.incluye.map((x) => (
                  <li key={x} className="flex items-start gap-3 text-sm">
                    <Check className={`mt-0.5 size-4 shrink-0 ${p.destacado ? 'text-white' : 'text-brand-300'}`} />
                    <span className={p.destacado ? 'text-white' : 'text-slate-300'}>{x}</span>
                  </li>
                ))}
              </ul>
              <a
                href="#contacto"
                className={`mt-8 inline-flex h-11 items-center justify-center rounded-xl text-sm font-semibold transition ${
                  p.destacado ? 'bg-white text-brand-600 hover:bg-brand-300 hover:text-ink-900' : 'border border-white/15 text-white hover:bg-white/5'
                }`}
              >
                Consultar
              </a>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
