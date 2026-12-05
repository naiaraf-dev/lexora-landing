'use client'

import { useActionState, useState } from 'react'
import { AnimatePresence, motion } from 'motion/react'
import { ArrowRight, CalendarCheck, CheckCircle2, Clock3, Loader2, Mail, MonitorPlay, ShieldCheck, Sparkles } from 'lucide-react'
import { enviarContacto } from '@/app/actions/contacto'
import { contacto, perfiles, tamanos } from '@/lib/config'
import type { ContactoState } from '@/lib/contacto.schema'
import { Eyebrow, Reveal } from './ui'

const pasos = [
  { icono: Mail, titulo: 'Nos dejás tus datos', texto: 'Un minuto, sin compromiso.' },
  { icono: CalendarCheck, titulo: 'Coordinamos día y horario', texto: 'Te escribimos para agendar la reunión.' },
  { icono: MonitorPlay, titulo: 'Demo guiada en vivo', texto: 'Recorremos Lexora con datos de prueba y tus casos de uso.' },
]

const inicial: ContactoState = { status: 'idle' }

const input =
  'block h-12 w-full rounded-xl border border-white/10 bg-white/[0.04] px-4 text-base text-white placeholder:text-slate-500 outline-none transition focus:border-brand-400/60 focus:bg-white/[0.06] focus:ring-4 focus:ring-brand-500/15 aria-[invalid=true]:border-rose-400/60'

function Campo({
  id,
  label,
  opcional,
  error,
  children,
}: {
  id: string
  label: string
  opcional?: boolean
  error?: string
  children: React.ReactNode
}) {
  return (
    <div>
      <label htmlFor={id} className="mb-2 flex items-baseline justify-between text-sm font-medium text-slate-200">
        {label}
        {opcional && <span className="text-xs font-normal text-slate-500">Opcional</span>}
      </label>
      {children}
      {error && (
        <p id={`${id}-error`} className="mt-1.5 text-sm text-rose-300">
          {error}
        </p>
      )}
    </div>
  )
}

function Chips({
  name,
  opciones,
  defaultValue,
  error,
  label,
  cols,
}: {
  name: string
  opciones: readonly { valor: string; label: string }[]
  defaultValue?: string
  error?: string
  label: string
  cols: string
}) {
  return (
    <fieldset aria-describedby={error ? `${name}-error` : undefined}>
      <legend className="mb-2 text-sm font-medium text-slate-200">{label}</legend>
      <div className={`grid gap-2 ${cols}`}>
        {opciones.map((o) => (
          <label key={o.valor} className="relative cursor-pointer">
            <input type="radio" name={name} value={o.valor} defaultChecked={defaultValue === o.valor} required className="peer sr-only" />
            <span className="flex min-h-12 items-center justify-center rounded-xl border border-white/10 bg-white/[0.04] px-3 py-2 text-center text-sm text-slate-300 transition hover:border-white/20 peer-checked:border-brand-400 peer-checked:bg-brand-500/15 peer-checked:text-white peer-focus-visible:ring-4 peer-focus-visible:ring-brand-500/25">
              {o.label}
            </span>
          </label>
        ))}
      </div>
      {error && (
        <p id={`${name}-error`} className="mt-1.5 text-sm text-rose-300">
          {error}
        </p>
      )}
    </fieldset>
  )
}

