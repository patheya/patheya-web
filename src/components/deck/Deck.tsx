'use client'

import { useCallback, useEffect, useRef, useState } from 'react'
import { ChevronLeft, ChevronRight, FileDown, Maximize, Minimize, Printer } from 'lucide-react'
import { deckMeta, deckPhases } from '@/lib/data/portfolio-deck'
import { deckSlides, SlideBackground } from './slides'
import { PhaseFooter } from './PhaseFooter'
import { cn } from '@/lib/utils'

const W = 1280
const H = 720
const BAR = 64 // control bar under the stage

/**
 * The /portfolio slide deck: a fixed 1280×720 stage scaled to fit the space below the site header.
 * Keyboard: → / PageDown / Space / Enter next · ← / PageUp previous · Home / End · 1–5 jump to a
 * section · F full screen. Touch: swipe. The URL hash (#3) opens a specific slide.
 * Print lays out every slide at 1:1, one per 1280×720 page — see globals.css. "Download PDF" keeps
 * the dark look; "Print-friendly PDF" sets data-print-theme="light" for that one print (white pages,
 * ink-light), and it is removed again after printing.
 */
export function Deck() {
  const wrapRef = useRef<HTMLElement>(null)
  const [index, setIndex] = useState(0)
  const [scale, setScale] = useState(1)
  const [height, setHeight] = useState<number | null>(null)
  const [fullscreen, setFullscreen] = useState(false)
  const [portrait, setPortrait] = useState(false)
  const total = deckSlides.length
  const slidePhases = deckSlides.map((s) => s.phase)

  const go = useCallback((i: number) => setIndex(Math.max(0, Math.min(total - 1, i))), [total])

  // Open the slide named in the URL hash (#3), and keep the hash in sync.
  useEffect(() => {
    const fromHash = () => {
      const n = parseInt(window.location.hash.slice(1), 10)
      if (n >= 1 && n <= total) setIndex(n - 1)
    }
    fromHash()
    window.addEventListener('hashchange', fromHash)
    return () => window.removeEventListener('hashchange', fromHash)
  }, [total])
  useEffect(() => {
    window.history.replaceState(null, '', `#${index + 1}`)
  }, [index])

  // Fit the stage into the space below the site header (or the whole screen in full screen).
  useEffect(() => {
    const wrap = wrapRef.current
    if (!wrap) return
    const fit = () => {
      const isFs = document.fullscreenElement === wrap
      const header = document.querySelector('header')
      const h = isFs ? window.innerHeight : Math.max(360, window.innerHeight - (header?.getBoundingClientRect().height ?? 0))
      setHeight(isFs ? null : h)
      const w = wrap.clientWidth
      const avail = (isFs ? window.innerHeight : h) - BAR
      setScale(Math.min((w - 32) / W, (avail - 16) / H))
      setPortrait(w < h * 0.9)
    }
    fit()
    const ro = new ResizeObserver(fit)
    ro.observe(wrap)
    window.addEventListener('resize', fit)
    const onFs = () => {
      setFullscreen(document.fullscreenElement === wrap)
      fit()
    }
    document.addEventListener('fullscreenchange', onFs)
    return () => {
      ro.disconnect()
      window.removeEventListener('resize', fit)
      document.removeEventListener('fullscreenchange', onFs)
    }
  }, [])

  const toggleFullscreen = useCallback(() => {
    const wrap = wrapRef.current
    if (!wrap) return
    if (document.fullscreenElement) document.exitFullscreen().catch(() => {})
    else wrap.requestFullscreen?.().catch(() => {})
  }, [])

  // Keyboard navigation.
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.altKey || e.ctrlKey || e.metaKey) return
      const t = e.target as HTMLElement | null
      if (t?.closest('input, textarea, select, [contenteditable="true"]')) return
      const onControl = Boolean(t?.closest('button, a'))
      switch (e.key) {
        case 'ArrowRight':
        case 'PageDown':
          go(index + 1)
          break
        case ' ':
        case 'Enter':
          if (onControl) return // let the focused button or link handle it
          go(index + (e.shiftKey ? -1 : 1))
          break
        case 'ArrowLeft':
        case 'PageUp':
          go(index - 1)
          break
        case 'Home':
          go(0)
          break
        case 'End':
          go(total - 1)
          break
        case 'f':
        case 'F':
          toggleFullscreen()
          break
        default:
          if (/^[1-9]$/.test(e.key)) {
            const phase = deckPhases[Number(e.key) - 1]
            if (!phase) return
            go(slidePhases.indexOf(phase.id))
            break
          }
          return
      }
      e.preventDefault()
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [index, total, go, toggleFullscreen, slidePhases])

  // Touch swipe.
  const swipeStart = useRef<{ x: number; y: number } | null>(null)
  const onPointerDown = (e: React.PointerEvent) => {
    if (e.pointerType === 'touch') swipeStart.current = { x: e.clientX, y: e.clientY }
  }
  const onPointerUp = (e: React.PointerEvent) => {
    const s = swipeStart.current
    swipeStart.current = null
    if (!s) return
    const dx = e.clientX - s.x
    if (Math.abs(dx) > 50 && Math.abs(dx) > Math.abs(e.clientY - s.y)) go(index + (dx < 0 ? 1 : -1))
  }

  // Name the saved PDF after the deck, and drop the light print theme once printing is done.
  useEffect(() => {
    let previous = ''
    const before = () => {
      previous = document.title
      const light = wrapRef.current?.dataset.printTheme === 'light'
      document.title = `Patheya Technologies – ${deckMeta.title}${light ? ' (print-friendly)' : ''}`
    }
    const after = () => {
      if (previous) document.title = previous
      if (wrapRef.current) delete wrapRef.current.dataset.printTheme
    }
    window.addEventListener('beforeprint', before)
    window.addEventListener('afterprint', after)
    return () => {
      window.removeEventListener('beforeprint', before)
      window.removeEventListener('afterprint', after)
    }
  }, [])

  const printDeck = useCallback((theme: 'dark' | 'light') => {
    const wrap = wrapRef.current
    if (!wrap) return
    if (theme === 'light') wrap.dataset.printTheme = 'light'
    else delete wrap.dataset.printTheme
    window.print()
  }, [])

  const current = deckSlides[index]
  const btn =
    'inline-flex h-10 items-center justify-center gap-2 rounded-full border border-white/15 bg-white/5 px-3 text-sm font-medium text-white transition hover:bg-white/15 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-blue-hi disabled:opacity-30 disabled:hover:bg-white/5'

  return (
    <section
      ref={wrapRef}
      aria-roledescription="slide deck"
      aria-label={`Patheya Technologies ${deckMeta.title}`}
      className="deck-wrap relative flex flex-col overflow-hidden bg-[#02060f]"
      style={{ height: height ?? '100vh' }}
      onPointerDown={onPointerDown}
      onPointerUp={onPointerUp}
    >
      <div className="deck-viewport relative flex min-h-0 flex-1 items-center justify-center overflow-hidden">
        <div
          className="deck-stage relative shrink-0 origin-center overflow-hidden rounded-lg shadow-2xl shadow-black/60 ring-1 ring-white/10"
          style={{ width: W, height: H, transform: `scale(${scale})` }}
        >
          {deckSlides.map((s, i) => (
            <div
              key={s.id}
              role="group"
              aria-roledescription="slide"
              aria-label={`${i + 1} of ${total}: ${s.title}`}
              hidden={i !== index}
              className="deck-slide absolute inset-0 animate-fade-in overflow-hidden motion-reduce:animate-none"
            >
              <SlideBackground image={s.background?.image} imageClassName={s.background?.className} />
              {s.render()}
              <PhaseFooter index={i} slidePhases={slidePhases} onJump={go} />
            </div>
          ))}
        </div>
      </div>

      <div className="deck-controls flex h-16 shrink-0 items-center justify-between gap-3 px-4 sm:px-6">
        <p className="hidden text-sm text-slate-400 xl:block">
          {portrait ? 'Rotate your phone for a larger view' : '← → to move · 1–5 jump to a section · F full screen'}
        </p>
        <div className="flex items-center gap-2 xl:absolute xl:left-1/2 xl:-translate-x-1/2">
          <button type="button" className={btn} onClick={() => go(index - 1)} disabled={index === 0} aria-label="Previous slide">
            <ChevronLeft className="h-5 w-5" aria-hidden="true" />
          </button>
          <span className="w-16 text-center text-sm tabular-nums text-slate-300">
            {index + 1} / {total}
          </span>
          <button type="button" className={btn} onClick={() => go(index + 1)} disabled={index === total - 1} aria-label="Next slide">
            <ChevronRight className="h-5 w-5" aria-hidden="true" />
          </button>
        </div>
        <div className="flex items-center gap-2">
          <button type="button" className={btn} onClick={toggleFullscreen} aria-label={fullscreen ? 'Exit full screen' : 'Full screen'}>
            {fullscreen ? <Minimize className="h-4 w-4" aria-hidden="true" /> : <Maximize className="h-4 w-4" aria-hidden="true" />}
          </button>
          <button type="button" className={cn(btn, 'px-4')} onClick={() => printDeck('dark')}>
            <FileDown className="h-4 w-4" aria-hidden="true" />
            <span className="hidden sm:inline">Download PDF</span>
            <span className="sm:hidden">PDF</span>
          </button>
          <button
            type="button"
            className={cn(btn, 'px-4')}
            onClick={() => printDeck('light')}
            title="White pages, uses far less ink when printed on paper"
          >
            <Printer className="h-4 w-4" aria-hidden="true" />
            <span className="hidden sm:inline">Print-friendly PDF</span>
            <span className="sm:hidden">Light PDF</span>
          </button>
        </div>
      </div>
      {portrait && <p className="deck-controls pb-3 text-center text-sm text-slate-400 md:hidden">Rotate your phone for a larger view</p>}

      <p className="deck-live sr-only" aria-live="polite">
        Slide {index + 1} of {total}: {current.title}
      </p>
    </section>
  )
}
