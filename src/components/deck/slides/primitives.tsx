import Image from 'next/image'
import { cn } from '@/lib/utils'

/** Background shared by every slide: navy, faint grid, two soft brand glows. */
export function SlideBackground({ image, imageClassName }: { image?: string; imageClassName?: string }) {
  return (
    <div className="absolute inset-0 overflow-hidden" aria-hidden="true">
      {/* Print-friendly PDF: plain white page with a thin logo-colour bar (ink-light). */}
      <div className="deck-light-only absolute inset-0 bg-white">
        <div className="absolute inset-x-0 top-0 h-2 bg-gradient-to-r from-brand-green to-brand-blue" />
      </div>
      <div className="deck-dark-only absolute inset-0">
        <div className="absolute inset-0 bg-gradient-to-b from-[#06102a] via-[#040b1c] to-[#02060f]" />
        {image ? (
          <Image src={image} alt="" fill sizes="1280px" loading="eager" className={cn('object-cover', imageClassName)} />
        ) : (
          <>
            <div
              className="absolute inset-0 opacity-[0.06]"
              style={{
                backgroundImage:
                  'linear-gradient(rgba(150,190,255,1) 1px, transparent 1px), linear-gradient(90deg, rgba(150,190,255,1) 1px, transparent 1px)',
                backgroundSize: '80px 80px',
              }}
            />
            <div className="absolute -right-40 -top-40 h-[520px] w-[520px] rounded-full bg-brand-blue/20 blur-[120px]" />
            <div className="absolute -bottom-48 -left-40 h-[480px] w-[480px] rounded-full bg-brand-green/10 blur-[120px]" />
          </>
        )}
      </div>
    </div>
  )
}

/** Content area above the 64px phase footer. */
export function SlideBody({ className, children }: { className?: string; children: React.ReactNode }) {
  return <div className={cn('absolute inset-x-0 top-0 bottom-16 px-16 pt-14', className)}>{children}</div>
}

export function Eyebrow({ children }: { children: React.ReactNode }) {
  return <p className="text-[18px] font-semibold uppercase tracking-[0.18em] text-deck-green">{children}</p>
}

export function SlideTitle({ children, className }: { children: React.ReactNode; className?: string }) {
  return <h2 className={cn('mt-3 text-[48px] font-bold leading-[1.1] tracking-tight text-deck-fg', className)}>{children}</h2>
}

/** Text in the logo colours: green for the human half, blue for the AI half. */
export function Green({ children }: { children: React.ReactNode }) {
  return <span className="text-deck-green">{children}</span>
}
export function Blue({ children }: { children: React.ReactNode }) {
  return <span className="text-deck-blue">{children}</span>
}
