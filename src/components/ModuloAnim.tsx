'use client'

import { useEffect, useRef, type ReactNode, type Ref } from 'react'
import { animate } from 'motion/react'
import { Bot, CalendarDays, Check, ChevronDown, Download, FileSpreadsheet, FileText, Loader2, User } from 'lucide-react'
import {
  agenda,
  archivoLog,
  causaFerreyra,
  causaSosa,
  circuitoPrevision,
  clientes,
  eventosLog,
  type AnimModulo,
  type EventoLog,
  type TipoCliente,
  type TipoDocumento,
  type TipoNovedad,
} from '@/lib/data'
import { useCiclo } from '@/lib/useCiclo'

const pesos = (n: number) => '$ ' + n.toLocaleString('es-AR')
const rotulo = 'text-[9px] font-semibold tracking-wider text-slate-500 uppercase'

/**
 * Marco común: alto fijo (la tarjeta no cambia de tamaño mientras anima), decorativo para lectores
 * de pantalla, sin transiciones con reduced motion y con las animaciones CSS pausadas fuera de pantalla.
 */
function Marco({ refEl, activo = false, className = '', children }: { refEl?: Ref<HTMLDivElement>; activo?: boolean; className?: string; children: ReactNode }) {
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
  const c = causaFerreyra
  const abierta = paso === 1
  const cols = 'grid grid-cols-[1rem_1fr_auto] sm:grid-cols-[1rem_1.2fr_0.6fr_1.6fr_0.7fr] items-center gap-3'
  return (
    <Marco refEl={ref} activo={activo} className="p-0">
      <div className={`${cols} border-b border-white/10 bg-white/[0.03] px-3 py-2 ${rotulo}`}>
        <span />
        <span>N° causa / expediente</span>
        <span className="hidden sm:block">Área</span>
        <span className="hidden sm:block">Expedientes / cliente</span>
        <span>Estado</span>
      </div>
      <div className={`${cols} px-3 py-2.5 transition-colors duration-500 ${abierta ? 'bg-brand-500/10' : ''}`}>
        <ChevronDown className={`size-3.5 text-slate-500 transition-transform duration-500 ${abierta ? 'rotate-180' : ''}`} />
        <span className="truncate font-medium text-white">{c.numero}</span>
        <span className="hidden sm:block">{c.area}</span>
        <span className="hidden truncate sm:block">
          {c.expedientes.length} expedientes · {c.caratulaCorta}
        </span>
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
          <span className="hidden truncate text-slate-400 sm:block" title={e.tipo}>
            {e.cliente}
          </span>
          <span className="text-slate-400">{e.estado}</span>
        </div>
      ))}
    </Marco>
  )
}

/* ── Litis: se tipea una pregunta, "escribiendo…" y llega la respuesta con enlace ── */
const MS_LETRA = 38
const FASES_LITIS = 4 // tipeo, pensando, respuesta, salida
const DUR_LITIS = causaFerreyra.litis.flatMap((p) => [p.pregunta.length * MS_LETRA + 450, 1100, 3400, 450])

