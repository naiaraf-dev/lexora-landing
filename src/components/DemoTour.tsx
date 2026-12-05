'use client'

import { useEffect, useRef, useState } from 'react'
import { AnimatePresence, motion } from 'motion/react'
import { ChevronLeft, ChevronRight, Maximize2 } from 'lucide-react'
import { demos } from '@/lib/data'
import { BrowserFrame, Reveal, SectionHeader } from './ui'

export function DemoTour({ onPlay, active, setActive }: { onPlay: (id: string) => void; active: number; setActive: (i: number) => void }) {
  const [progress, setProgress] = useState(0)
  const d = demos[active]
  const lista = useRef<HTMLOListElement>(null)

  // En mobile los pasos son una fila horizontal: mantener visible el activo
  useEffect(() => {
    const ol = lista.current
    const item = ol?.children[active] as HTMLElement | undefined
    if (ol && item && ol.scrollWidth > ol.clientWidth) {
      ol.scrollTo({ left: item.offsetLeft - 16, behavior: 'smooth' })
    }
  }, [active])

  const ir = (i: number) => {
    setProgress(0)
    setActive((i + demos.length) % demos.length)
  }

  return (
    <section id="demos" className="relative px-4 py-24 sm:py-32">
      <div className="pointer-events-none absolute inset-x-0 top-1/3 -z-10 mx-auto h-96 max-w-4xl rounded-full bg-brand-600/20 blur-[140px]" />
      <div className="mx-auto max-w-6xl 2xl:max-w-7xl">
        <SectionHeader
          eyebrow="Recorrido"
          title="Mejor que contarlo es mostrarlo."
          text="Seis grabaciones del sistema real, de punta a punta: desde el alta del cliente hasta el cobro de la sentencia y Litis. Elegí un paso o dejá que avance solo."
        />

        <div className="mt-12 grid gap-6 lg:grid-cols-[minmax(0,340px)_minmax(0,1fr)] lg:gap-8">
          {/* pasos */}
          <Reveal>
            <ol ref={lista} className="relative flex gap-2 overflow-x-auto pb-2 [scrollbar-width:none] md:grid md:grid-cols-3 md:overflow-visible md:pb-0 lg:flex lg:flex-col">
              {demos.map((demo, i) => {
                const on = i === active
                return (
                  <li key={demo.id} className="shrink-0 md:shrink">
                    <button
                      onClick={() => ir(i)}
                      aria-current={on}
                      className={`relative w-56 overflow-hidden rounded-xl border p-4 text-left transition md:w-full ${
                        on ? 'border-brand-400/40 bg-ink-800' : 'border-white/5 bg-white/[0.02] hover:border-white/15 hover:bg-white/[0.04]'
                      }`}
                    >
                      <div className="flex items-center gap-3">
                        <span
                          className={`grid size-8 shrink-0 place-items-center rounded-lg text-sm font-semibold ${
                            on ? 'bg-brand-500 text-white' : 'bg-white/5 text-slate-400'
                          }`}
                        >
                          {i + 1}
                        </span>
                        <span className={`font-medium ${on ? 'text-white' : 'text-slate-300'}`}>{demo.corto}</span>
                      </div>
                      {on && (
                        <span className="absolute inset-x-0 bottom-0 h-0.5 bg-white/5">
                          <span className="block h-full bg-brand-400 transition-[width] duration-200" style={{ width: `${progress * 100}%` }} />
                        </span>
                      )}
                    </button>
                  </li>
                )
              })}
            </ol>
          </Reveal>

          {/* video + detalle */}
          <Reveal delay={0.1}>
            <div className="group relative">
              <BrowserFrame
                key={d.id}
                src={d.video}
                poster={d.poster}
                label={`Lexora · ${d.corto}`}
                loop={false}
                onProgress={setProgress}
                onEnded={() => ir(active + 1)}
              />
              <button
                onClick={() => onPlay(d.id)}
                className="absolute right-4 top-14 inline-flex h-10 items-center gap-2 rounded-lg bg-ink-900/80 px-3 text-sm text-white opacity-100 backdrop-blur transition hover:bg-brand-500 sm:opacity-0 sm:group-hover:opacity-100 sm:focus:opacity-100"
              >
                <Maximize2 className="size-4" /> Ampliar
              </button>
            </div>

            <AnimatePresence mode="wait">
              <motion.div
                key={d.id}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.3 }}
                className="mt-6 flex flex-col gap-5 sm:flex-row sm:items-start sm:justify-between"
              >
                <div className="max-w-xl">
                  <p className="text-sm text-brand-300">
                    Demo {active + 1} de {demos.length}
                  </p>
                  <h3 className="mt-1 font-display text-xl font-semibold text-white sm:text-2xl">{d.titulo}</h3>
                  <p className="mt-3 leading-relaxed text-slate-400">{d.descripcion}</p>
                  <ul className="mt-4 flex flex-wrap gap-2">
                    {d.puntos.map((p) => (
                      <li key={p} className="rounded-full border border-white/10 px-3 py-1 text-xs text-slate-300">
                        {p}
                      </li>
                    ))}
                  </ul>
                </div>
                <div className="flex shrink-0 gap-2">
                  <button
                    onClick={() => ir(active - 1)}
                    aria-label="Demo anterior"
                    className="grid size-11 place-items-center rounded-xl border border-white/10 text-slate-300 transition hover:bg-white/5 hover:text-white"
                  >
                    <ChevronLeft className="size-5" />
                  </button>
                  <button
                    onClick={() => ir(active + 1)}
                    aria-label="Demo siguiente"
                    className="grid size-11 place-items-center rounded-xl bg-white text-ink-900 transition hover:bg-brand-300"
                  >
                    <ChevronRight className="size-5" />
                  </button>
                </div>
              </motion.div>
            </AnimatePresence>
          </Reveal>
        </div>
      </div>
    </section>
  )
}
