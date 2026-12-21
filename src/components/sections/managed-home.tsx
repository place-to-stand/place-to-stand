import type { Route } from 'next'
import { Reveal } from '@/src/components/primitives/animated-section'
import { Section, SectionHeading } from '@/src/components/patterns/section'
import { ArrowLink } from '@/src/components/patterns/arrow-link'
import { ManagedPlansTable } from '@/src/components/sections/managed-services'
import { HOME_MANAGED } from '@/src/lib/home'

/**
 * Home's Managed services (#managed, Dec 21): the offer in a sentence, the
 * same plans table as its own page, and the link there. Tone: dark.
 */
export function ManagedHomeSection() {
  return (
    <Section id='managed' className='flex scroll-mt-24 flex-col gap-stack'>
      <Reveal index={0}>
        <SectionHeading
          beside
          label={HOME_MANAGED.label}
          title={HOME_MANAGED.title}
          intro={HOME_MANAGED.intro}
        />
      </Reveal>
      <Reveal index={1} className='flex flex-col gap-grid-2'>
        <ManagedPlansTable />
        <ArrowLink href={HOME_MANAGED.link.href as Route}>
          {HOME_MANAGED.link.label}
        </ArrowLink>
      </Reveal>
    </Section>
  )
}
ManagedHomeSection.tone = 'dark' as const
