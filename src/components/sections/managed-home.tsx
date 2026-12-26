import type { Route } from 'next'
import { Reveal } from '@/src/components/primitives/animated-section'
import { Section, SectionHeading } from '@/src/components/patterns/section'
import { ArrowLink } from '@/src/components/patterns/arrow-link'
import { ManagedPlansTable } from '@/src/components/sections/managed-services'
import { PortalManagedShot } from '@/src/components/patterns/pieces/portal-shots'
import { HOME_MANAGED } from '@/src/lib/home'

/**
 * Home's Managed services (#managed, Dec 21): the offer in a sentence, the
 * same plans table as its own page, and the link there. Tone: dark.
 */
export function ManagedHomeSection() {
  return (
    <Section
      id='managed'
      className='grid scroll-mt-24 gap-stack xl:grid-cols-12 xl:items-center xl:gap-x-grid-2'
    >
      <div className='flex flex-col gap-stack xl:col-span-5'>
        <Reveal index={0}>
          <SectionHeading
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
      </div>
      <Reveal index={2} className='xl:col-span-7'>
        <PortalManagedShot />
      </Reveal>
    </Section>
  )
}
ManagedHomeSection.tone = 'dark' as const