function Litis() {
  const { ref, paso, activo, reducido } = useCiclo<HTMLDivElement>(DUR_LITIS, 2)
  const par = Math.floor(paso / FASES_LITIS)
  const fase = paso % FASES_LITIS
  const p = causaFerreyra.litis[par]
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

/* ── Estados y tareas: se tildan las tareas cumplidas (en el orden en que se cumplieron) y la barra sube ── */
const TAREAS = causaFerreyra.tareas
// índices de las cumplidas, ordenados por fecha de cumplimiento (dd/mm/aaaa → aaaammdd)
const clave = (f: string) => f.split('/').reverse().join('')
const ORDEN_CUMPLIDAS = TAREAS.map((t, i) => ({ t, i }))
  .filter(({ t }) => t.estado === 'Cumplido')
  .sort((a, b) => clave(a.t.fecha).localeCompare(clave(b.t.fecha)))
  .map(({ i }) => i)
const DUR_ESTADOS = [1300, ...ORDEN_CUMPLIDAS.slice(0, -1).map(() => 1100), 4200]

function Estados() {
  const { ref, paso, activo } = useCiclo<HTMLDivElement>(DUR_ESTADOS, ORDEN_CUMPLIDAS.length)
  const tildadas = new Set(ORDEN_CUMPLIDAS.slice(0, paso))
  const hechas = tildadas.size
  const pct = Math.round((hechas / TAREAS.length) * 100)
  return (
    <Marco refEl={ref} activo={activo}>
      <div className="flex items-center gap-2">
        <span className={rotulo}>Estado actual:</span>
        <span className="font-bold text-brand-300">{causaFerreyra.estado}</span>
      </div>
      <div className="mt-2 flex items-center gap-2">
        <div className="h-1.5 flex-1 overflow-hidden rounded-full bg-white/10">
          <div className="h-full origin-left rounded-full bg-brand-500 transition-transform duration-700 ease-out" style={{ transform: `scaleX(${hechas / TAREAS.length})` }} />
        </div>
        <span className="w-24 text-right whitespace-nowrap text-slate-400 tabular-nums">
          {hechas}/{TAREAS.length} tareas ({pct}%)
        </span>
      </div>
      <ul className="mt-3 space-y-1.5">
        {TAREAS.map((t, i) => {
          const ok = tildadas.has(i)
          const pendiente = t.estado !== 'Cumplido'
          return (
            <li key={t.titulo} className="flex items-center gap-2 rounded-lg border border-white/5 bg-white/[0.03] px-2 py-1.5">
              <span className="w-3.5 shrink-0 text-[9px] text-slate-600 tabular-nums">{String(i + 1).padStart(2, '0')}</span>
              <span
                className={`grid size-4 shrink-0 place-items-center rounded-full border transition-colors duration-300 ${
                  ok ? 'border-emerald-400 bg-emerald-400/20 text-emerald-300' : 'border-white/20 text-transparent'
                }`}
              >
                <Check className={`size-2.5 transition-transform duration-300 ${ok ? 'scale-100' : 'scale-0'}`} strokeWidth={3} />
              </span>
              <span className={`min-w-0 flex-1 truncate transition-colors duration-300 ${ok ? 'text-slate-400' : 'text-slate-200'}`}>{t.titulo}</span>
              {pendiente && (
                <span className="shrink-0 rounded-md bg-amber-400/10 px-1.5 py-0.5 text-[9px] font-semibold whitespace-nowrap text-amber-300">
                  Vence {t.fecha.slice(0, 5)}
                </span>
              )}
            </li>
          )
        })}
      </ul>
    </Marco>
  )
}

/* ── Previsión y pago (causa Sosa, firme): el monto sube, los pagos completan la barra y avanza el circuito ── */
const PAGOS = causaSosa.prevision.pagos
// 0 en reposo · 1 cuenta el monto · 2..(1+n) entra cada pago · último: Pagado y queda a la vista
const DUR_PREVISION = [900, 1700, ...PAGOS.map(() => 1100), 4200]
const PASO_PAGADO = 1 + PAGOS.length
// tramo del circuito que se muestra: de Con previsión al cierre
const TRAMO = circuitoPrevision.slice(circuitoPrevision.indexOf('Con previsión'))
// la aclaración "acreditación judicial" va siempre debajo de este paso, sea o no el siguiente
const PASO_ACREDITACION: (typeof TRAMO)[number] = 'Acreditado'

/** Número que cuenta hasta `valor` cuando `contar` pasa a true; escribe directo en el DOM (sin re-render por cuadro). */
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
  const { ref, paso, activo, reducido } = useCiclo<HTMLDivElement>(DUR_PREVISION, DUR_PREVISION.length - 1)
  const pv = causaSosa.prevision
  const pagados = Math.min(PAGOS.length, Math.max(0, paso - 1))
  const totalPagado = PAGOS.slice(0, pagados).reduce((a, p) => a + p.monto, 0)
  const estado = paso >= PASO_PAGADO ? pv.estado : pv.estadoAnterior
  const actual = TRAMO.indexOf(estado as (typeof TRAMO)[number])
  return (
    <Marco refEl={ref} activo={activo} className="flex flex-col justify-between sm:px-5">
      <p className="truncate text-[10px] text-slate-500">
        {causaSosa.caratulaCorta} · {causaSosa.expediente} · {causaSosa.estado}
      </p>
      <div className="grid grid-cols-2 gap-4 sm:gap-6">
        <div className="min-w-0">
          <p className={rotulo}>Monto previsto</p>
          <p className="mt-1 font-display text-lg font-semibold text-white tabular-nums sm:text-2xl">
            <Contador valor={pv.montoPrevisto} contar={paso >= 1} reducido={reducido} />
          </p>
          <p className="mt-0.5 hidden truncate text-slate-400 sm:block">Obligado al pago: {pv.obligado}</p>
        </div>
        <div className="min-w-0 self-end">
          <div className="flex items-baseline justify-between gap-2">
            <span className={rotulo}>Pagos</span>
            <span className="text-slate-400 tabular-nums">
              {pagados} de {PAGOS.length}
            </span>
          </div>
          <div className="mt-1.5 flex h-2 gap-0.5 overflow-hidden rounded-full bg-white/10">
            {PAGOS.map((p, i) => (
              <div key={p.fecha} className="h-full" style={{ width: `${(p.monto / pv.montoPrevisto) * 100}%` }}>
                <div className={`h-full origin-left bg-emerald-400 transition-transform duration-700 ease-out ${i < pagados ? 'scale-x-100' : 'scale-x-0'}`} />
              </div>
            ))}
          </div>
          <p className="mt-1.5 truncate text-slate-400 tabular-nums">
            Saldo {pesos(pv.montoPrevisto - totalPagado)}
          </p>
        </div>
      </div>

      {/* Circuito real de la previsión: el estado actual resaltado y el siguiente paso marcado */}
      <ol className="grid border-t border-white/10 pt-2.5" style={{ gridTemplateColumns: `repeat(${TRAMO.length}, minmax(0, 1fr))` }}>
        {TRAMO.map((e, i) => {
          const hecho = i < actual
          const esActual = i === actual
          const siguiente = i === actual + 1
          const acreditacion = e === PASO_ACREDITACION
          return (
            <li key={e} className="relative flex flex-col items-center text-center">
              {i > 0 && <span className={`absolute top-[5px] right-1/2 h-px w-full transition-colors duration-500 ${i <= actual ? 'bg-brand-400/70' : 'bg-white/10'}`} />}
              <span
                className={`relative size-[11px] rounded-full border transition-colors duration-500 ${
                  esActual
                    ? 'border-emerald-300 bg-emerald-400 shadow-[0_0_0_3px_rgb(52_211_153/0.2)]'
                    : hecho
                      ? 'border-brand-400 bg-brand-500'
                      : siguiente
                        ? 'border-dashed border-amber-300 bg-ink-950'
                        : 'border-white/20 bg-ink-950'
                }`}
              />
              <span
                className={`mt-1 text-[9px] leading-[1.15] transition-colors duration-500 ${
                  esActual ? 'font-semibold text-emerald-300' : siguiente ? 'text-amber-200' : acreditacion ? 'text-slate-400' : 'hidden text-slate-500 sm:block'
                }`}
              >
                {e}
                {acreditacion && <span className="block text-[8px] text-slate-500">{pv.siguiente.toLowerCase()}</span>}
              </span>
            </li>
          )
        })}
      </ol>
    </Marco>
  )
}

