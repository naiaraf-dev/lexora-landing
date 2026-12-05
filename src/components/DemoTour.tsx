'use client'

import { useEffect, useLayoutEffect, useRef, useState } from 'react'
import { AnimatePresence, motion, useInView } from 'motion/react'
import { ChevronLeft, ChevronRight, Maximize2 } from 'lucide-react'
import { demos } from '@/lib/data'
import { useScrollFx } from '@/lib/useScrollFx'
import { BrowserChrome, BrowserFrame, Reveal, SectionHeader } from './ui'

type Props = { onPlay: (id: string) => void; active: number; setActive: (i: number) => void }

const idPaso = (i: number) => `demo-paso-${i}`

/** Lleva el paso i del recorrido fijo al centro del viewport (que es donde se decide el paso activo). */
export function irAPaso(i: number, behavior: ScrollBehavior = 'smooth') {
  const el = document.getElementById(idPaso(i))
  if (!el) return
  const r = el.getBoundingClientRect()
  window.scrollTo({ top: window.scrollY + r.top + r.height / 2 - window.innerHeight / 2, behavior })
}

export function DemoTour({ onPlay, active, setActive }: Props) {
  const fx = useScrollFx()
  const seccion = useRef<HTMLElement>(null)
  const enSeccion = useRef(false)

  // ¿El centro del viewport está dentro de la sección? (para el cambio de modo en vivo)
  // Orden del navegador en cada frame: resize → scroll → cambios de media query. El scroll que provoca
  // un resize ya ve el layout nuevo, así que se ignora: vale la última medición antes del cambio.
  useEffect(() => {
    let ultimoResize = -Infinity
    const medir = () => {
      if (performance.now() - ultimoResize < 300) return
      const r = seccion.current?.getBoundingClientRect()
      enSeccion.current = !!r && r.top < window.innerHeight / 2 && r.bottom > window.innerHeight / 2
    }
    const alResize = () => {
      ultimoResize = performance.now()
    }
    medir()
    window.addEventListener('scroll', medir, { passive: true })
    window.addEventListener('resize', alResize)
    return () => {
      window.removeEventListener('scroll', medir)
      window.removeEventListener('resize', alResize)
    }
  }, [])

  // Al cruzar 1024px (o cambiar puntero / reduced-motion) estando en la sección: conservar el paso activo.
  // Solo ante un cambio en vivo: el paso de false a true al hidratar no cuenta (si no, al recargar
  // en medio del recorrido saltaría). Ese ajuste ocurre antes del primer frame, así que `listo`
  // se activa un frame después de montar. Corre en layout effect: antes de que TourScroll mida
  // el paso activo, así `active` todavía es el del modo anterior.
  const fxPrevio = useRef(fx)
  const listo = useRef(false)
  useEffect(() => {
    const raf = requestAnimationFrame(() => {
      listo.current = true
    })
    return () => cancelAnimationFrame(raf)
  }, [])
  useLayoutEffect(() => {
    if (fxPrevio.current === fx) return
    fxPrevio.current = fx
    if (!listo.current || !enSeccion.current) return
    if (fx) irAPaso(active, 'instant')
    else seccion.current?.scrollIntoView({ block: 'start', behavior: 'instant' })
    // Solo reacciona al cambio de modo; `active` se lee con su valor actual
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [fx])

  return (
    <section ref={seccion} id="demos" className="relative px-4 py-24 sm:py-32">
      <div className="pointer-events-none absolute inset-x-0 top-1/3 -z-10 mx-auto h-96 max-w-4xl rounded-full bg-brand-600/20 blur-[140px]" />
      <div className="mx-auto max-w-6xl 2xl:max-w-7xl">
        <SectionHeader
          eyebrow="Recorrido"
          title="Mejor que contarlo es mostrarlo."
          text={
            <>
              Seis grabaciones del sistema real, de punta a punta: desde el alta del cliente hasta el cobro de la sentencia y Litis.{' '}
              <span className="fijo:hidden">Elegí un paso o dejá que avance solo.</span>
              <span className="hidden fijo:inline">Bajá para recorrerlas paso a paso.</span>
            </>
          }
        />

        {/* El layout de cada modo lo decide CSS (variante `fijo`), así no hay salto al hidratar.
            JS solo monta lo que necesita comportamiento (videos, listeners) del modo activo. */}
        <div className="fijo:hidden">{!fx && <TourTabs onPlay={onPlay} active={active} setActive={setActive} />}</div>
        <div className="hidden fijo:block">
          <TourScroll fx={fx} onPlay={onPlay} active={active} setActive={setActive} />
        </div>
      </div>
    </section>
  )
}

/* ───────────── Modo scroll fijo (desktop con mouse, sin reduced-motion) ───────────── */

function TourScroll({ fx, onPlay, active, setActive }: Props & { fx: boolean }) {
  const pasos = useRef<(HTMLLIElement | null)[]>([])
  const [progreso, setProgreso] = useState(0)

  // Paso activo = el que cruza el centro del viewport. rAF: con scroll rápido gana la última posición.
  useEffect(() => {
    if (!fx) return
    let raf = 0
    const medir = () => {
      raf = 0
      const centro = window.innerHeight / 2
      let i = 0
      pasos.current.forEach((el, k) => {
        if (el && el.getBoundingClientRect().top <= centro) i = k
      })
      setActive(i)
    }
    const pedir = () => {
      if (!raf) raf = requestAnimationFrame(medir)
    }
    medir()
    window.addEventListener('scroll', pedir, { passive: true })
    window.addEventListener('resize', pedir)
    return () => {
      cancelAnimationFrame(raf)
      window.removeEventListener('scroll', pedir)
      window.removeEventListener('resize', pedir)
    }
  }, [fx, setActive])

  const d = demos[active]

  return (
    <div className="mt-12 grid gap-8 lg:grid-cols-[minmax(0,360px)_minmax(0,1fr)] xl:gap-12">
      {/* Pasos: ~70vh cada uno. El padding de 15vh hace que el 1° y el 6° lleguen al centro con el frame ya fijo. */}
      <ol className="py-[15vh]">
        {demos.map((demo, i) => {
          const on = i === active
          return (
            <li
              key={demo.id}
              id={idPaso(i)}
              ref={(el) => {
                pasos.current[i] = el
              }}
              aria-current={on ? 'step' : undefined}
              className={`flex min-h-[70vh] items-center transition-opacity duration-500 ${on ? 'opacity-100' : 'opacity-35'}`}
            >
              <div className={`w-full rounded-2xl border p-6 transition-colors duration-500 ${on ? 'border-brand-400/40 bg-ink-800' : 'border-white/5 bg-white/[0.02]'}`}>
                <div className="flex items-center gap-3">
                  <span
                    className={`grid size-8 shrink-0 place-items-center rounded-lg text-sm font-semibold transition-colors ${
                      on ? 'bg-brand-500 text-white' : 'bg-white/5 text-slate-400'
                    }`}
                  >
                    {i + 1}
                  </span>
                  <span className="text-sm text-brand-300">
                    Demo {i + 1} de {demos.length}
                  </span>
                </div>
                <h3 className="mt-4 font-display text-xl font-semibold text-white">{demo.titulo}</h3>
                <p className="mt-3 text-sm leading-relaxed text-slate-400">{demo.descripcion}</p>
                <ul className="mt-4 flex flex-wrap gap-2">
                  {demo.puntos.map((p) => (
                    <li key={p} className="rounded-full border border-white/10 px-3 py-1 text-xs text-slate-300">
                      {p}
                    </li>
                  ))}
                </ul>
              </div>
            </li>
          )
        })}
      </ol>

      {/* Frame fijo, centrado en el espacio libre debajo del nav (pt = alto del nav) */}
      <div>
        <div className="sticky top-0 flex h-screen flex-col justify-center pb-6 pt-[88px]">
          {/* Ancho limitado por el alto disponible para que el frame entre entero en pantallas bajas */}
          <div className="mx-auto w-full max-w-[calc((100vh-200px)*16/9)]">
            <Indicador active={active} progreso={progreso} />
            <div className="group relative mt-3">
              <BrowserChrome label={`Lexora · ${d.seccion}`}>
                {fx ? (
                  <VideosCrossfade active={active} onProgress={setProgreso} />
                ) : (
                  // Antes de hidratar: el póster del paso, con la misma proporción
                  <div className="aspect-[16/9] w-full bg-ink-900 bg-cover bg-top" style={{ backgroundImage: `url(${d.poster})` }} />
                )}
              </BrowserChrome>
              <button
                onClick={() => onPlay(d.id)}
                className="absolute right-4 top-14 inline-flex h-10 items-center gap-2 rounded-lg bg-ink-900/80 px-3 text-sm text-white opacity-0 backdrop-blur transition hover:bg-brand-500 focus:opacity-100 group-hover:opacity-100"
              >
                <Maximize2 className="size-4" /> Ampliar
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

function Indicador({ active, progreso }: { active: number; progreso: number }) {
  return (
    <div className="flex items-center gap-4">
      <p className="shrink-0 text-xs tabular-nums text-slate-400">
        <span className="font-semibold text-white">{active + 1}</span> / {demos.length}
        <span className="ml-2 text-slate-500">{demos[active].corto}</span>
      </p>
      <div className="flex flex-1 gap-1.5" role="group" aria-label="Pasos del recorrido">
        {demos.map((demo, i) => (
          <button
            key={demo.id}
            onClick={() => irAPaso(i)}
            aria-label={`Ir al paso ${i + 1}: ${demo.corto}`}
            aria-current={i === active ? 'step' : undefined}
            className="group/seg flex h-6 flex-1 items-center"
          >
            <span className="relative h-1 w-full overflow-hidden rounded-full bg-white/10 transition-colors group-hover/seg:bg-white/25">
              <span
                className="absolute inset-y-0 left-0 rounded-full bg-brand-400"
                style={{ width: i < active ? '100%' : i === active ? `${Math.max(progreso, 0.04) * 100}%` : '0%' }}
              />
            </span>
          </button>
        ))}
      </div>
    </div>
  )
}

/**
 * Los 6 videos superpuestos: el activo con opacity 1 y el anterior desvaneciéndose (crossfade, no corte).
 * Precarga solo el activo y el siguiente; el resto queda en preload="metadata".
 */
function VideosCrossfade({ active, onProgress }: { active: number; onProgress: (p: number) => void }) {
  const wrap = useRef<HTMLDivElement>(null)
  const videos = useRef<(HTMLVideoElement | null)[]>([])
  const inView = useInView(wrap, { amount: 0.35 })

  // Cambio de paso: el nuevo arranca desde 0; los demás se pausan cuando terminó el fundido
  useEffect(() => {
    const v = videos.current[active]
    if (!v) return
    onProgress(0)
    v.currentTime = 0
    if (inView) v.play().catch(() => {})
    const t = setTimeout(() => {
      videos.current.forEach((o, i) => {
        if (o && i !== active && !o.paused) o.pause()
      })
    }, 600)
    return () => clearTimeout(t)
    // inView se maneja aparte para no reiniciar el video al entrar/salir de pantalla
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [active])

  useEffect(() => {
    const v = videos.current[active]
    if (!v) return
    if (inView) v.play().catch(() => {})
    else v.pause()
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [inView])

  return (
    <div ref={wrap} className="relative aspect-[16/9] w-full bg-ink-900">
      {demos.map((demo, i) => {
        const on = i === active
        const cerca = on || i === active + 1
        return (
          <video
            key={demo.id}
            ref={(el) => {
              videos.current[i] = el
            }}
            className={`absolute inset-0 size-full object-cover object-top transition-opacity duration-500 ${on ? 'opacity-100' : 'opacity-0'}`}
            src={demo.video}
            // Póster solo en el activo y el siguiente (evita bajar las 6 imágenes de entrada)
            poster={cerca ? demo.poster : undefined}
            muted
            playsInline
            loop
            preload={cerca ? 'auto' : 'metadata'}
            aria-hidden={!on}
            data-paso={i}
            onTimeUpdate={(e) => {
              const v = e.currentTarget
              if (on && v.duration) onProgress(v.currentTime / v.duration)
            }}
          />
        )
      })}
    </div>
  )
}

/* ───────────── Modo tabs (mobile, tablet táctil, reduced-motion): comportamiento de siempre ───────────── */

function TourTabs({ onPlay, active, setActive }: Props) {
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
            label={`Lexora · ${d.seccion}`}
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
  )
}
