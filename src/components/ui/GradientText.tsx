import { cn } from '@/lib/utils'

/**
 * The hero keyword style (first used on "Our Services"): logo blue → logo green.
 * One keyword per heading. Prints as solid blue (gradient text renders badly in print); inside the
 * portfolio deck that blue follows the deck theme, so it stays readable on the light PDF.
 */
export function GradientText({ children, className }: { children: React.ReactNode; className?: string }) {
  return (
    <span
      className={cn(
        'bg-gradient-to-r from-brand-blue-hi to-brand-green-hi bg-clip-text text-transparent print:bg-none print:text-[color:var(--deck-blue,#3cbaff)]',
        className,
      )}
    >
      {children}
    </span>
  )
}

/** Renders `text` with its first occurrence of `keyword` in the gradient style (plain text if absent). */
export function Highlight({ text, keyword }: { text: string; keyword?: string }) {
  const at = keyword ? text.indexOf(keyword) : -1
  if (!keyword || at < 0) return <>{text}</>
  return (
    <>
      {text.slice(0, at)}
      <GradientText>{keyword}</GradientText>
      {text.slice(at + keyword.length)}
    </>
  )
}
