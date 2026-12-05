'use client'

import { motion, useInView } from 'motion/react'
import { forwardRef, useEffect, useRef, type ReactNode, type MouseEvent } from 'react'
import Image from 'next/image'
import { Lock } from 'lucide-react'

export function Logo({ className = 'h-6' }: { className?: string }) {
  return <Image src="/media/logo.png" alt="Lexora" width={760} height={121} priority className={`${className} w-auto select-none`} draggable={false} />
}

export function Reveal({ children, delay = 0, className = '' }: { children: ReactNode; delay?: number; className?: string }) {
  return (
    <motion.div
      className={className}
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-80px' }}
      transition={{ duration: 0.7, delay, ease: [0.22, 1, 0.36, 1] }}
    >
      {children}
    </motion.div>
  )
}

export function Eyebrow({ children }: { children: ReactNode }) {
  return (
    <span className="inline-flex items-center gap-2 rounded-full border border-brand-400/25 bg-brand-500/10 px-3 py-1 text-xs font-medium text-brand-300">
      <span className="size-1.5 rounded-full bg-brand-400" />
      {children}
    </span>
  )
}

export function SectionHeader({
  eyebrow,
  title,
  text,
  center = false,
}: {
  eyebrow: string
  title: ReactNode
  text?: ReactNode
  center?: boolean
}) {
  return (
    <Reveal className={`max-w-2xl ${center ? 'mx-auto text-center' : ''}`}>
      <Eyebrow>{eyebrow}</Eyebrow>
      <h2 className="mt-5 font-display text-3xl font-semibold leading-[1.1] tracking-tight text-white sm:text-[2.6rem]">{title}</h2>
      {text && <p className="mt-4 text-base leading-relaxed text-slate-400 sm:text-lg">{text}</p>}
    </Reveal>
  )
}

/** Actualiza --mx/--my para el efecto spotlight */
export function trackSpotlight(e: MouseEvent<HTMLElement>) {
  const r = e.currentTarget.getBoundingClientRect()
  e.currentTarget.style.setProperty('--mx', `${e.clientX - r.left}px`)
  e.currentTarget.style.setProperty('--my', `${e.clientY - r.top}px`)
}

/** Marco de navegador (barra con puntos y dirección) para mostrar el sistema. */
export const BrowserChrome = forwardRef<HTMLDivElement, { label: string; className?: string; children: ReactNode }>(function BrowserChrome(
  { label, className = '', children },
  ref,
) {
  return (
    <div
      ref={ref}
      className={`overflow-hidden rounded-2xl border border-white/10 bg-ink-900/90 shadow-[0_30px_120px_-20px_rgb(79_81_212/0.45)] ring-1 ring-white/5 ${className}`}
    >
      <div className="flex items-center gap-3 border-b border-white/5 bg-ink-850/80 px-4 py-2.5">
        <div className="flex gap-1.5">
          <span className="size-2.5 rounded-full bg-white/15" />
          <span className="size-2.5 rounded-full bg-white/15" />
          <span className="size-2.5 rounded-full bg-white/15" />
        </div>
        <div className="mx-auto flex min-w-0 items-center gap-1.5 rounded-md bg-white/5 px-3 py-1 text-[11px] text-slate-400">
          <Lock className="size-3 shrink-0 text-brand-300" />
          <span className="truncate">{label}</span>
        </div>
        <div className="w-10" />
      </div>
      {children}
    </div>
  )
})

type FrameProps = {
  src: string
  poster: string
  label?: string
  className?: string
  onEnded?: () => void
  onProgress?: (p: number) => void
  loop?: boolean
}

/** Video del sistema dentro de un marco de navegador; se reproduce solo cuando está a la vista. */
export const BrowserFrame = forwardRef<HTMLVideoElement, FrameProps>(function BrowserFrame(
  { src, poster, label = 'Lexora', className = '', onEnded, onProgress, loop = true },
  outerRef,
) {
  const wrap = useRef<HTMLDivElement>(null)
  const video = useRef<HTMLVideoElement | null>(null)
  const inView = useInView(wrap, { amount: 0.35 })

  useEffect(() => {
    const v = video.current
    if (!v) return
    if (inView) v.play().catch(() => {})
    else v.pause()
  }, [inView, src])

  return (
    <BrowserChrome ref={wrap} label={label} className={className}>
      <video
        ref={(el) => {
          video.current = el
          if (typeof outerRef === 'function') outerRef(el)
          else if (outerRef) outerRef.current = el
        }}
        key={src}
        className="block aspect-[16/9] w-full bg-ink-900 object-cover object-top"
        src={src}
        poster={poster}
        muted
        playsInline
        loop={loop}
        preload="metadata"
        onEnded={onEnded}
        onTimeUpdate={(e) => {
          const v = e.currentTarget
          if (onProgress && v.duration) onProgress(v.currentTime / v.duration)
        }}
      />
    </BrowserChrome>
  )
})