function Formulario({ onReset }: { onReset: () => void }) {
  const [state, action, pending] = useActionState(enviarContacto, inicial)
  const [chars, setChars] = useState(0)
  const v = state.values ?? {}
  const e = state.errors ?? {}

  return (
    <AnimatePresence mode="wait" initial={false}>
      {state.status === 'ok' ? (
        <motion.div
          key="ok"
          initial={{ opacity: 0, scale: 0.97 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0 }}
          className="flex min-h-[34rem] flex-col items-center justify-center px-6 py-16 text-center"
          role="status"
        >
          <motion.span
            initial={{ scale: 0, rotate: -30 }}
            animate={{ scale: 1, rotate: 0 }}
            transition={{ type: 'spring', bounce: 0.5, delay: 0.1 }}
            className="grid size-20 place-items-center rounded-full bg-emerald-400/15 text-emerald-300 ring-8 ring-emerald-400/5"
          >
            <CheckCircle2 className="size-10" />
          </motion.span>
          <h3 className="mt-8 font-display text-2xl font-semibold text-white">¡Recibimos tu pedido!</h3>
          <p className="mt-3 max-w-sm text-slate-400">Te vamos a escribir por mail para coordinar el día y el horario de la demo.</p>
          <button onClick={onReset} className="mt-8 h-11 rounded-xl border border-white/15 px-5 text-sm font-medium text-white transition hover:bg-white/5">
            Enviar otro pedido
          </button>
        </motion.div>
      ) : (
        <motion.form key="form" action={action} exit={{ opacity: 0 }} className="space-y-5 p-6 sm:p-8" noValidate={false}>
          <div className="grid gap-5 sm:grid-cols-2">
            <Campo id="nombre" label="Nombre y apellido" error={e.nombre}>
              <input
                id="nombre"
                name="nombre"
                autoComplete="name"
                required
                minLength={2}
                maxLength={80}
                defaultValue={v.nombre}
                placeholder="Ana Pérez"
                aria-invalid={!!e.nombre}
                aria-describedby={e.nombre ? 'nombre-error' : undefined}
                className={input}
              />
            </Campo>
            <Campo id="email" label="Email de trabajo" error={e.email}>
              <input
                id="email"
                name="email"
                type="email"
                autoComplete="email"
                required
                maxLength={120}
                defaultValue={v.email}
                placeholder="ana@estudio.com.ar"
                aria-invalid={!!e.email}
                aria-describedby={e.email ? 'email-error' : undefined}
                className={input}
              />
            </Campo>
          </div>

          <Campo id="organizacion" label="Estudio u organización" opcional error={e.organizacion}>
            <input
              id="organizacion"
              name="organizacion"
              autoComplete="organization"
              maxLength={120}
              defaultValue={v.organizacion}
              placeholder="Pérez & Asociados"
              aria-invalid={!!e.organizacion}
              className={input}
            />
          </Campo>

          <Chips name="perfil" label="¿Cómo ejercés?" opciones={perfiles} defaultValue={v.perfil} error={e.perfil} cols="grid-cols-1 sm:grid-cols-3" />

          <Chips
            name="tamano"
            label="Tamaño del equipo"
            opciones={tamanos.map((t) => ({ valor: t, label: t }))}
            defaultValue={v.tamano}
            error={e.tamano}
            cols="grid-cols-2 sm:grid-cols-4"
          />

          <Campo id="mensaje" label="¿Qué te gustaría ver?" opcional error={e.mensaje}>
            <textarea
              id="mensaje"
              name="mensaje"
              rows={3}
              maxLength={1000}
              defaultValue={v.mensaje}
              onChange={(ev) => setChars(ev.target.value.length)}
              placeholder="Por ejemplo: cómo llevar el seguimiento de pagos de sentencia."
              className={`${input} h-auto resize-none py-3`}
            />
            <p className="mt-1 text-right text-xs tabular-nums text-slate-600">{chars}/1000</p>
          </Campo>

          {/* honeypot: invisible para personas */}
          <div aria-hidden="true" className="absolute -left-[9999px] h-0 w-0 overflow-hidden">
            <label htmlFor="sitio_web">Sitio web</label>
            <input id="sitio_web" name="sitio_web" tabIndex={-1} autoComplete="off" />
          </div>

          {/* consentimiento obligatorio (también se valida en el servidor) */}
          <div>
            <div className="flex items-start gap-3">
              <input
                id="privacidad"
                name="privacidad"
                type="checkbox"
                value="si"
                required
                defaultChecked={v.privacidad === 'si'}
                aria-invalid={!!e.privacidad}
                aria-describedby={e.privacidad ? 'privacidad-error' : undefined}
                className="mt-0.5 size-5 shrink-0 cursor-pointer rounded accent-brand-500 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-300"
              />
              <label htmlFor="privacidad" className="cursor-pointer text-sm leading-relaxed text-slate-300">
                Acepto la{' '}
                <a
                  href="/privacidad"
                  className="rounded text-brand-300 underline decoration-brand-400/40 underline-offset-4 transition hover:text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-300"
                >
                  política de privacidad
                </a>{' '}
                y la transferencia de mis datos a los proveedores indicados en ella
              </label>
            </div>
            {e.privacidad && (
              <p id="privacidad-error" className="mt-1.5 pl-8 text-sm text-rose-300">
                {e.privacidad}
              </p>
            )}
          </div>

          {state.status === 'error' && state.message && (
            <p role="alert" className="rounded-xl border border-rose-400/20 bg-rose-400/10 px-4 py-3 text-sm text-rose-200">
              {state.message}
            </p>
          )}

          <button
            type="submit"
            disabled={pending}
            className="group inline-flex h-13 w-full items-center justify-center gap-2 rounded-xl bg-white px-6 font-semibold text-ink-900 shadow-lg shadow-brand-500/20 transition hover:bg-brand-300 disabled:cursor-wait disabled:opacity-70"
          >
            {pending ? (
              <>
                <Loader2 className="size-5 animate-spin" /> Enviando…
              </>
            ) : (
              <>
                Pedir mi demo <ArrowRight className="size-4 transition group-hover:translate-x-0.5" />
              </>
            )}
          </button>
        </motion.form>
      )}
    </AnimatePresence>
  )
}