/* ── Log de seguridad: filtro por módulo y exportación a Excel (solo visual: no descarga nada) ── */
const FILTROS = ['Todos', 'Clientes', 'Expedientes', 'Previsiones'] as const
const FILTRO_ANIM: (typeof FILTROS)[number] = 'Previsiones'
// 0 todos · 1 filtra por Previsiones · 2 genera el Excel · 3 archivo listo
const DUR_LOG = [2200, 1700, 1500, 3600] as const
const BADGE_ACCION: Record<EventoLog['accion'], string> = {
  Alta: 'bg-emerald-400/10 text-emerald-300',
  Edición: 'bg-brand-500/15 text-brand-300',
  Eliminación: 'bg-rose-400/10 text-rose-300',
}
const FILAS_LOG = 3

function Log() {
  const { ref, paso, activo } = useCiclo<HTMLDivElement>(DUR_LOG, 3)
  const filtro = paso >= 1 ? FILTRO_ANIM : 'Todos'
  const filas = eventosLog.filter((e) => filtro === 'Todos' || e.modulo === filtro)
  const cantidad = filas.length
  const generando = paso === 2
  const listo = paso === 3
  const cols = 'grid grid-cols-[4.75rem_4.75rem_minmax(0,1fr)] sm:grid-cols-[5.25rem_4.5rem_5.5rem_minmax(0,1fr)] items-center gap-2.5'
  return (
    <Marco refEl={ref} activo={activo} className="flex flex-col p-0">
      <div className="flex items-center gap-1 border-b border-white/10 px-3 py-1.5">
        <span className={`mr-1 hidden sm:inline ${rotulo}`}>Módulo</span>
        {FILTROS.map((f) => (
          <span
            key={f}
            className={`rounded-full border px-2 py-0.5 text-[10px] transition-colors duration-300 ${
              f === filtro ? 'border-brand-400/50 bg-brand-500/20 text-white' : 'border-white/10 text-slate-400'
            }`}
          >
            {f}
          </span>
        ))}
      </div>
      <div className="relative flex-1 overflow-hidden">
        <div key={filtro} className="animate-aparecer">
          {filas.slice(0, FILAS_LOG).map((e) => (
            <div key={e.fecha + e.hora} className={`${cols} border-b border-white/5 px-3 py-[0.2rem]`}>
              <span className="text-slate-500 tabular-nums">
                {e.fecha.slice(0, 5)} {e.hora}
              </span>
              <span className={`w-fit rounded-full px-1.5 py-0.5 text-[10px] ${BADGE_ACCION[e.accion]}`}>{e.accion}</span>
              <span className="hidden w-fit rounded-full border border-white/10 px-1.5 py-0.5 text-[10px] text-slate-400 sm:inline-block">{e.modulo}</span>
              <span className="truncate text-slate-400">{e.descripcion}</span>
            </div>
          ))}
        </div>
      </div>
      <div className="flex items-center justify-between gap-2 border-t border-white/10 bg-white/[0.02] px-3 py-1">
        <span
          className={`inline-flex items-center gap-1.5 rounded-lg border px-2 py-1 text-[10px] transition duration-200 ${
            generando ? 'scale-95 border-emerald-400/40 bg-emerald-400/10 text-emerald-200' : 'border-white/10 text-slate-300'
          }`}
        >
          {generando ? <Loader2 className="size-3 animate-spin" /> : <Download className="size-3" />}
          Exportar a Excel
        </span>
        <span className="relative flex h-6 min-w-0 flex-1 items-center justify-end">
          {/* progreso mientras "genera" y, al terminar, el archivo .xlsx */}
          <span className={`absolute right-0 h-1 w-24 overflow-hidden rounded-full bg-white/10 transition-opacity duration-300 ${generando ? 'opacity-100' : 'opacity-0'}`}>
            <span className={`block h-full origin-left bg-emerald-400 ease-out ${generando ? 'scale-x-100 transition-transform duration-[1300ms]' : 'scale-x-0'}`} />
          </span>
          <span
            className={`inline-flex min-w-0 items-center gap-1.5 rounded-lg border border-emerald-400/30 bg-emerald-400/10 px-2 py-1 text-[10px] text-emerald-200 transition duration-500 ${
              listo ? 'translate-y-0 opacity-100' : 'translate-y-1 opacity-0'
            }`}
          >
            <FileSpreadsheet className="size-3 shrink-0" />
            <span className="truncate">{archivoLog}</span>
            <span className="hidden shrink-0 text-emerald-300/70 sm:inline">· {cantidad} registros</span>
          </span>
        </span>
      </div>
    </Marco>
  )
}

