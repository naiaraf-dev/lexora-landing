'use client'

import { useEffect, useState } from 'react'
import { AnimatePresence, motion } from 'motion/react'
import { Menu, X } from 'lucide-react'
import { Logo } from './ui'

const links = [
  { href: '#demos', label: 'Demos' },
  { href: '#modulos', label: 'Módulos' },
  { href: '#seguridad', label: 'Seguridad' },
  { href: '#futuro', label: 'Lo que viene' },
  { href: '#planes', label: 'Planes' },
  { href: '#faq', label: 'Preguntas' },
]

/** `base`: prefijo de los enlaces ("/" fuera de la landing, para volver a sus secciones). */
export function Nav({ base = '' }: { base?: string }) {
  const [scrolled, setScrolled] = useState(false)
  const [open, setOpen] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <header className="fixed inset-x-0 top-0 z-50 px-4 pt-3">
      <nav
        className={`mx-auto flex max-w-6xl 2xl:max-w-7xl items-center justify-between rounded-2xl px-4 py-3 transition-all duration-300 sm:px-5 ${
          scrolled ? 'border border-white/10 bg-ink-900/70 shadow-lg shadow-black/30 backdrop-blur-xl' : 'border border-transparent'
        }`}
      >
        <a href={`${base}#inicio`} aria-label="Lexora, inicio">
          <Logo className="h-5 sm:h-6" />
        </a>
        <ul className="hidden items-center gap-1 lg:flex">
          {links.map((l) => (
            <li key={l.href}>
              <a href={base + l.href} className="rounded-lg px-3 py-2 text-sm text-slate-400 transition hover:bg-white/5 hover:text-white">
                {l.label}
              </a>
            </li>
          ))}
        </ul>
        <div className="flex items-center gap-2">
          <a
            href={`${base}#contacto`}
            className="hidden rounded-xl bg-white px-4 py-2 text-sm font-semibold text-ink-900 transition hover:bg-brand-300 sm:inline-flex"
          >
            Pedí una demo
          </a>
          <button
            className="grid size-11 place-items-center rounded-xl text-slate-300 hover:bg-white/5 lg:hidden"
            onClick={() => setOpen((o) => !o)}
            aria-label={open ? 'Cerrar menú' : 'Abrir menú'}
            aria-expanded={open}
          >
            {open ? <X className="size-5" /> : <Menu className="size-5" />}
          </button>
        </div>
      </nav>
      <AnimatePresence>
        {open && (
          <motion.ul
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            className="mx-auto mt-2 max-w-6xl 2xl:max-w-7xl space-y-1 rounded-2xl border border-white/10 bg-ink-900/95 p-2 backdrop-blur-xl lg:hidden"
          >
            {[...links, { href: '#contacto', label: 'Pedí una demo' }].map((l) => (
              <li key={l.href}>
                <a href={base + l.href} onClick={() => setOpen(false)} className="block rounded-xl px-4 py-3 text-slate-200 hover:bg-white/5">
                  {l.label}
                </a>
              </li>
            ))}
          </motion.ul>
        )}
      </AnimatePresence>
    </header>
  )
}
