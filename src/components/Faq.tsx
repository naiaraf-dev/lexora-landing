'use client'

import { useId, useState } from 'react'
import { motion } from 'motion/react'
import { ChevronDown } from 'lucide-react'
import { faq } from '@/lib/data'
import { useMovimientoReducido } from '@/lib/useCiclo'
import { Reveal, SectionHeader } from './ui'

export function Faq() {
  // una abierta a la vez; la primera, abierta por defecto (null = todas cerradas)
  const [abierta, setAbierta] = useState<number | null>(0)
  const reducido = useMovimientoReducido()
  const base = useId()

  return (
    <section id="faq" className="relative px-4 py-24 sm:py-32">
      <div className="mx-auto grid max-w-6xl gap-10 2xl:max-w-7xl lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] lg:gap-16">
        {/* título fijo al costado solo con la condición de efectos de scroll (variante `fijo`) */}
        <div className="fijo:sticky fijo:top-28 self-start">
          <SectionHeader
            eyebrow="Preguntas"
            title={faq.titulo}
            text={
              <>
                {faq.bajada.texto}{' '}
                <a href={faq.bajada.href} className="text-brand-300 underline decoration-brand-400/40 underline-offset-4 transition hover:text-white hover:decoration-white/60">
                  {faq.bajada.enlace}
                </a>
              </>
            }
          />
        </div>

        <Reveal className="divide-y divide-white/10 self-start rounded-2xl border border-white/10 bg-ink-850/60">
          {faq.preguntas.map((p, i) => {
            const abiertaEsta = abierta === i
            const idBoton = `${base}-p${i}`
            const idPanel = `${base}-r${i}`
            return (
              <div key={p.pregunta}>
                <h3>
                  <button
                    id={idBoton}
                    type="button"
                    aria-expanded={abiertaEsta}
                    aria-controls={idPanel}
                    onClick={() => setAbierta(abiertaEsta ? null : i)}
                    className="flex w-full items-center justify-between gap-4 px-5 py-5 text-left font-display text-base font-medium text-white transition hover:text-brand-300 focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-brand-400 sm:px-6"
                  >
                    {p.pregunta}
                    <ChevronDown
                      aria-hidden="true"
                      className={`size-5 shrink-0 text-slate-500 transition-transform duration-300 motion-reduce:transition-none ${abiertaEsta ? 'rotate-180 text-brand-300' : ''}`}
                    />
                  </button>
                </h3>
                <motion.div
                  id={idPanel}
                  role="region"
                  aria-labelledby={idBoton}
                  inert={!abiertaEsta}
                  initial={false}
                  animate={{ height: abiertaEsta ? 'auto' : 0, opacity: abiertaEsta ? 1 : 0 }}
                  transition={reducido ? { duration: 0 } : { duration: 0.32, ease: [0.22, 1, 0.36, 1] }}
                  className="overflow-hidden"
                >
                  <p className="px-5 pb-5 text-sm leading-relaxed text-slate-400 sm:px-6 sm:text-[0.95rem]">{p.respuesta}</p>
                </motion.div>
              </div>
            )
          })}
        </Reveal>
      </div>
    </section>
  )
}
