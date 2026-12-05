'use client'

import { useEffect, useRef, useState, useSyncExternalStore, type ReactNode } from 'react'
import {
  LayoutGroup,
  motion,
  useInView,
  useScroll,
  useTransform,
  type MotionValue,
  type Variants,
} from 'motion/react'
import { Bot, CalendarClock, Check, FileSpreadsheet, FileText, FolderOpen, Gavel, Landmark, Search, Wallet } from 'lucide-react'
import { comparacion, problema, propuesta } from '@/lib/data'
import { Logo, SectionHeader } from './ui'

const iconos = [Gavel, Landmark, FolderOpen, FileSpreadsheet]
const resuelto = [
  'Antecedentes y gestión propia de cada causa',
  'Siempre al día: refleja cómo trabaja el abogado',
  'Documentos en la nube, junto al expediente',
  'Seguimiento con estados, tareas y agenda',
]
const desorden = ['-rotate-3 translate-y-2', 'rotate-2 -translate-y-3', '-rotate-2 translate-y-4', 'rotate-3 -translate-y-1']

export function Problem() {
  const [unido, setUnido] = useState(false)
  const [tocado, setTocado] = useState(false)
  const ref = useRef<HTMLDivElement>(null)
  const inView = useInView(ref, { amount: 0.6 })

  // La primera vez que se ve la sección, se "ordena" sola
  useEffect(() => {
    if (!inView || tocado) return
    const t = setTimeout(() => setUnido(true), 1600)
    return () => clearTimeout(t)
  }, [inView, tocado])

  const elegir = (v: boolean) => {
    setTocado(true)
    setUnido(v)
  }

  return (
    <section className="relative px-4 py-24 sm:py-32">
      <div className="mx-auto max-w-6xl 2xl:max-w-7xl">
        <SectionHeader
          eyebrow="El problema"
          title="Hoy, una causa vive en cuatro lugares."
          text={
            <>
              Y cuando un colega necesita un escrito o un dato, <strong className="font-semibold text-white">empieza la búsqueda</strong>.
            </>
          }
        />

        <div className="mt-10 inline-flex rounded-xl border border-white/10 bg-white/5 p-1" role="tablist" aria-label="Comparar">
          {[
            { v: false, label: 'Hoy' },
            { v: true, label: 'Con Lexora' },
          ].map((o) => (
            <button
              key={o.label}
              role="tab"
              aria-selected={unido === o.v}
              onClick={() => elegir(o.v)}
              className={`relative h-10 rounded-lg px-5 text-sm font-medium transition ${unido === o.v ? 'text-ink-900' : 'text-slate-400 hover:text-white'}`}
            >
              {unido === o.v && (
                <motion.span layoutId="toggle-bg" className="absolute inset-0 rounded-lg bg-white" transition={{ type: 'spring', bounce: 0.2 }} />
              )}
              <span className="relative">{o.label}</span>
            </button>
          ))}
        </div>

        <div ref={ref} className="mt-8 min-h-[25rem]">
          <LayoutGroup>
            {!unido ? (
              <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
                {problema.map((p, i) => {
                  const Icono = iconos[i]
                  return (
                    <motion.div
                      layout
                      layoutId={`p-${i}`}
                      key={p.titulo}
                      className={`rounded-2xl border border-dashed border-white/15 bg-ink-850/60 p-6 transition-transform ${desorden[i]}`}
                    >
                      <Icono className="size-6 text-slate-500" />
                      <h3 className="mt-6 font-display text-lg font-semibold text-white">{p.titulo}</h3>
                      <p className="mt-2 text-sm leading-relaxed text-slate-400">{p.texto}</p>
                    </motion.div>
                  )
                })}
                <motion.p
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  className="flex items-center gap-2 text-sm text-slate-500 sm:col-span-2 lg:col-span-4"
                >
                  <Search className="size-4" /> Cuatro lugares, cuatro versiones de la misma causa.
                </motion.p>
              </div>
            ) : (
              <motion.div
                layout
                className="overflow-hidden rounded-3xl border border-brand-400/30 bg-gradient-to-b from-ink-800 to-ink-850 p-6 shadow-[0_0_80px_-20px_rgb(99_102_241/0.5)] sm:p-8"
              >
                <div className="flex items-center justify-between gap-4 border-b border-white/10 pb-5">
                  <Logo className="h-5" />
                  <span className="rounded-full bg-emerald-400/10 px-3 py-1 text-xs font-medium text-emerald-300">Una sola fuente de verdad</span>
                </div>
                <div className="mt-6 grid gap-3 sm:grid-cols-2">
                  {problema.map((p, i) => (
                    <motion.div
                      layout
                      layoutId={`p-${i}`}
                      key={p.titulo}
                      className="flex items-start gap-4 rounded-2xl border border-white/10 bg-white/[0.03] p-5"
                    >
                      <span className="mt-0.5 grid size-7 shrink-0 place-items-center rounded-full bg-brand-500 text-white">
                        <Check className="size-4" />
                      </span>
                      <div>
                        <p className="text-xs text-slate-500 line-through decoration-slate-600">{p.titulo}</p>
                        <p className="mt-1 font-medium text-white">{resuelto[i]}</p>
                      </div>
                    </motion.div>
                  ))}
                </div>
              </motion.div>
            )}
          </LayoutGroup>
        </div>
      </div>
    </section>
  )
}

