'use client'

import { useEffect } from 'react'
import { AnimatePresence, motion } from 'motion/react'
import { X } from 'lucide-react'
import { demos } from '@/lib/data'

export function VideoModal({ id, onClose }: { id: string | null; onClose: () => void }) {
  const d = demos.find((x) => x.id === id)

  useEffect(() => {
    if (!id) return
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && onClose()
    document.addEventListener('keydown', onKey)
    document.body.style.overflow = 'hidden'
    return () => {
      document.removeEventListener('keydown', onKey)
      document.body.style.overflow = ''
    }
  }, [id, onClose])

  return (
    <AnimatePresence>
      {d && (
        <motion.div
          className="fixed inset-0 z-[100] grid place-items-center bg-ink-950/85 p-4 backdrop-blur-md"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          role="dialog"
          aria-modal="true"
          aria-label={d.titulo}
        >
          <motion.div
            initial={{ scale: 0.94, y: 20 }}
            animate={{ scale: 1, y: 0 }}
            exit={{ scale: 0.96, opacity: 0 }}
            transition={{ type: 'spring', bounce: 0.15, duration: 0.5 }}
            className="w-full max-w-6xl 2xl:max-w-7xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="mb-3 flex items-center justify-between gap-4">
              <h3 className="truncate font-display text-lg font-semibold text-white">{d.titulo}</h3>
              <button
                onClick={onClose}
                aria-label="Cerrar"
                className="grid size-11 shrink-0 place-items-center rounded-xl bg-white/10 text-white transition hover:bg-white/20"
              >
                <X className="size-5" />
              </button>
            </div>
            <video
              className="aspect-video w-full rounded-2xl border border-white/10 bg-black object-contain"
              src={d.video}
              poster={d.poster}
              autoPlay
              muted
              controls
              playsInline
              loop
            />
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