/* ── Tarjetas chicas: más sobrias, estáticas; solo reaccionan al pasar el mouse por la tarjeta ── */

// mismos colores que los badges de Lexora, adaptados al fondo oscuro de la landing
const BADGE_CLIENTE: Record<TipoCliente, string> = {
  'Persona Jurídica': 'bg-orange-400/10 text-orange-300',
  'Persona Física': 'bg-sky-400/10 text-sky-300',
}
const BADGE_DOC: Record<TipoDocumento, string> = {
  Escrito: 'bg-blue-400/10 text-blue-300',
  Pericial: 'bg-amber-400/10 text-amber-300',
  Sentencia: 'bg-rose-400/10 text-rose-300',
  Notificación: 'bg-orange-400/10 text-orange-300',
}
const BADGE_NOVEDAD: Record<TipoNovedad, string> = {
  Presentación: 'bg-blue-400/10 text-blue-300',
  Notificación: 'bg-orange-400/10 text-orange-300',
  Audiencia: 'bg-yellow-400/10 text-yellow-300',
}
const fila = 'transition-colors duration-300 group-hover:bg-white/[0.04]'

function Clientes() {
  return (
    <Marco className="p-0">
      <div className={`flex justify-between border-b border-white/10 bg-white/[0.03] px-3 py-2 ${rotulo}`}>
        <span>Nombre / Razón social</span>
        <span>Estado</span>
      </div>
      {clientes.map((c, i) => (
        <div key={c.nombre} style={{ transitionDelay: `${i * 70}ms` }} className={`border-b border-white/5 px-3 py-[0.4rem] ${fila}`}>
          <div className="flex items-center justify-between gap-2">
            <span className="truncate font-medium text-slate-100">{c.nombre}</span>
            <span className="inline-flex shrink-0 items-center gap-1 text-[10px] text-emerald-300">
              <span className="size-1.5 rounded-full bg-emerald-400" />
              {c.estado}
            </span>
          </div>
          <div className="mt-0.5 flex items-center gap-2">
            <span className={`rounded-full px-1.5 py-px text-[9px] font-medium ${BADGE_CLIENTE[c.tipo]}`}>{c.tipo}</span>
            <span className="text-[10px] text-slate-500 tabular-nums">{c.documento}</span>
          </div>
        </div>
      ))}
    </Marco>
  )
}