/* ───────────────────────── Propuesta ───────────────────────── */

// Misma media query que la variante CSS `fijo` de globals.css: JS y CSS cambian juntos.
// (useReducedMotion de motion no reacciona a cambios de la preferencia; matchMedia sí.)
const MQ_FIJO = '(min-width: 1024px) and (pointer: fine) and (prefers-reduced-motion: no-preference)'
const suscribirMq = (cb: () => void) => {
  const mq = window.matchMedia(MQ_FIJO)
  mq.addEventListener('change', cb)
  return () => mq.removeEventListener('change', cb)
}

/** true solo con escena fija (lg, puntero fino, sin reduced-motion). En el servidor, false (versión estática). */
function useEscenaFija() {
  return useSyncExternalStore(
    suscribirMq,
    () => window.matchMedia(MQ_FIJO).matches,
    () => false,
  )
}

const SLATE_600 = '#475569'
const BLANCO = '#ffffff'
const BRAND_300 = '#a5b4fc'

type Palabra = { texto: string; destacada?: boolean }

function PalabraScroll({ p, progreso, rango }: { p: Palabra; progreso: MotionValue<number>; rango: [number, number] }) {
  const color = useTransform(progreso, rango, [SLATE_600, p.destacada ? BRAND_300 : BLANCO])
  return <motion.span style={{ color }}>{p.texto}</motion.span>
}

function Frase({
  palabras,
  desde,
  total,
  progreso,
  className,
  as: Tag = 'p',
}: {
  palabras: Palabra[]
  desde: number
  total: number
  progreso: MotionValue<number> | null
  className: string
  as?: 'p' | 'h2'
}) {
  // La revelación ocurre entre el 10% y el 75% del recorrido de la sección
  const [ini, fin] = [0.1, 0.75]
  const paso = (fin - ini) / total
  const nodos: ReactNode[] = []
  palabras.forEach((p, k) => {
    const i = desde + k
    if (k > 0) nodos.push(' ')
    nodos.push(
      progreso ? (
        <PalabraScroll key={i} p={p} progreso={progreso} rango={[ini + paso * i, ini + paso * (i + 1)]} />
      ) : (
        <span key={i} className={p.destacada ? 'text-brand-300' : 'text-white'}>
          {p.texto}
        </span>
      ),
    )
  })
  return <Tag className={`text-balance ${className}`}>{nodos}</Tag>
}

const separar = (t: string, destacada = false): Palabra[] => t.split(' ').map((texto) => ({ texto, destacada }))

function FraseRevelada({ fija }: { fija: boolean }) {
  const ref = useRef<HTMLDivElement>(null)
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start 0.6', 'end end'] })
  const bajada = useTransform(scrollYProgress, [0.72, 0.85], [0, 1])

  const f1 = separar(propuesta.frase1)
  const f2 = [...separar(propuesta.frase2), ...separar(propuesta.destacado, true)]
  const total = f1.length + f2.length
  const progreso = fija ? scrollYProgress : null

  return (
    // Sticky + 200vh por CSS (variante `fijo`), así no hay salto de layout al hidratar
    <div ref={ref} className="relative fijo:h-[200vh]">
      <div className="mx-auto flex max-w-6xl flex-col justify-center py-24 sm:py-32 2xl:max-w-7xl fijo:sticky fijo:top-0 fijo:h-screen fijo:py-0">
        <Frase
          palabras={f1}
          desde={0}
          total={total}
          progreso={progreso}
          className="max-w-3xl font-display text-2xl font-medium leading-snug tracking-tight sm:text-3xl lg:text-4xl"
        />
        <Frase
          as="h2"
          palabras={f2}
          desde={f1.length}
          total={total}
          progreso={progreso}
          className="mt-5 max-w-4xl font-display text-4xl font-semibold leading-[1.08] tracking-tight sm:text-5xl lg:text-6xl 2xl:text-7xl"
        />
        <motion.p style={fija ? { opacity: bajada } : undefined} className="mt-8 max-w-2xl text-pretty text-base leading-relaxed text-slate-400 sm:text-lg">
          {propuesta.bajada}
        </motion.p>
      </div>
    </div>
  )
}

