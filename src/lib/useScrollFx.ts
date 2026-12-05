'use client'

import { useSyncExternalStore } from 'react'

/**
 * Condición de los efectos ligados al scroll (escenas fijas): desktop con mouse y sin reduced-motion.
 * Es la misma media query que la variante CSS `fijo` de globals.css, así JS y CSS cambian juntos.
 * (useReducedMotion de motion no reacciona a cambios de la preferencia; matchMedia sí.)
 */
export const MQ_SCROLL_FX = '(min-width: 1024px) and (pointer: fine) and (prefers-reduced-motion: no-preference)'

function suscribir(cb: () => void) {
  const mq = window.matchMedia(MQ_SCROLL_FX)
  mq.addEventListener('change', cb)
  return () => mq.removeEventListener('change', cb)
}

/** Lectura puntual, para handlers fuera de React. */
export function scrollFxActivo() {
  return typeof window !== 'undefined' && window.matchMedia(MQ_SCROLL_FX).matches
}

/** true con la condición activa; reactivo a cambios en vivo. En el servidor, false (versión estática). */
export function useScrollFx() {
  return useSyncExternalStore(suscribir, scrollFxActivo, () => false)
}
