'use client'

import { motion } from 'motion/react'
import { ArrowDown, ArrowUpRight } from 'lucide-react'
import { modulos } from '@/lib/data'
import { SectionHeader, trackSpotlight } from './ui'
import { ModuloAnim } from './ModuloAnim'

export function Modules({ onDemo }: { onDemo: (id: string) => void }) {
  return (
    <section id="modulos" className="relative px-4 py-24 sm:py-32">
      <div className="mx-auto max-w-6xl 2xl:max-w-7xl">
        <SectionHeader
          eyebrow="Módulos"
          title="Todo lo que necesita un estudio, conectado."
          text="Cada módulo comparte la misma causa: lo que cargás en uno aparece en los demás. Tocá una tarjeta para ver su demo."
        />

        <div className="mt-12 grid gap-4 sm:auto-rows-fr sm:grid-cols-2 lg:grid-cols-3">
          {modulos.map((m, i) => {
            const Comp = m.demo ? motion.button : motion.div
            return (
              <Comp
                key={m.titulo}
                {...(m.demo ? { onClick: () => onDemo(m.demo!), type: 'button' as const } : {})}
                onMouseMove={trackSpotlight}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-60px' }}
                transition={{ duration: 0.6, delay: (i % 3) * 0.08 }}
                className={`spotlight group flex flex-col rounded-2xl border border-white/10 bg-ink-850/60 p-6 text-left transition hover:border-brand-400/40 ${
                  m.grande ? 'sm:col-span-2' : ''
                } ${m.demo ? 'cursor-pointer' : ''}`}
              >
                {m.anim ? (
                  <ModuloAnim tipo={m.anim} />
                ) : (
                  <span className="grid size-11 place-items-center rounded-xl border border-brand-400/20 bg-brand-500/10 text-brand-300 transition duration-300 group-hover:border-brand-400/40 group-hover:bg-brand-500/20">
                    <m.icono className="size-5 transition-transform duration-300 ease-out group-hover:-translate-y-0.5 group-hover:-rotate-6 group-hover:scale-110 motion-reduce:transform-none" />
                  </span>
                )}
                <div className="mt-auto pt-6">
                  <div className="flex items-baseline justify-between gap-3">
                    <h3 className="font-display text-lg font-semibold text-white">{m.titulo}</h3>
                    {m.demo && (
                      <span className="inline-flex shrink-0 items-center gap-1 text-xs text-slate-500 transition group-hover:text-brand-300">
                        Ver demo <ArrowUpRight className="size-3.5" />
                      </span>
                    )}
                    {m.enlace && (
                      <a
                        href={m.enlace.href}
                        className="inline-flex shrink-0 items-center gap-1 rounded text-xs text-slate-400 underline decoration-white/20 underline-offset-4 transition hover:text-brand-300 hover:decoration-brand-300/60 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-400"
                      >
                        {m.enlace.texto} <ArrowDown className="size-3.5" aria-hidden="true" />
                      </a>
                    )}
                  </div>
                  <p className="mt-2 max-w-lg text-sm leading-relaxed text-slate-400">{m.texto}</p>
                </div>
              </Comp>
            )
          })}
        </div>
      </div>
    </section>
  )
}