const DOCS = causaFerreyra.documentos.slice(0, 4)

function Documentos() {
  return (
    <Marco className="p-0">
      <div className={`grid grid-cols-[minmax(0,1fr)_auto_2.6rem] gap-2 border-b border-white/10 bg-white/[0.03] px-3 py-2 ${rotulo}`}>
        <span>Documento</span>
        <span>Tipo</span>
        <span className="text-right">Fecha</span>
      </div>
      {DOCS.map((d, i) => (
        <div
          key={d.id}
          style={{ transitionDelay: `${i * 70}ms` }}
          className={`grid grid-cols-[minmax(0,1fr)_auto_2.6rem] items-center gap-2 border-b border-white/5 px-3 py-[0.55rem] ${fila}`}
        >
          <span className="flex min-w-0 items-center gap-1.5">
            <FileText className="size-3.5 shrink-0 text-slate-500 transition-colors duration-300 group-hover:text-brand-300" />
            <span className="truncate text-slate-200">{d.nombre}</span>
          </span>
          <span className={`rounded-full px-1.5 py-0.5 text-[9px] font-medium ${BADGE_DOC[d.tipo]}`}>{d.tipo}</span>
          <span className="text-right text-[10px] text-slate-500 tabular-nums">{d.fecha.slice(0, 5)}</span>
        </div>
      ))}
    </Marco>
  )
}

const NOVEDADES = causaFerreyra.novedades

