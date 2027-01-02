import { RuledRow } from '@/src/components/boxes'
import type { ReactNode } from 'react'

type LegalSectionProps = {
  index: number
  title: string
  children: ReactNode
}

/** One numbered clause on a full-width rule: the title in the left third,
 *  the words beside it at a readable measure. Stacks below lg. */
export function LegalSection({ index, title, children }: LegalSectionProps) {
  return (
    <RuledRow
      as='section'
      className='grid gap-grid-1 pt-grid-1 lg:grid-cols-12 lg:gap-x-grid-1'
    >
      <h2 className='type-card-title text-balance lg:col-span-4'>
        {index}. {title}
      </h2>
      <div className='flex max-w-3xl flex-col gap-grid-1 text-base text-text lg:col-span-8'>
        {children}
      </div>
    </RuledRow>
  )
}

/** Bulleted list, with the site's small square bullet. */
export function LegalList({ items }: { items: ReactNode[] }) {
  return (
    <ul className='flex flex-col gap-grid-half'>
      {items.map((item, index) => (
        <li key={index} className='flex items-start gap-2'>
          <span
            aria-hidden
            className='mt-2 h-1.5 w-1.5 shrink-0 bg-text-muted'
          />
          <span>{item}</span>
        </li>
      ))}
    </ul>
  )
}
