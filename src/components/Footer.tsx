'use client'

import { contacto } from '@/lib/config'
import { Logo } from './ui'

const links = [
  { href: '#demos', label: 'Demos' },
  { href: '#modulos', label: 'Módulos' },
  { href: '#seguridad', label: 'Seguridad' },
  { href: '#planes', label: 'Planes' },
  { href: '#faq', label: 'Preguntas' },
  { href: '#contacto', label: 'Contacto' },
]

/** `base`: prefijo de los enlaces a secciones ("/" fuera de la landing). */
export function Footer({ base = '' }: { base?: string }) {
  return (
    <footer className="border-t border-white/10 bg-ink-950 px-4 py-12">
      <div className="mx-auto flex max-w-6xl 2xl:max-w-7xl flex-col gap-8 md:flex-row md:items-start md:justify-between">
        <div className="max-w-sm">
          <Logo className="h-5" />
          <p className="mt-4 text-sm leading-relaxed text-slate-500">
            Gestión de expedientes judiciales para abogados, estudios jurídicos y áreas legales.
          </p>
        </div>
        <nav aria-label="Pie de página">
          <ul className="grid grid-cols-2 gap-x-10 gap-y-3 text-sm sm:grid-cols-3 md:grid-cols-2 lg:grid-cols-3">
            {links.map((l) => (
              <li key={l.href}>
                <a href={base + l.href} className="text-slate-400 transition hover:text-white">
                  {l.label}
                </a>
              </li>
            ))}
            <li>
              <a href="/privacidad" className="text-slate-400 transition hover:text-white">
                Privacidad
              </a>
            </li>
            {contacto.linkedin && (
              <li>
                <a href={contacto.linkedin} target="_blank" rel="noreferrer" className="text-slate-400 transition hover:text-white">
                  LinkedIn
                </a>
              </li>
            )}
          </ul>
        </nav>
      </div>
      <div className="mx-auto mt-10 flex max-w-6xl 2xl:max-w-7xl flex-col gap-2 border-t border-white/5 pt-6 text-xs text-slate-600 sm:flex-row sm:justify-between">
        <p>© {process.env.ANIO_BUILD} Lexora. Todos los derechos reservados.</p>
        <p>Diseñado y desarrollado por un equipo de desarrolladores full-stack.</p>
      </div>
    </footer>
  )
}