function Novedades() {
  return (
    <Marco>
      <ol className="space-y-2">
        {NOVEDADES.map((n, i) => {
          const numero = String(NOVEDADES.length - i).padStart(2, '0')
          return (
            <li key={n.fecha + n.titulo} className="flex gap-2.5">
              <div className="flex flex-col items-center">
                <span
                  style={{ transitionDelay: `${i * 70}ms` }}
                  className="grid size-5 shrink-0 place-items-center rounded-full border border-white/15 text-[9px] text-slate-400 tabular-nums transition-colors duration-300 group-hover:border-brand-400/50 group-hover:text-brand-300"
                >
                  {numero}
                </span>
                {i < NOVEDADES.length - 1 && <span className="mt-1 w-px flex-1 bg-white/10" />}
              </div>
              <div style={{ transitionDelay: `${i * 70}ms` }} className={`min-w-0 flex-1 rounded-lg border border-white/5 bg-white/[0.03] px-2 py-1.5 ${fila}`}>
                <div className="flex items-center gap-2 text-[10px] text-slate-500">
                  <span className={`rounded-full px-1.5 py-0.5 text-[9px] font-medium ${BADGE_NOVEDAD[n.tipo]}`}>{n.tipo}</span>
                  <span className="inline-flex items-center gap-1 tabular-nums">
                    <CalendarDays className="size-2.5" />
                    {n.fecha}
                  </span>
                  <span className="hidden items-center gap-1 min-[22rem]:inline-flex">
                    <User className="size-2.5" />
                    {n.responsable}
                  </span>
                </div>
                <p className="mt-1 truncate text-slate-200">{n.titulo}</p>
              </div>
            </li>
          )
        })}
      </ol>
    </Marco>
  )
}

const DIA_VENCE = agenda.dias.find((d) => d.vence)?.dia

function Agenda() {
  const t = agenda.tarea
  return (
    <Marco>
      <div className="flex items-center justify-between">
        <span className="text-[10px] text-slate-400">{agenda.semana}</span>
        <span className="text-[10px] text-slate-500">Dic 2026</span>
      </div>
      <div className="mt-2 grid grid-cols-7 gap-1 text-center">
        {agenda.dias.map((d) => (
          <div
            key={d.n}
            className={`rounded-lg border py-1.5 transition duration-300 ${
              d.vence ? 'border-amber-300/40 bg-amber-400/10 group-hover:border-amber-300/80 group-hover:bg-amber-400/15' : 'border-white/5 bg-white/[0.02]'
            }`}
          >
            <p className="text-[8px] tracking-wider text-slate-500">{d.dia}</p>
            <p className={`mt-0.5 text-xs font-semibold tabular-nums ${d.vence ? 'text-amber-200' : 'text-slate-300'}`}>{d.n}</p>
            <span className={`mx-auto mt-1 block size-1 rounded-full ${d.vence ? 'bg-yellow-400' : 'bg-transparent'}`} />
          </div>
        ))}
      </div>
      <div className={`mt-2.5 rounded-lg border border-white/5 bg-white/[0.03] px-2.5 py-2 transition duration-300 group-hover:border-amber-300/30 group-hover:bg-white/[0.05]`}>
        <div className="flex items-center gap-2">
          {/* punto amarillo: tarea Pendiente, como en la agenda de Lexora */}
          <span className="size-2 shrink-0 rounded-full bg-yellow-400" />
          <span className="min-w-0 flex-1 truncate font-medium text-slate-100">{t.titulo}</span>
        </div>
        <div className="mt-1.5 flex items-center gap-2 pl-4 text-[10px] text-slate-500">
          <span className="tabular-nums">{DIA_VENCE} {t.fecha.slice(0, 5)}</span>
          <span className="truncate">{t.expediente}</span>
          <span className="ml-auto shrink-0 rounded-full bg-orange-400/10 px-1.5 py-0.5 text-[9px] font-medium text-orange-300">{t.prioridad}</span>
          <span className="shrink-0 rounded-full bg-yellow-400/10 px-1.5 py-0.5 text-[9px] font-medium text-yellow-300">{t.estado}</span>
        </div>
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
  clientes: Clientes,
  documentos: Documentos,
  novedades: Novedades,
  agenda: Agenda,
}

export function ModuloAnim({ tipo }: { tipo: AnimModulo }) {
  const C = COMPONENTES[tipo]
  return <C />
}