export function Contact() {
  const [vuelta, setVuelta] = useState(0)

  return (
    <section id="contacto" className="relative overflow-hidden px-4 py-24 sm:py-32">
      <div className="pointer-events-none absolute inset-x-0 bottom-0 -z-10 h-[40rem] bg-gradient-to-t from-brand-600/25 to-transparent" />
      <div className="bg-grid pointer-events-none absolute inset-0 -z-10 [mask-image:linear-gradient(to_top,black,transparent_70%)]" />

      <div className="mx-auto grid max-w-6xl 2xl:max-w-7xl gap-12 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] lg:gap-16">
        <Reveal className="lg:pt-6">
          <Eyebrow>Demo privada</Eyebrow>
          <h2 className="mt-5 font-display text-4xl font-semibold leading-[1.05] tracking-tight text-white sm:text-5xl">
            Menos tiempo buscando. <span className="text-brand-300 sm:block">Más tiempo ejerciendo.</span>
          </h2>
          <p className="mt-5 max-w-md text-lg leading-relaxed text-slate-400">
            Contanos cómo trabajás y te mostramos Lexora en una demo guiada, pensada para tu estudio o área legal.
          </p>

          <ol className="relative mt-10 space-y-6">
            <span className="absolute bottom-4 left-5 top-4 w-px bg-gradient-to-b from-brand-400/60 to-transparent" />
            {pasos.map((p) => (
              <li key={p.titulo} className="relative flex gap-4">
                <span className="relative grid size-10 shrink-0 place-items-center rounded-full border border-brand-400/30 bg-ink-900 text-brand-300">
                  <p.icono className="size-4" />
                </span>
                <div>
                  <p className="font-medium text-white">{p.titulo}</p>
                  <p className="text-sm text-slate-400">{p.texto}</p>
                </div>
              </li>
            ))}
          </ol>

          <ul className="mt-10 flex flex-wrap gap-2 text-xs text-slate-300">
            {[
              { i: Sparkles, t: 'Sin compromiso' },
              { i: ShieldCheck, t: 'Datos de prueba' },
              { i: Clock3, t: 'A tu ritmo' },
            ].map((b) => (
              <li key={b.t} className="inline-flex items-center gap-1.5 rounded-full border border-white/10 bg-white/5 px-3 py-1.5">
                <b.i className="size-3.5 text-brand-300" /> {b.t}
              </li>
            ))}
          </ul>

          {(contacto.email || contacto.linkedin) && (
            <p className="mt-8 text-sm text-slate-500">
              ¿Preferís escribirnos directo?{' '}
              {contacto.email && (
                <a href={`mailto:${contacto.email}`} className="text-brand-300 underline-offset-4 hover:underline">
                  {contacto.email}
                </a>
              )}
              {contacto.email && contacto.linkedin && ' · '}
              {contacto.linkedin && (
                <a href={contacto.linkedin} target="_blank" rel="noreferrer" className="text-brand-300 underline-offset-4 hover:underline">
                  LinkedIn
                </a>
              )}
            </p>
          )}
        </Reveal>

        <Reveal delay={0.1}>
          <div className="relative rounded-3xl bg-gradient-to-b from-brand-400/40 via-white/10 to-white/5 p-px shadow-[0_40px_120px_-30px_rgb(79_81_212/0.55)]">
            <div className="relative rounded-[calc(1.5rem-1px)] bg-ink-900/95 backdrop-blur-xl">
              <div className="flex items-center justify-between border-b border-white/5 px-6 py-4 sm:px-8">
                <p className="font-display font-semibold text-white">Pedí tu demo</p>
                <span className="inline-flex items-center gap-1.5 text-xs text-slate-400">
                  <span className="size-1.5 rounded-full bg-emerald-400" /> Respondemos por mail
                </span>
              </div>
              <Formulario key={vuelta} onReset={() => setVuelta((n) => n + 1)} />
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  )
}
