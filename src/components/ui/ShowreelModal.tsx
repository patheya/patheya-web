'use client'

import { useEffect, useRef, useState } from 'react'
import { Play, X } from 'lucide-react'
import { cn } from '@/lib/utils'

/** Patheya showreel on the company YouTube channel (master: patheya-video/showreel-2026). */
export const SHOWREEL_YOUTUBE_ID = 'F4F_XzProyA'

/**
 * "Watch our story" button + the 60 s showreel in a native <dialog>
 * (focus trap, Esc to close and inert background come from the browser).
 * The YouTube player (privacy-enhanced domain) is only created while the dialog is open,
 * so the page loads none of YouTube's scripts until a visitor asks, and closing it stops playback.
 */
export function ShowreelModal({ className }: { className?: string }) {
  const dialogRef = useRef<HTMLDialogElement>(null)
  const [open, setOpen] = useState(false)

  const show = () => {
    setOpen(true)
    dialogRef.current?.showModal()
  }

  // Native listener: React does not reliably dispatch `close` for <dialog> (Esc, backdrop).
  useEffect(() => {
    const d = dialogRef.current
    if (!d) return
    const onClose = () => setOpen(false) // unmounts the iframe, which stops the video
    d.addEventListener('close', onClose)
    return () => d.removeEventListener('close', onClose)
  }, [])

  return (
    <>
      <button
        type="button"
        onClick={show}
        className={cn(
          'group inline-flex items-center gap-2 rounded-full bg-white/10 py-1.5 pl-1.5 pr-4 text-sm font-medium text-white ring-1 ring-inset ring-white/25 backdrop-blur transition-colors hover:bg-white/20 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-blue-hi',
          className,
        )}
      >
        <span className="inline-flex h-6 w-6 items-center justify-center rounded-full bg-gradient-to-br from-brand-green to-brand-blue text-slate-950">
          <Play className="h-3.5 w-3.5 translate-x-px fill-current" aria-hidden="true" />
        </span>
        Watch our story <span className="text-white/70">(60s)</span>
      </button>

      <dialog
        ref={dialogRef}
        onClick={(e) => {
          if (e.target === dialogRef.current) dialogRef.current?.close() // backdrop click
        }}
        aria-label="Patheya Technologies showreel"
        className="w-[min(92vw,1280px)] max-w-none overflow-visible bg-transparent p-0 backdrop:bg-slate-950/85 backdrop:backdrop-blur-sm"
      >
        <div className="relative">
          <button
            type="button"
            onClick={() => dialogRef.current?.close()}
            aria-label="Close video"
            className="absolute -top-12 right-0 inline-flex h-10 w-10 items-center justify-center rounded-full bg-white/10 text-white ring-1 ring-white/25 transition hover:bg-white/20 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-blue-hi"
          >
            <X className="h-5 w-5" aria-hidden="true" />
          </button>
          <div className="relative aspect-video w-full overflow-hidden rounded-2xl bg-black shadow-2xl shadow-black/60 ring-1 ring-white/10">
            {open && (
              <iframe
                src={`https://www.youtube-nocookie.com/embed/${SHOWREEL_YOUTUBE_ID}?autoplay=1&rel=0&modestbranding=1&playsinline=1`}
                title="Patheya Technologies showreel"
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                allowFullScreen
                className="absolute inset-0 h-full w-full"
              />
            )}
          </div>
          <p className="sr-only">
            A 60-second showreel with music and no narration: Patheya&apos;s analytics, forecasting, data
            pipeline and AI co-pilot work across finance, health care, life sciences, e-commerce, cloud
            kitchens, automobile, legal and EdTech, ending with &quot;Let&apos;s turn your data into
            decisions&quot; and connect@patheya.tech.
          </p>
        </div>
      </dialog>
    </>
  )
}