function Etiqueta({ children }: { children: ReactNode }) {
  return (
    <span className="absolute -top-3 right-3 inline-flex animate-float items-center gap-1.5 rounded-full border border-brand-300/40 bg-brand-500 px-2.5 py-0.5 text-[11px] font-semibold tracking-wide text-white shadow-lg shadow-brand-600/40">
      <span className="size-1.5 rounded-full bg-white" />
      {children}
    </span>
  )
}

const bloque = 'relative rounded-2xl border border-white/10 bg-white/[0.03] p-4 bajo:p-3.5'
const rotulo = 'text-[11px] font-semibold uppercase tracking-widest text-slate-500'
const columna = 'flex flex-col gap-5 bajo:gap-4'

function Comparacion({ fija }: { fija: boolean }) {
  const { pjn, lexora: lx, etiquetas } = comparacion
  const avance = Math.round((lx.tareasCompletadas / lx.tareasTotales) * 100)

  // Escena fija: aparición escalonada. Mobile, tablet táctil y reduced-motion: un fade simple del conjunto.
  const contenedor: Variants = fija
    ? { oculto: { opacity: 1 }, visible: { opacity: 1, transition: { staggerChildren: 0.12, delayChildren: 0.2 } } }
    : { oculto: { opacity: 0 }, visible: { opacity: 1, transition: { duration: 0.6 } } }
  const item: Variants | undefined = fija
    ? { oculto: { opacity: 0, y: 16 }, visible: { opacity: 1, y: 0, transition: { duration: 0.55, ease: [0.22, 1, 0.36, 1] } } }
    : undefined

  return (
    <motion.div
      key={fija ? 'escalonado' : 'simple'}
      variants={contenedor}
      initial="oculto"
      whileInView="visible"
      viewport={{ once: true, amount: 0.2 }}
      className="mx-auto max-w-6xl pb-24 sm:pb-32 2xl:max-w-7xl"
    >
      <div className="grid items-center gap-10 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] lg:gap-10 xl:gap-12">
        {/* PJN / MEV: lo que pasó en el juzgado */}
        <motion.div variants={item} className="rounded-3xl border border-dashed border-white/15 bg-ink-900/40 p-5 sm:p-7 bajo:sm:p-6">
          <div className="flex items-center gap-2 text-sm font-medium text-slate-400">
            <Landmark className="size-4 shrink-0" />
            {pjn.titulo}
          </div>
          <p className="mt-4 text-sm text-slate-500">{comparacion.caratula}</p>
          <p className="mt-1 text-xs text-slate-600">{comparacion.expedienteJudicial}</p>
          <ol className="mt-6 border-l border-white/10 bajo:mt-4">
            {pjn.movimientos.map((m) => (
              <li key={m.fecha} className="relative py-3 pl-5 bajo:py-2.5">
                <span className="absolute -left-[3.5px] top-[1.15rem] size-1.5 rounded-full bg-slate-600 bajo:top-[1.05rem]" />
                <p className="text-xs tabular-nums text-slate-600">{m.fecha}</p>
                <p className="mt-0.5 text-sm text-slate-500">{m.texto}</p>
              </li>
            ))}
          </ol>
        </motion.div>

        {/* Lexora: qué pasa con tu causa */}
        <div className="relative">
          <div
            aria-hidden
            className="pointer-events-none absolute inset-x-4 inset-y-10 rounded-full bg-brand-500/30 blur-3xl sm:-inset-x-6"
          />
          <motion.div
            variants={item}
            className="relative rounded-3xl border border-brand-400/30 bg-gradient-to-b from-ink-800 to-ink-850 p-5 shadow-[0_30px_100px_-30px_rgb(99_102_241/0.6)] sm:p-7 bajo:sm:p-5"
          >
            <div className="flex flex-wrap items-center justify-between gap-x-4 gap-y-2">
              <span className="text-sm font-medium text-white">{lx.titulo}</span>
              <Logo className="h-4" />
            </div>
            <p className="mt-4 truncate text-sm text-slate-300 bajo:mt-3" title={comparacion.caratula}>
              {comparacion.caratula}
            </p>
            <p className="mt-1 text-xs tabular-nums text-slate-500">{lx.numero}</p>

            <div className="mt-6 grid gap-5 bajo:mt-5 bajo:gap-4 lg:grid-cols-2 lg:items-start">
              {/* Izquierda: estado + próxima tarea */}
              <div className={columna}>
                <motion.div variants={item} className={bloque}>
                  <Etiqueta>{etiquetas.organiza}</Etiqueta>
                  <p className={rotulo}>Estado actual:</p>
                  <p className="mt-1 text-base font-bold text-brand-300">{lx.estado}</p>
                  <div className="mt-3 flex items-center gap-3">
                    <div className="h-2 flex-1 overflow-hidden rounded-full bg-white/10">
                      <div className="h-2 rounded-full bg-brand-500" style={{ width: `${avance}%` }} />
                    </div>
                    <span className="shrink-0 text-xs tabular-nums text-slate-400">
                      {lx.tareasCompletadas} de {lx.tareasTotales} tareas
                    </span>
                  </div>
                  <dl className="mt-4 grid grid-cols-3 gap-2 text-center bajo:mt-3">
                    {[
                      { n: lx.resumen.cumplidas, t: 'Cumplidas', c: 'text-emerald-300' },
                      { n: lx.resumen.pendientes, t: 'Pendientes', c: 'text-amber-300' },
                      { n: lx.resumen.vencidas, t: 'Vencidas', c: 'text-rose-300' },
                    ].map((r) => (
                      <div key={r.t} className="rounded-lg bg-white/[0.04] px-1 py-2 bajo:py-1.5">
                        <dd className={`font-display text-lg font-semibold tabular-nums ${r.c}`}>{r.n}</dd>
                        <dt className="text-[10px] text-slate-500">{r.t}</dt>
                      </div>
                    ))}
                  </dl>
                </motion.div>

                <motion.div variants={item} className={bloque}>
                  <p className={rotulo}>Próxima tarea</p>
                  <div className="mt-2 flex items-start gap-3">
                    <CalendarClock className="mt-0.5 size-4 shrink-0 text-amber-300" />
                    <div className="min-w-0 flex-1">
                      <p className="text-sm font-medium text-white">{lx.proximaTarea.titulo}</p>
                      <div className="mt-1.5 flex flex-wrap items-center gap-x-2 gap-y-1">
                        <span className="text-xs text-slate-400">Vence {lx.proximaTarea.vence}</span>
                        <span className="rounded-md bg-amber-400/10 px-2 py-0.5 text-[11px] font-semibold text-amber-300">
                          {lx.proximaTarea.estado}
                        </span>
                      </div>
                    </div>
                  </div>
                </motion.div>
              </div>

              {/* Derecha: documentos + monto + Litis */}
              <div className={columna}>
                <motion.div variants={item} className={bloque}>
                  <Etiqueta>{etiquetas.centraliza}</Etiqueta>
                  <p className={rotulo}>Documentos</p>
                  <ul className="mt-3 space-y-2.5 bajo:mt-2 bajo:space-y-2">
                    {lx.documentos.map((d) => (
                      <li key={d.nombre} className="flex items-start gap-2.5">
                        <FileText className="mt-0.5 size-4 shrink-0 text-brand-300" />
                        <div className="min-w-0 flex-1">
                          <p className="truncate text-sm text-slate-200" title={d.nombre}>
                            {d.nombre}
                          </p>
                          <p className="mt-0.5 flex items-center gap-2 text-[11px] text-slate-500">
                            <span className="rounded bg-brand-400/10 px-1.5 font-medium text-brand-300">{d.tipo}</span>
                            <span className="tabular-nums">{d.fecha}</span>
                          </p>
                        </div>
                      </li>
                    ))}
                  </ul>
                </motion.div>

                <motion.div variants={item} className={bloque}>
                  <Etiqueta>{etiquetas.anticipa}</Etiqueta>
                  <div className="flex items-start gap-3">
                    <Wallet className="mt-0.5 size-4 shrink-0 text-emerald-300" />
                    <div className="min-w-0">
                      <p className={rotulo}>Monto previsto</p>
                      <p className="mt-1 font-display text-xl font-semibold tabular-nums text-white">{lx.prevision.montoPrevisto}</p>
                      <p className="mt-1 text-xs text-slate-400">Obligado al pago: {lx.prevision.obligado}</p>
                    </div>
                  </div>
                </motion.div>

                <motion.div variants={item} className="flex items-start gap-3 rounded-2xl border border-brand-400/20 bg-brand-500/10 p-4 bajo:p-3.5">
                  <span className="grid size-7 shrink-0 place-items-center rounded-full bg-brand-500 text-white">
                    <Bot className="size-4" />
                  </span>
                  <div className="min-w-0 text-sm">
                    <p className="text-slate-400">
                      <span className="font-medium text-brand-300">Litis</span> · {lx.litis.pregunta}
                    </p>
                    <p className="mt-1 text-white">{lx.litis.respuesta}</p>
                  </div>
                </motion.div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>

      <p className="mt-8 text-center text-xs text-slate-600 bajo:mt-6">{comparacion.nota}</p>
    </motion.div>
  )
}

export function Proposal() {
  const fija = useEscenaFija()
  return (
    <section className="relative overflow-x-clip border-y border-white/5 bg-ink-950 px-4">
      <div className="bg-grid pointer-events-none absolute inset-0 opacity-30 [mask-image:radial-gradient(ellipse_at_center,black,transparent_70%)]" />
      <div className="relative">
        <FraseRevelada fija={fija} />
        <Comparacion fija={fija} />
      </div>
    </section>
  )
}
