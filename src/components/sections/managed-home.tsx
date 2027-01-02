import type { Route } from 'next'
import { Reveal } from '@/src/components/primitives/animated-section'
import { Section, SectionHeading } from '@/src/components/patterns/section'
import { ArrowLink } from '@/src/components/patterns/arrow-link'
import { ManagedPlansTable } from '@/src/components/sections/managed-services'
import { PortalManagedWorkShot } from '@/src/components/patterns/pieces/portal-shots'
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
          label={HOME_MANAGED.label}
          title={HOME_MANAGED.title}
          intro={HOME_MANAGED.intro}
        />
      </Reveal>
      {/* The plans and one finding, tops level. */}
      <div className='grid gap-stack xl:grid-cols-12 xl:items-start xl:gap-x-grid-2'>
        <Reveal index={1} className='flex flex-col gap-grid-1 xl:col-span-5'>
          <ManagedPlansTable />
          <ArrowLink href={HOME_MANAGED.link.href as Route}>
            {HOME_MANAGED.link.label}
          </ArrowLink>
        </Reveal>
        <Reveal index={2} className='xl:col-span-7'>
          <PortalManagedWorkShot id='finding' />
        </Reveal>
      </div>
    </Section>
  )
}
ManagedHomeSection.tone = 'dark' as const
