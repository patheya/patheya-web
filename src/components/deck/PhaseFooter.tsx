import Image from 'next/image'
import { deckMeta, deckPhases, type DeckPhaseId } from '@/lib/data/portfolio-deck'
import { cn } from '@/lib/utils'

interface PhaseFooterProps {
  /** Index of the slide this footer sits on. */
  index: number
  /** Phase of every slide, in order. */
  slidePhases: DeckPhaseId[]
  onJump?: (index: number) => void
}

/**
 * Phase tracker at the bottom of every slide (and every printed page): the five sections of the
 * deck, with finished phases full, the current one filling up slide by slide, and the page number.
 */
export function PhaseFooter({ index, slidePhases, onJump }: PhaseFooterProps) {
  const total = slidePhases.length
  const current = slidePhases[index]
  const currentPhaseIndex = deckPhases.findIndex((p) => p.id === current)

  return (
    <footer className="absolute inset-x-0 bottom-0 flex h-16 items-center gap-8 border-t border-deck-line bg-deck-footer px-12">
      <div className="flex shrink-0 items-center gap-3">
        <Image src="/images/icon-dark.png" alt="" width={28} height={28} loading="eager" className="h-7 w-7" />
        <span className="text-[15px] font-medium text-deck-soft">{deckMeta.title}</span>
      </div>

      <ol className="flex flex-1 items-center gap-3" aria-label="Sections">
        {deckPhases.map((phase, p) => {
          const slides = slidePhases.map((id, i) => (id === phase.id ? i : -1)).filter((i) => i >= 0)
          const first = slides[0]
          const done = p < currentPhaseIndex
          const active = p === currentPhaseIndex
          const fill = done ? 1 : active ? (slides.indexOf(index) + 1) / slides.length : 0
          return (
            <li key={phase.id} className="flex-1">
              <button
                type="button"
                onClick={() => onJump?.(first)}
                aria-current={active ? 'step' : undefined}
                className={cn(
                  'group block w-full rounded-md px-1 pb-1 pt-1.5 text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-blue-hi',
                  onJump ? 'cursor-pointer' : 'cursor-default',
                )}
              >
                <span
                  className={cn(
                    'block truncate text-[15px] font-semibold transition-colors',
                    active ? 'text-deck-fg' : done ? 'text-deck-soft' : 'text-deck-dim group-hover:text-deck-soft',
                  )}
                >
                  {phase.label}
                </span>
                <span className="mt-1.5 block h-1 overflow-hidden rounded-full bg-deck-line">
                  <span
                    className="block h-full rounded-full bg-gradient-to-r from-brand-green to-brand-blue transition-[width] duration-500 motion-reduce:transition-none"
                    style={{ width: `${fill * 100}%` }}
                  />
                </span>
              </button>
            </li>
          )
        })}
      </ol>

      <span className="shrink-0 text-[15px] font-semibold tabular-nums text-deck-soft">
        {String(index + 1).padStart(2, '0')}
        <span className="text-deck-dim"> / {String(total).padStart(2, '0')}</span>
      </span>
    </footer>
  )
}
