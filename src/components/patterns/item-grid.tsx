import type { Route } from 'next'
import type { ReactNode } from 'react'
import { RuledList, RuledRow } from '@/src/components/boxes'
import { ArrowLink } from '@/src/components/patterns/arrow-link'
import { cn } from '@/src/lib/utils'

/**
 * Short items side by side, each open on a rule: a name, a line or two, and
 * at most one quiet note ("Instead of HubSpot or Pipedrive"). No boxes: the
 * name is the hierarchy. For things that run long or uneven, use NamedRows.
 */
export type Item = {
  name: string
  body: string
  note?: string
  /** Where to read more: a page, or a section on this one. */
  link?: { label: string; href: `/${string}` }
}

export function ItemGrid({
  items,
  columns,
  numbered = false,
  after,
  className,
}: {
  items: Item[]
  /** Across on laptops. Two across on tablets, one on phones. */
  columns: 2 | 3 | 4
  /** Steps in an order: each opens with its number. */
  numbered?: boolean
  /** A last cell, e.g. a link. */
  after?: ReactNode
  /** Layout from the section, e.g. one column beside a tall neighbor. */
  className?: string
}) {
  const List = numbered ? 'ol' : 'ul'
  return (
    <List
      className={cn(
        'grid gap-x-grid-2 gap-y-grid-1 sm:grid-cols-2 sm:gap-y-grid-2',
        columns !== 2 && 'lg:grid-cols-3',
        // Four across only from 1280. Four items stay two by two until then.
        columns === 4 && 'xl:grid-cols-4',
        // Three go one to three across: two would leave a hole.
        items.length === 3 &&
          'sm:max-md:grid-cols-1 md:max-lg:grid-cols-3 md:max-lg:gap-x-grid-1',
        items.length === 4 && 'lg:max-xl:grid-cols-2',
        className
      )}
    >
      {items.map((item, i) => (
        <RuledRow
          key={item.name}
          className='flex flex-col gap-grid-half pt-grid-1'
        >
          {numbered && (
            <span className='font-mono text-sm text-text-muted'>{i + 1}</span>
          )}
          <h3 className='pb-grid-half type-card-title'>{item.name}</h3>
          <p className='text-base text-pretty wrap-anywhere text-text-muted'>
            {item.body}
          </p>
          {item.note && (
            <p className='text-sm text-pretty text-text-muted'>{item.note}</p>
          )}
          {item.link && (
            // Pushed to the bottom, so links in one row line up.
            <span className='mt-auto pt-grid-half'>
              <ArrowLink href={item.link.href as Route}>
                {item.link.label}
              </ArrowLink>
            </span>
          )}
        </RuledRow>
      ))}
      {after && <RuledRow className='pt-grid-1'>{after}</RuledRow>}
    </List>
  )
}

/** Ruled rows, the name beside its text from tablets up: for items whose
 *  lengths differ too much to stand side by side. */
export function NamedRows({
  items,
}: {
  items: { name: string; body: string; after?: ReactNode }[]
}) {
  return (
    <RuledList>
      {items.map(item => (
        <RuledRow
          key={item.name}
          className='grid gap-grid-1 py-grid-1 md:grid-cols-12 md:gap-x-grid-1'
        >
          <h3 className='type-card-title md:col-span-4'>{item.name}</h3>
          <div className='flex max-w-2xl flex-col items-start gap-grid-1 md:col-span-8'>
            <p className='text-base text-pretty wrap-anywhere text-text-muted'>
              {item.body}
            </p>
            {item.after}
          </div>
        </RuledRow>
      ))}
    </RuledList>
  )
}

/** One ruled line per item, with a small square bullet. */
export function BulletRows({ items }: { items: string[] }) {
  return (
    <RuledList>
      {items.map(item => (
        <RuledRow
          key={item}
          className='flex gap-grid-half py-grid-half text-base text-text'
        >
          <span
            aria-hidden
            className='mt-2 h-1.5 w-1.5 shrink-0 bg-text-muted'
          />
          {item}
        </RuledRow>
      ))}
    </RuledList>
  )
}

/** One ruled row per item, read across: its name, what it does, and the fact
 *  that places it (what it replaces, who it was built for). For lists where
 *  that last fact is the point. Stacks on phones. */
export function FactRows({
  items,
  after,
}: {
  items: Item[]
  after?: ReactNode
}) {
  return (
    <RuledList>
      {items.map(item => (
        <RuledRow
          key={item.name}
          className='grid gap-x-grid-2 gap-y-grid-half py-grid-1 md:grid-cols-12 md:items-baseline'
        >
          <h3 className='type-card-title md:col-span-3'>{item.name}</h3>
          <p className='text-base text-pretty text-text-muted md:col-span-5'>
            {item.body}
          </p>
          {item.note && (
            <p className='text-base text-pretty text-text md:col-span-4'>
              {item.note}
            </p>
          )}
        </RuledRow>
      ))}
      {after && <RuledRow className='py-grid-1'>{after}</RuledRow>}
    </RuledList>
  )
}
