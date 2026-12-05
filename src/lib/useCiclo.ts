'use client'

import { useEffect, useRef, useState, useSyncExternalStore } from 'react'

const MQ_REDUCIDO = '(prefers-reduced-motion: reduce)'

function suscribir(cb: () => void) {
  const mq = window.matchMedia(MQ_REDUCIDO)
  mq.addEventListener('change', cb)
  return () => mq.removeEventListener('change', cb)
}

/** true si el usuario pidió menos movimiento; reactivo a cambios en vivo. En el servidor, false. */
export function useMovimientoReducido() {
  return useSyncExternalStore(suscribir, () => window.matchMedia(MQ_REDUCIDO).matches, () => false)
}

/**
 * Recorre pasos en bucle (cada uno dura lo indicado en `duraciones`), solo mientras el elemento
 * está en pantalla: al salir se pausa y no queda ningún timer corriendo de fondo.
 * Con reduced motion no anima: devuelve siempre `pasoFinal`.
 * `duraciones` tiene que ser una constante de módulo (si cambia de identidad, reinicia el timer).
 */
export function useCiclo<T extends HTMLElement>(duraciones: readonly number[], pasoFinal: number) {
  const ref = useRef<T>(null)
  const reducido = useMovimientoReducido()
  const [visible, setVisible] = useState(false)
  const [paso, setPaso] = useState(0)

  useEffect(() => {
    const el = ref.current
    if (!el) return
    const io = new IntersectionObserver(([e]) => setVisible(e.isIntersecting), { threshold: 0.3 })
    io.observe(el)
    return () => io.disconnect()
  }, [])

  useEffect(() => {
    if (!visible || reducido) return
    const t = window.setTimeout(() => setPaso((p) => (p + 1) % duraciones.length), duraciones[paso])
    return () => window.clearTimeout(t)
  }, [visible, reducido, paso, duraciones])

  return { ref, paso: reducido ? pasoFinal : paso, reducido, activo: visible && !reducido }
}
