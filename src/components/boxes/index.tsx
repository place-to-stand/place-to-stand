import type { ComponentPropsWithoutRef, ElementType, ReactNode } from 'react'
import Link from 'next/link'
import type { Route } from 'next'
import { cn } from '@/src/lib/utils'

/**
 * The site's box types. Each one owns its stroke, so a page never sets a
 * border itself (design/no-raw-border). The stroke rule:
 *
 * - Card: always a 1px border and the card fill. A link card changes only its
 *   fill on hover.
 * - Callout: something set apart from the text around it (a quote, the
 *   newsletter box). No border and no corner marks; its fill does it.
 * - Stat tile: a 1px top rule, a number and what it counts. No box.
 * - Panel: holds a form or a tool. No border; its fill sets it apart.
 * - Ruled row: a 1px top rule, one color per tone (`rule`). The ownership
 *   rows use the strong rule (2px).
 * - Chip: a 1px border around a short tag.
 *
 * 2px strokes are only for selected and focus states.
 */

type BoxProps<T extends ElementType> = {
  as?: T
  className?: string
  children?: ReactNode
} & Omit<ComponentPropsWithoutRef<T>, 'as' | 'className' | 'children'>

export const CARD = 'border border-border bg-bg-card p-card'

export function Card<T extends ElementType = 'div'>({
  as,
  className,
  children,
  ...props
}: BoxProps<T>) {
  const Tag = (as ?? 'div') as ElementType
  return (
    <Tag className={cn(CARD, className)} {...props}>
      {children}
    </Tag>
  )
}

/** A whole card that is one link. Hover changes the fill, not the stroke. */
export function LinkCard({
  href,
  className,
  children,
  ...props
}: {
  href: Route | `/${string}#${string}` | `#${string}`
  className?: string
  children: ReactNode
} & Omit<ComponentPropsWithoutRef<typeof Link>, 'href' | 'className'>) {
  return (
    <Link
      href={href as Route}
      className={cn(
        CARD,
        'group transition-colors hover:bg-bg-elevated focus-visible:focus-ring',
        className
      )}
      {...props}
    >
      {children}
    </Link>
  )
}

/** A number and what it counts, open on a hairline: one style everywhere
 *  (Home, Clients, the case study). On phones they share a row. The number is in the text color; on dark
 *  bands lime is kept for the main action. */
export function StatTile({
  value,
  label,
  className,
}: {
  value: ReactNode
  label: ReactNode
  className?: string
}) {
  return (
    <RuledRow
      className={cn(
        'grid grid-cols-[10rem_minmax(0,1fr)] items-baseline gap-grid-1 pt-grid-1 md:flex md:flex-col md:items-start',
        className
      )}
    >
      <p className='type-stat text-text'>{value}</p>
      <p className='text-base text-text-muted'>{label}</p>
    </RuledRow>
  )
}

/**
 * Something set apart from the text around it (the case study's quote, the
 * newsletter box): fill only, no stroke and no corner marks.
 */
export function Callout<T extends ElementType = 'div'>({
  as,
  className,
  children,
  ...props
}: BoxProps<T>) {
  const Tag = (as ?? 'div') as ElementType
  return (
    <Tag className={cn('bg-bg-card p-callout', className)} {...props}>
      {children}
    </Tag>
  )
}

/** Holds a form or a tool: fill only, no stroke. */
export function Panel<T extends ElementType = 'div'>({
  as,
  className,
  children,
  ...props
}: BoxProps<T>) {
  const Tag = (as ?? 'div') as ElementType
  return (
    <Tag className={cn('relative bg-bg-panel p-card', className)} {...props}>
      {children}
    </Tag>
  )
}

/** One row in a ruled list: a 1px top rule in the tone's rule color. With
 *  `strong`, the ownership rows' rule: 2px (the emphasis weight) in the line
 *  color. */
export function RuledRow<T extends ElementType = 'li'>({
  as,
  strong = false,
  className,
  children,
  ...props
}: BoxProps<T> & {
  /** The ownership rows' rule (2px). Nowhere else. */
  strong?: boolean
}) {
  const Tag = (as ?? 'li') as ElementType
  return (
    <Tag
      className={cn(
        strong ? 'border-t-2 border-line' : 'border-t border-rule',
        className
      )}
      {...props}
    >
      {children}
    </Tag>
  )
}

/** A list of RuledRows closed off by a rule under the last row (and over
 * the first, with `top`, when its items don't draw their own rules). */
export function RuledList<T extends ElementType = 'ul'>({
  as,
  top = false,
  className,
  children,
  ...props
}: BoxProps<T> & { top?: boolean }) {
  const Tag = (as ?? 'ul') as ElementType
  return (
    <Tag
      className={cn(top ? 'border-y' : 'border-b', 'border-rule', className)}
      {...props}
    >
      {children}
    </Tag>
  )
}

/** A short tag: tools, clients, a score. */
export function Chip({
  className,
  children,
}: {
  className?: string
  children: ReactNode
}) {
  return (
    <span
      className={cn(
        'border border-border px-2 py-1 text-sm text-text-muted',
        className
      )}
    >
      {children}
    </span>
  )
}

/** A ruled row that opens: the heading is always shown, its body on a
 *  click. A native details element, so it works with no script and the body
 *  stays in the page for search. For long reference text (questions, terms)
 *  that most readers skip. */
export function FoldRow({
  title,
  children,
  className,
}: {
  title: ReactNode
  children: ReactNode
  className?: string
}) {
  return (
    <RuledRow as='div' className={className}>
      <details className='group'>
        <summary className='flex cursor-pointer list-none items-center justify-between gap-grid-1 py-grid-1 type-card-title [&::-webkit-details-marker]:hidden'>
          <span>{title}</span>
          <span
            aria-hidden
            className='font-mono leading-none text-text-muted transition-transform duration-200 group-open:rotate-45'
          >
            +
          </span>
        </summary>
        <div className='max-w-3xl pb-grid-1 text-base text-text-muted'>
          {children}
        </div>
      </details>
    </RuledRow>
  )
}
