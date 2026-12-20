import { RuledRow } from '@/src/components/boxes'
import type { ReactNode } from 'react'
import { PageHeader } from '@/src/components/patterns/section'

type LegalHeaderProps = {
  title: string
  updated: string
  summary: string
}

/** Title block shared by the privacy and terms pages. */
export function LegalHeader({ title, updated, summary }: LegalHeaderProps) {
  return (
    <PageHeader
      label='Legal'
      title={title}
      intro={summary}
      meta={`Last updated: ${updated}`}
    />
  )
}

type LegalSectionProps = {
  index: number
  title: string
  children: ReactNode
}

/** One numbered clause, using the same row-number gutter as the audit list.
 *  The rule runs full width; the words keep a readable measure. */
export function LegalSection({ index, title, children }: LegalSectionProps) {
  return (
    <RuledRow
      as='section'
      className='grid gap-grid-half pt-grid-1 md:grid-cols-[3rem_1fr] md:gap-0'
    >
      <span className='font-mono text-sm text-text-muted tabular-nums'>
        {String(index).padStart(2, '0')}
      </span>
      <div className='flex flex-col gap-grid-half'>
        <h2 className='type-card-title'>{title}</h2>
        <div className='flex max-w-3xl flex-col gap-grid-half text-base text-text-muted'>
          {children}
        </div>
      </div>
    </RuledRow>
  )
}

/** Bulleted list styled with the accent tick used elsewhere on the site. */
export function LegalList({ items }: { items: ReactNode[] }) {
  return (
    <ul className='flex flex-col gap-2'>
      {items.map((item, index) => (
        <li key={index} className='flex items-start gap-2'>
          <span aria-hidden className='mt-2 h-px w-3 shrink-0 bg-text-muted' />
          <span>{item}</span>
        </li>
      ))}
    </ul>
  )
}
