'use client'

import { useEffect, useRef, type ReactNode, type Ref } from 'react'
import { animate } from 'motion/react'
import { Bot, Check, ChevronDown } from 'lucide-react'
import { animModulos, type AnimModulo } from '@/lib/data'
import { useCiclo } from '@/lib/useCiclo'

const pesos = (n: number) => '$ ' + n.toLocaleString('es-AR')

/**
 * Marco común: alto fijo (la tarjeta no cambia de tamaño mientras anima), decorativo para lectores
 * de pantalla, sin transiciones con reduced motion y con las animaciones CSS pausadas fuera de pantalla.
 */
function Marco({ refEl, activo, className = '', children }: { refEl: Ref<HTMLDivElement>; activo: boolean; className?: string; children: ReactNode }) {
  return (
    <div
      ref={refEl}
      aria-hidden="true"
      data-pausa={!activo}
      className={`relative h-44 overflow-hidden rounded-xl border border-white/10 bg-ink-950/60 p-3 text-[11px] leading-tight text-slate-300 select-none motion-reduce:**:animate-none motion-reduce:**:transition-none data-[pausa=true]:**:[animation-play-state:paused] ${className}`}
    >
      {children}
    </div>
  )
}

/* ── Expedientes y causas: la fila de la causa se expande y muestra sus expedientes ── */
const DUR_CAUSAS = [1600, 4200] as const

function Causas() {
  const { ref, paso, activo } = useCiclo<HTMLDivElement>(DUR_CAUSAS, 1)
  const c = animModulos.causas
  const abierta = paso === 1
  const cols = 'grid grid-cols-[1rem_1fr_auto] sm:grid-cols-[1rem_1.3fr_0.7fr_1.4fr_0.8fr] items-center gap-3'
  return (
    <Marco refEl={ref} activo={activo} className="p-0">
      <div className={`${cols} border-b border-white/10 bg-white/[0.03] px-3 py-2 text-[9px] font-semibold tracking-wider text-slate-500 uppercase`}>
        <span />
        <span>N° causa / expediente</span>
        <span className="hidden sm:block">Área</span>
        <span className="hidden sm:block">Expedientes</span>
        <span>Estado</span>
      </div>
      <div className={`${cols} px-3 py-2.5 transition-colors duration-500 ${abierta ? 'bg-brand-500/10' : ''}`}>
        <ChevronDown className={`size-3.5 text-slate-500 transition-transform duration-500 ${abierta ? 'rotate-180' : ''}`} />
        <span className="truncate font-medium text-white">{c.numero}</span>
        <span className="hidden sm:block">{c.area}</span>
        <span className="hidden truncate sm:block">{c.expedientes.length} expedientes · {c.cliente}</span>
        <span>{c.estado}</span>
      </div>
      {c.expedientes.map((e, i) => (
        <div
          key={e.numero}
          style={{ transitionDelay: abierta ? `${150 + i * 160}ms` : '0ms' }}
          className={`${cols} border-t border-l-2 border-t-white/5 bg-white/[0.025] px-3 py-2 transition duration-500 ${
            e.principal ? 'border-l-brand-400' : 'border-l-white/15'
          } ${abierta ? 'translate-y-0 opacity-100' : '-translate-y-1.5 opacity-0'}`}
        >
          <span />
          <span className="flex min-w-0 items-center gap-1.5">
            <span className="truncate text-slate-300">{e.numero}</span>
            {e.principal && <span className="rounded-full bg-brand-500/15 px-1.5 py-0.5 text-[9px] text-brand-300">Principal</span>}
          </span>
          <span className="hidden text-slate-400 sm:block">{c.area}</span>
          <span className="hidden truncate text-slate-400 sm:block">{e.tipo}</span>
          <span className="text-slate-400">{e.estado}</span>
        </div>
      ))}
    </Marco>
  )
}

/* ── Litis: se tipea una pregunta, "escribiendo…" y llega la respuesta con enlace ── */
const MS_LETRA = 38
const FASES_LITIS = 4 // tipeo, pensando, respuesta, salida
const DUR_LITIS = animModulos.litis.flatMap((p) => [p.pregunta.length * MS_LETRA + 450, 1100, 3400, 450])

