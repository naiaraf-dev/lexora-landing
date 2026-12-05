'use client'

import { AnimatePresence, motion } from 'motion/react'
import { Download, KeyRound } from 'lucide-react'
import { eventosLog, seguridad, type EventoLog } from '@/lib/data'
import { useCiclo } from '@/lib/useCiclo'
import { Reveal, SectionHeader, trackSpotlight } from './ui'

// mismos colores que las acciones en la pantalla del log de Lexora
const color: Record<EventoLog['accion'], string> = {
  Alta: 'bg-emerald-400/10 text-emerald-300',
  Edición: 'bg-brand-400/10 text-brand-300',
  Eliminación: 'bg-rose-400/10 text-rose-300',
}

const VISIBLES = 5
// eventosLog va del más nuevo al más viejo; la animación los hace entrar en orden cronológico
// (cada uno nuevo arriba) hasta llegar al más reciente, que es el estado final con reduced motion
const POSICIONES = eventosLog.length - VISIBLES + 1
const DUR_LOG = Array.from({ length: POSICIONES }, (_, k) => (k === POSICIONES - 1 ? 5200 : 2600))

function AuditLog() {
  const { ref, paso } = useCiclo<HTMLDivElement>(DUR_LOG, POSICIONES - 1)
  const desde = POSICIONES - 1 - paso
  const visibles = eventosLog.slice(desde, desde + VISIBLES)

  return (
    <div ref={ref} className="rounded-2xl border border-white/10 bg-ink-900/80 p-2 shadow-2xl shadow-black/40">
      <div className="flex items-center justify-between px-4 py-3">
        <div className="flex items-center gap-2">
          <span className="relative flex size-2">
            <span className="absolute inline-flex size-full animate-ping rounded-full bg-emerald-400 opacity-60 motion-reduce:animate-none" />
            <span className="relative inline-flex size-2 rounded-full bg-emerald-400" />
          </span>
          <span className="text-sm font-medium text-white">Log de seguridad</span>
        </div>
        <span className="inline-flex items-center gap-1.5 rounded-lg border border-white/10 px-2.5 py-1 text-xs text-slate-400">
          <Download className="size-3.5" /> Exportar a Excel
        </span>
      </div>
      <ul className="space-y-1.5">
        <AnimatePresence initial={false} mode="popLayout">
          {visibles.map((e) => (
            <motion.li
              key={e.fecha + e.hora + e.descripcion}
              layout
              initial={{ opacity: 0, y: -16, scale: 0.98 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, scale: 0.98 }}
              transition={{ duration: 0.45 }}
              className="grid grid-cols-[5.25rem_minmax(0,1fr)] items-center gap-3 rounded-xl bg-white/[0.03] px-3 py-3 sm:grid-cols-[5.5rem_minmax(0,1fr)_auto] sm:px-4"
            >
              <span className={`w-fit rounded-md px-2 py-0.5 text-[11px] font-semibold ${color[e.accion]}`}>{e.accion}</span>
              <div className="min-w-0">
                <p className="truncate text-sm text-white">{e.descripcion}</p>
                <p className="truncate text-xs text-slate-500">
                  {e.usuario} · {e.modulo} · IP {e.ip}
                </p>
              </div>
              <span className="hidden text-right text-xs leading-snug tabular-nums text-slate-500 sm:block">
                {e.fecha.slice(0, 5)}
                <br />
                {e.hora}
              </span>
            </motion.li>
          ))}
        </AnimatePresence>
      </ul>
      <p className="px-4 pb-2 pt-3 text-[11px] text-slate-600">Ejemplo ilustrativo con datos ficticios.</p>
    </div>
  )
}

export function Security() {
  return (
    <section id="seguridad" className="relative overflow-hidden border-y border-white/5 bg-ink-900 px-4 py-24 sm:py-32">
      <div className="bg-grid pointer-events-none absolute inset-0 opacity-50 [mask-image:radial-gradient(ellipse_at_center,black,transparent_70%)]" />
      <div className="relative mx-auto grid max-w-6xl 2xl:max-w-7xl items-center gap-14 lg:grid-cols-2">
        <div>
          <SectionHeader
            eyebrow="Confianza"
            title="Sin demo pública. Por diseño."
            text="Lexora guarda información amparada por el secreto profesional, así que no hay un usuario de prueba abierto a cualquiera. Las demos son privadas y guiadas: lo que ves en esta página son grabaciones del sistema real."
          />
          <div className="mt-10 space-y-3">
            {seguridad.map((s, i) => (
              <Reveal key={s.titulo} delay={i * 0.08}>
                <div
                  onMouseMove={trackSpotlight}
                  className="spotlight flex gap-4 rounded-2xl border border-white/10 bg-ink-850/70 p-5"
                >
                  <span className="grid size-11 shrink-0 place-items-center rounded-xl bg-brand-500/15 text-brand-300">
                    <s.icono className="size-5" />
                  </span>
                  <div>
                    <div className="flex flex-wrap items-center gap-2">
                      <h3 className="font-semibold text-white">{s.titulo}</h3>
                      {s.chip && <span className="rounded-full bg-amber-300/10 px-2 py-0.5 text-[11px] font-medium text-amber-200">{s.chip}</span>}
                    </div>
                    <p className="mt-1 text-sm leading-relaxed text-slate-400">{s.texto}</p>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>

        <Reveal delay={0.15}>
          <div className="relative">
            <div className="absolute -inset-10 -z-10 rounded-full bg-brand-600/20 blur-3xl" />
            <AuditLog />
            <div className="mt-5 flex items-center gap-3 rounded-2xl border border-brand-400/20 bg-brand-500/10 p-5">
              <KeyRound className="size-5 shrink-0 text-brand-300" />
              <p className="text-sm text-slate-300">
                <strong className="font-semibold text-white">El secreto profesional no se negocia.</strong> Lexora lo cuida por diseño.
              </p>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  )
}
