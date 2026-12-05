'use client'

import { useEffect, useRef, useState } from 'react'

// distancia desde arriba a partir de la cual una sección cuenta como "la que se está leyendo" (nav fijo + aire)
const LINEA_LECTURA = 140

/**
 * Índice de la política de privacidad (solo desde xl). Resalta la sección visible y lleva a cada una
 * con anclas comunes: el desplazamiento lo resuelve el navegador con scroll-behavior (suave, o
 * instantáneo con reduced motion, según globals.css) y el offset del nav con scroll-margin.
 */
export function IndicePrivacidad({ secciones }: { secciones: { id: string; titulo: string }[] }) {
  const [activa, setActiva] = useState(secciones[0]?.id)
  // sección elegida con un clic: queda marcada hasta que la persona vuelva a desplazarse
  const fijada = useRef<string | null>(null)

  useEffect(() => {
    let cuadro = 0
    const medir = () => {
      cuadro = 0
      if (fijada.current) return setActiva(fijada.current)
      const y = window.scrollY
      const maximo = document.documentElement.scrollHeight - window.innerHeight
      // posición de scroll en la que cada sección llega a la línea de lectura
      const pos = secciones.map((s) => {
        const el = document.getElementById(s.id)
        return el ? el.getBoundingClientRect().top + y - LINEA_LECTURA : 0
      })
      // las que nunca llegan (página corta o pantalla alta) se reparten en el último tramo del scroll
      const k = pos.findIndex((p) => p > maximo)
      if (k !== -1) {
        const desde = k > 0 ? Math.min(pos[k - 1], maximo) : 0
        const n = pos.length - k
        for (let j = 0; j < n; j++) pos[k + j] = desde + ((maximo - desde) * (j + 1)) / n
      }
      let actual = 0
      pos.forEach((p, i) => {
        if (p <= y + 1) actual = i
      })
      setActiva(secciones[actual]?.id)
    }
    const alScroll = () => {
      if (!cuadro) cuadro = requestAnimationFrame(medir)
    }
    // un desplazamiento hecho por la persona libera la sección elegida con el clic
    const soltar = () => {
      if (!fijada.current) return
      fijada.current = null
      alScroll()
    }
    const manuales = ['wheel', 'touchstart', 'keydown'] as const
    medir()
    window.addEventListener('scroll', alScroll, { passive: true })
    window.addEventListener('resize', alScroll)
    manuales.forEach((t) => window.addEventListener(t, soltar, { passive: true }))
    return () => {
      cancelAnimationFrame(cuadro)
      window.removeEventListener('scroll', alScroll)
      window.removeEventListener('resize', alScroll)
      manuales.forEach((t) => window.removeEventListener(t, soltar))
    }
  }, [secciones])

  return (
    <nav aria-label="Índice de la política" className="sticky top-28">
      <p className="mb-4 text-[11px] font-semibold tracking-widest text-slate-500 uppercase">En esta página</p>
      <ol className="space-y-0.5 border-l border-white/10">
        {secciones.map((s, i) => {
          const esta = s.id === activa
          return (
            <li key={s.id}>
              <a
                href={`#${s.id}`}
                aria-current={esta ? 'true' : undefined}
                onClick={() => {
                  fijada.current = s.id
                  setActiva(s.id)
                }}
                className={`-ml-px flex gap-2.5 border-l-2 py-1.5 pr-2 pl-4 text-sm leading-snug transition-colors duration-200 focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-brand-400 motion-reduce:transition-none ${
                  esta ? 'border-brand-300 text-white' : 'border-transparent text-slate-400 hover:text-slate-200'
                }`}
              >
                <span className={`tabular-nums ${esta ? 'text-brand-300' : 'text-slate-600'}`}>{i + 1}.</span>
                {s.titulo}
              </a>
            </li>
          )
        })}
      </ol>
    </nav>
  )
}