function Litis() {
  const { ref, paso, activo, reducido } = useCiclo<HTMLDivElement>(DUR_LITIS, 2)
  const par = Math.floor(paso / FASES_LITIS)
  const fase = paso % FASES_LITIS
  const p = animModulos.litis[par]
  return (
    <Marco refEl={ref} activo={activo}>
      <div className="flex items-center gap-1.5 border-b border-white/10 pb-2 text-[10px] text-slate-400">
        <Bot className="size-3.5 text-brand-300" />
        <span>Litis — Asistente del sistema</span>
      </div>
      <div className={`mt-2.5 transition-opacity duration-400 ${fase === 3 ? 'opacity-0' : 'opacity-100'}`}>
        <p key={par} className="ml-auto w-fit max-w-[85%] rounded-xl rounded-br-sm bg-brand-500 px-2.5 py-1.5 text-white">
          {reducido
            ? p.pregunta
            : [...p.pregunta].map((l, i) => (
                <span key={i} className="animate-letra opacity-0" style={{ animationDelay: `${150 + i * MS_LETRA}ms` }}>
                  {l}
                </span>
              ))}
        </p>
        <div className="relative mt-2">
          {/* "escribiendo…" y respuesta ocupan el mismo lugar: nada se corre */}
          <div className={`absolute flex gap-1 rounded-xl rounded-bl-sm bg-white/[0.06] px-3 py-2.5 transition-opacity duration-300 ${fase === 1 ? 'opacity-100' : 'opacity-0'}`}>
            {[0, 1, 2].map((i) => (
              <span key={i} className="size-1.5 animate-punto rounded-full bg-slate-300" style={{ animationDelay: `${i * 160}ms` }} />
            ))}
          </div>
          <div
            className={`max-w-[92%] rounded-xl rounded-bl-sm bg-white/[0.06] px-2.5 py-2 transition duration-500 ${
              fase === 2 ? 'translate-y-0 opacity-100' : 'translate-y-1 opacity-0'
            }`}
          >
            <p>{p.respuesta}</p>
            <span className="mt-1.5 inline-flex items-center gap-1 rounded-md border border-brand-400/30 bg-brand-500/10 px-1.5 py-0.5 text-[10px] text-brand-300">
              Ir al expediente · {p.expediente}
            </span>
          </div>
        </div>
      </div>
    </Marco>
  )
}

/* ── Estados y tareas: el checklist se tilda y la barra de avance sube ── */
const DUR_ESTADOS = [1300, 1100, 1100, 3600] as const

function Estados() {
  const { ref, paso, activo } = useCiclo<HTMLDivElement>(DUR_ESTADOS, 3)
  const { estado, tareas } = animModulos.estados
  const hechas = paso
  const pct = Math.round((hechas / tareas.length) * 100)
  return (
    <Marco refEl={ref} activo={activo}>
      <div className="flex items-center gap-2">
        <span className="text-[9px] font-semibold tracking-wider text-slate-500 uppercase">Estado actual:</span>
        <span className="font-bold text-brand-300">{estado}</span>
      </div>
      <div className="mt-2 flex items-center gap-2">
        <div className="h-1.5 flex-1 overflow-hidden rounded-full bg-white/10">
          <div className="h-full origin-left rounded-full bg-brand-500 transition-transform duration-700 ease-out" style={{ transform: `scaleX(${hechas / tareas.length})` }} />
        </div>
        <span className="w-24 text-right whitespace-nowrap text-slate-400 tabular-nums">
          {hechas}/{tareas.length} tareas ({pct}%)
        </span>
      </div>
      <ul className="mt-3 space-y-1.5">
        {tareas.map((t, i) => {
          const ok = i < hechas
          return (
            <li key={t} className="flex items-center gap-2 rounded-lg border border-white/5 bg-white/[0.03] px-2 py-1.5">
              <span
                className={`grid size-4 shrink-0 place-items-center rounded-full border transition-colors duration-300 ${
                  ok ? 'border-emerald-400 bg-emerald-400/20 text-emerald-300' : 'border-white/20 text-transparent'
                }`}
              >
                <Check className={`size-2.5 transition-transform duration-300 ${ok ? 'scale-100' : 'scale-0'}`} strokeWidth={3} />
              </span>
              <span className={`truncate transition-colors duration-300 ${ok ? 'text-slate-400' : 'text-slate-200'}`}>{t}</span>
            </li>
          )
        })}
      </ul>
    </Marco>
  )
}

/* ── Previsión y pago: el monto previsto sube con contador y los pagos completan la barra ── */
const DUR_PREVISION = [900, 1700, 900, 900, 3800] as const

/** Número que cuenta hasta `valor` cuando `activo` pasa a true; escribe directo en el DOM (sin re-render por cuadro). */
function Contador({ valor, contar, reducido }: { valor: number; contar: boolean; reducido: boolean }) {
  const el = useRef<HTMLSpanElement>(null)
  useEffect(() => {
    const span = el.current
    if (!span) return
    if (reducido) {
      span.textContent = pesos(valor)
      return
    }
    if (!contar) {
      span.textContent = pesos(0)
      return
    }
    const c = animate(0, valor, {
      duration: 1.4,
      ease: [0.16, 1, 0.3, 1],
      onUpdate: (v) => (span.textContent = pesos(Math.round(v / 1000) * 1000)),
    })
    return () => c.stop()
  }, [valor, contar, reducido])
  return <span ref={el}>{pesos(0)}</span>
}

