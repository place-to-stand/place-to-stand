import type { ReactNode } from 'react'
import { Band, Section } from '@/src/components/patterns/section'
import { Hero } from '@/src/components/sections/hero'

type LegalPageProps = {
  title: string
  updated: string
  summary: string
  children: ReactNode
}

/** Privacy and Terms: the dark page title, then the clauses on a light
 *  reading band. */
export function LegalPage({
  title,
  updated,
  summary,
  children,
}: LegalPageProps) {
  return (
    <main id='main' className='flex-1 pt-page-start'>
      <Hero
        variant='page'
        sectionClassName='pb-grid-2'
        label='Legal'
        title={title}
        intro={summary}
        meta={`Last updated: ${updated}`}
      />
      <Band tone='light'>
        <Section className='flex flex-col gap-grid-2'>{children}</Section>
      </Band>
    </main>
  )
}
