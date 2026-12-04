'use client'

import Image from 'next/image'
import { useEffect, useRef, useState } from 'react'
import { Pause, Play } from 'lucide-react'
import { cn } from '@/lib/utils'

/**
 * Dark hero background shared by every hero section.
 *
 * - `poster`: a still from the same render. It's the LCP image, and the only thing phones (<768px),
 *   reduced-motion users and Save-Data connections ever load.
 * - `loop`: a muted, seamless background loop served from /videos/hero/<loop>-{720p,1080p}.{webm,mp4}.
 *   It loads after the page's `load` event, fades in once playing, pauses when scrolled out of view,
 *   and has a visible pause control (WCAG 2.2.2).
 * - With neither, renders the static brand gradient (Contact, Portfolio).
 * - A soft fade at the bottom hands the dark hero over to the next section's colour
 *   (white in light mode, `fadeDark` in dark mode). Keep the hero's bottom padding ≥ 80px (sm+) / 64px
 *   so the fade stays below the content.
 *
 * Sources: patheya-video/hero-loops (HyperFrames projects).
 */
export type HeroLoop = 'home' | 'services' | 'about'

interface HeroBackgroundProps {
  poster?: string
  loop?: HeroLoop
  /** Keep the poster as the LCP candidate (default true). */
  priority?: boolean
  className?: string
  /** Dark-mode background of the section below the hero (light mode always fades to white). */
  fadeDark?: 'slate-800' | 'slate-900' | 'slate-950'
  /** Darken the left side for left-aligned copy over a right-weighted still (Industries). */
  scrimLeft?: boolean
}

// Full class strings so Tailwind can see them.
const FADE: Record<NonNullable<HeroBackgroundProps['fadeDark']>, string> = {
  'slate-800': 'dark:via-slate-800/25 dark:to-slate-800',
  'slate-900': 'dark:via-slate-900/25 dark:to-slate-900',
  'slate-950': 'dark:via-slate-950/25 dark:to-slate-950',
}

export function HeroBackground({ poster, loop, priority = true, className, fadeDark = 'slate-950', scrimLeft = false }: HeroBackgroundProps) {
  const videoRef = useRef<HTMLVideoElement>(null)
  const [allowed, setAllowed] = useState(false)
  const [loaded, setLoaded] = useState(false)
  const [playing, setPlaying] = useState(false)
  const [paused, setPaused] = useState(false)
  const [size, setSize] = useState<'720p' | '1080p'>('1080p')

  // Decide whether this visitor gets motion at all.
  useEffect(() => {
    if (!loop) return
    const desktop = window.matchMedia('(min-width: 768px)')
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)')
    const saveData = (navigator as Navigator & { connection?: { saveData?: boolean } }).connection?.saveData === true
    const decide = () => setAllowed(desktop.matches && !reduce.matches && !saveData)
    decide()
    setSize(window.innerWidth * (window.devicePixelRatio || 1) > 1600 ? '1080p' : '720p')
    desktop.addEventListener('change', decide)
    reduce.addEventListener('change', decide)
    return () => {
      desktop.removeEventListener('change', decide)
      reduce.removeEventListener('change', decide)
    }
  }, [loop])

  // Load the video only after the page itself has loaded, so the poster stays the LCP.
  useEffect(() => {
    if (!allowed) return
    if (document.readyState === 'complete') {
      setLoaded(true)
      return
    }
    const onLoad = () => setLoaded(true)
    window.addEventListener('load', onLoad, { once: true })
    return () => window.removeEventListener('load', onLoad)
  }, [allowed])

  // Play only while on screen and not paused by the visitor.
  useEffect(() => {
    const v = videoRef.current
    if (!v || !loaded || !allowed) return
    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && !paused) v.play().catch(() => {})
        else v.pause()
      },
      { threshold: 0.05 },
    )
    io.observe(v)
    return () => io.disconnect()
  }, [loaded, allowed, paused])

  const showVideo = Boolean(loop && allowed && loaded)

  return (
    <>
      <div className={cn('absolute inset-0 overflow-hidden bg-brand-navy', className)} aria-hidden="true">
        {poster ? (
          <Image src={poster} alt="" fill priority={priority} sizes="100vw" quality={80} className="object-cover object-center" />
        ) : (
          <div
            className="absolute inset-0"
            style={{
              background:
                'radial-gradient(900px 600px at 82% 20%, rgba(0,136,209,0.22), transparent 65%),' +
                'radial-gradient(800px 560px at 10% 90%, rgba(165,219,116,0.10), transparent 65%),' +
                'linear-gradient(180deg, #06102a 0%, #040b1c 60%, #02060f 100%)',
            }}
          >
            <div
              className="absolute inset-0 opacity-[0.07]"
              style={{
                backgroundImage:
                  'linear-gradient(rgba(150,190,255,1) 1px, transparent 1px), linear-gradient(90deg, rgba(150,190,255,1) 1px, transparent 1px)',
                backgroundSize: '84px 84px',
                maskImage: 'radial-gradient(ellipse 80% 70% at 50% 40%, black, transparent 80%)',
                WebkitMaskImage: 'radial-gradient(ellipse 80% 70% at 50% 40%, black, transparent 80%)',
              }}
            />
          </div>
        )}
        {showVideo && (
          <video
            ref={videoRef}
            muted
            loop
            playsInline
            autoPlay
            preload="auto"
            tabIndex={-1}
            onPlaying={() => setPlaying(true)}
            className={cn(
              'absolute inset-0 h-full w-full object-cover object-center transition-opacity duration-1000',
              playing ? 'opacity-100' : 'opacity-0',
            )}
          >
            <source src={`/videos/hero/${loop}-${size}.webm`} type="video/webm" />
            <source src={`/videos/hero/${loop}-${size}.mp4`} type="video/mp4" />
          </video>
        )}
        {scrimLeft && <div className="absolute inset-0 bg-gradient-to-r from-brand-navy/90 via-brand-navy/60 to-transparent" />}
        <div
          className={cn(
            'absolute inset-x-0 bottom-0 h-16 bg-gradient-to-b from-transparent via-white/25 to-white sm:h-20',
            FADE[fadeDark],
          )}
        />
      </div>
      {showVideo && (
        <button
          type="button"
          onClick={() => setPaused((p) => !p)}
          aria-label={paused ? 'Play background animation' : 'Pause background animation'}
          className="absolute right-4 top-4 z-20 inline-flex h-9 w-9 items-center justify-center rounded-full border border-white/20 bg-slate-950/50 text-white/80 backdrop-blur transition hover:bg-slate-950/70 hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-blue-hi"
        >
          {paused ? <Play className="h-4 w-4" aria-hidden="true" /> : <Pause className="h-4 w-4" aria-hidden="true" />}
        </button>
      )}
    </>
  )
}