function Prevision() {
  const { ref, paso, activo, reducido } = useCiclo<HTMLDivElement>(DUR_PREVISION, 4)
  const { montoPrevisto, obligado, pagos } = animModulos.prevision
  const pagados = Math.max(0, paso - 1)
  const totalPagado = pagos.slice(0, pagados).reduce((a, b) => a + b, 0)
  return (
    <Marco refEl={ref} activo={activo} className="grid content-center gap-4 sm:grid-cols-2 sm:gap-6 sm:px-5">
      <div>
        <p className="text-[9px] font-semibold tracking-wider text-slate-500 uppercase">Monto previsto</p>
        <p className="mt-1 font-display text-2xl font-semibold text-white tabular-nums">
          <Contador valor={montoPrevisto} contar={paso >= 1} reducido={reducido} />
        </p>
        <p className="mt-1 truncate text-slate-400">Obligado al pago: {obligado}</p>
      </div>
      <div>
        <div className="flex items-baseline justify-between gap-2">
          <span className="text-[9px] font-semibold tracking-wider text-slate-500 uppercase">Total pagado</span>
          <span className="font-medium text-emerald-300 tabular-nums">{pesos(totalPagado)}</span>
        </div>
        <div className="mt-2 flex h-2 gap-0.5 overflow-hidden rounded-full bg-white/10">
          {pagos.map((m, i) => (
            <div key={i} className="h-full" style={{ width: `${(m / montoPrevisto) * 100}%` }}>
              <div className={`h-full origin-left bg-emerald-400 transition-transform duration-700 ease-out ${i < pagados ? 'scale-x-100' : 'scale-x-0'}`} />
            </div>
          ))}
        </div>
        <div className="mt-2 flex items-baseline justify-between gap-2 text-slate-400">
          <span>
            {pagados} de {pagos.length} pagos
          </span>
          <span className="tabular-nums">Saldo pendiente {pesos(montoPrevisto - totalPagado)}</span>
        </div>
      </div>
    </Marco>
  )
}

/* ── Log de seguridad: entran alta, edición y baja; la más reciente arriba ── */
const DUR_LOG = [800, 1100, 1100, 4000] as const
const ALTO_FILA = 34
const BADGE: Record<string, string> = {
  Alta: 'bg-emerald-400/10 text-emerald-300',
  Edición: 'bg-brand-500/15 text-brand-300',
  Eliminación: 'bg-rose-400/10 text-rose-300',
}
const PUNTO: Record<string, string> = { Alta: 'bg-emerald-400', Edición: 'bg-brand-400', Eliminación: 'bg-rose-400' }

function Log() {
  const { ref, paso, activo } = useCiclo<HTMLDivElement>(DUR_LOG, 3)
  const filas = animModulos.log
  const n = paso
  const cols = 'grid grid-cols-[2.5rem_5.5rem_1fr] sm:grid-cols-[2.5rem_3.5rem_5.5rem_5rem_1fr] items-center gap-3'
  return (
    <Marco refEl={ref} activo={activo} className="p-0">
      <div className={`${cols} border-b border-white/10 bg-white/[0.03] px-3 py-2 text-[9px] font-semibold tracking-wider text-slate-500 uppercase`}>
        <span>Hora</span>
        <span className="hidden sm:block">Usuario</span>
        <span>Acción</span>
        <span className="hidden sm:block">Módulo</span>
        <span>Descripción</span>
      </div>
      <div className="relative">
        {filas.map((f, j) => {
          const visible = j < n
          const lugar = visible ? n - 1 - j : -0.6
          return (
            <div
              key={f.accion}
              className={`${cols} absolute inset-x-0 top-0 border-b border-white/5 px-3 transition duration-500 ease-out ${visible ? 'opacity-100' : 'opacity-0'}`}
              style={{ height: ALTO_FILA, transform: `translateY(${lugar * ALTO_FILA + 4}px)` }}
            >
              <span className="text-slate-500 tabular-nums">{f.hora}</span>
              <span className="hidden truncate sm:block">{f.usuario}</span>
              <span className={`inline-flex w-fit items-center gap-1 rounded-full px-1.5 py-0.5 text-[10px] ${BADGE[f.accion]}`}>
                <span className={`size-1 rounded-full ${PUNTO[f.accion]}`} />
                {f.accion}
              </span>
              <span className="hidden w-fit rounded-full border border-white/10 px-1.5 py-0.5 text-[10px] text-slate-400 sm:inline-block">{f.modulo}</span>
              <span className="truncate text-slate-400">{f.descripcion}</span>
            </div>
          )
        })}
      </div>
    </Marco>
  )
}

const COMPONENTES: Record<AnimModulo, () => ReactNode> = {
  causas: Causas,
  litis: Litis,
  estados: Estados,
  prevision: Prevision,
  log: Log,
}

export function ModuloAnim({ tipo }: { tipo: AnimModulo }) {
  const C = COMPONENTES[tipo]
  return <C />
}
