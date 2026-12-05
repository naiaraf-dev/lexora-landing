'use client'

import { useEffect, useState } from 'react'
import { AnimatePresence, motion } from 'motion/react'
import { Download, KeyRound } from 'lucide-react'
import { seguridad } from '@/lib/data'
import { Reveal, SectionHeader, trackSpotlight } from './ui'

type Evento = { quien: string; accion: string; objeto: string; tipo: 'alta' | 'cambio' | 'baja' | 'acceso' }

const eventos: Evento[] = [
  { quien: 'M. López', accion: 'Alta de expediente', objeto: 'EXP-1042/2026', tipo: 'alta' },
  { quien: 'J. Ruiz', accion: 'Subió documento', objeto: 'Sentencia de Cámara.pdf', tipo: 'alta' },
  { quien: 'M. López', accion: 'Cambio de estado', objeto: 'EXP-0987/2025', tipo: 'cambio' },
  { quien: 'A. Paz', accion: 'Inicio de sesión', objeto: 'Usuario autenticado', tipo: 'acceso' },
  { quien: 'J. Ruiz', accion: 'Registró pago', objeto: 'Previsión #318', tipo: 'cambio' },
  { quien: 'A. Paz', accion: 'Baja de tarea', objeto: 'Contestar traslado', tipo: 'baja' },
  { quien: 'M. López', accion: 'Editó cliente', objeto: 'Logística Pampa Sur', tipo: 'cambio' },
]

const color: Record<Evento['tipo'], string> = {
  alta: 'bg-emerald-400/10 text-emerald-300',
  cambio: 'bg-brand-400/10 text-brand-300',
  baja: 'bg-rose-400/10 text-rose-300',
  acceso: 'bg-sky-400/10 text-sky-300',
}
const etiqueta: Record<Evento['tipo'], string> = { alta: 'Alta', cambio: 'Cambio', baja: 'Baja', acceso: 'Acceso' }

const hora = (min: number) => (min <= 1 ? 'recién' : `hace ${min} min`)

function AuditLog() {
  const [inicio, setInicio] = useState(0)
  useEffect(() => {
    const t = setInterval(() => setInicio((i) => (i + 1) % eventos.length), 2600)
    return () => clearInterval(t)
  }, [])
  const visibles = Array.from({ length: 5 }, (_, k) => ({ ...eventos[(inicio + k) % eventos.length], key: inicio + k, min: k * 6 + 1 }))

  return (
    <div className="rounded-2xl border border-white/10 bg-ink-900/80 p-2 shadow-2xl shadow-black/40">
      <div className="flex items-center justify-between px-4 py-3">
        <div className="flex items-center gap-2">
          <span className="relative flex size-2">
            <span className="absolute inline-flex size-full animate-ping rounded-full bg-emerald-400 opacity-60" />
            <span className="relative inline-flex size-2 rounded-full bg-emerald-400" />
          </span>
          <span className="text-sm font-medium text-white">Log de seguridad</span>
        </div>
        <span className="inline-flex items-center gap-1.5 rounded-lg border border-white/10 px-2.5 py-1 text-xs text-slate-400">
          <Download className="size-3.5" /> Exportar
        </span>
      </div>
      <ul className="space-y-1.5">
        <AnimatePresence initial={false} mode="popLayout">
          {visibles.map((e) => (
            <motion.li
              key={e.key}
              layout
              initial={{ opacity: 0, y: -16, scale: 0.98 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, scale: 0.98 }}
              transition={{ duration: 0.45 }}
              className="grid grid-cols-[auto_minmax(0,1fr)_auto] items-center gap-3 rounded-xl bg-white/[0.03] px-4 py-3"
            >
              <span className={`rounded-md px-2 py-0.5 text-[11px] font-semibold ${color[e.tipo]}`}>{etiqueta[e.tipo]}</span>
              <div className="min-w-0">
                <p className="truncate text-sm text-white">{e.accion}</p>
                <p className="truncate text-xs text-slate-500">
                  {e.quien} · {e.objeto}
                </p>
              </div>
              <span className="text-xs tabular-nums text-slate-500">{hora(e.min)}</span>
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
