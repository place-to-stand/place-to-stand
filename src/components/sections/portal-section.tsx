import type { Route } from 'next'
import { Reveal } from '@/src/components/primitives/animated-section'
import { ArrowLink } from '@/src/components/patterns/arrow-link'
import { Section, SectionHeading } from '@/src/components/patterns/section'
import { TrackedLink } from '@/src/components/primitives/tracked-link'
import { RuledList, RuledRow } from '@/src/components/boxes'
import { PortalManagedWorkShot } from '@/src/components/patterns/pieces/portal-shots'

const REPO_URL = 'https://github.com/place-to-stand/place-to-stand-portal'

/**
 * "How we build" on Process: who does what on every change. Three beats
 * under the headline that names them. The animated pipeline that stood here
 * was cut Dec 26: it showed a portal flow we no longer use, in developer
 * terms.
 */
const BEATS = [
  {
    name: 'You and an engineer',
    body: 'Agree on what to build and why.',
  },
  {
    name: 'AI agents',
    body: 'Write much of the code, in a workspace sealed off from your live system.',
  },
  {
    name: 'An engineer, again',
    body: 'Reviews every change before it ships.',
  },
]

export function PortalSection() {
  return (
    <Section
      id='portal'
      className='grid scroll-mt-24 gap-stack xl:grid-cols-12 xl:items-center xl:gap-x-grid-2'
    >
      <Reveal index={0} className='flex flex-col gap-stack xl:col-span-5'>
        <SectionHeading
          label='How We Build'
          title='Humans decide. Agents build. We check.'
          intro='Working this way, we ship up to 5x faster than a traditional team. Sign in any time to see the work, your hours left and your invoices.'
        />
        <RuledList>
          {BEATS.map(beat => (
            <RuledRow
              key={beat.name}
              className='flex flex-col gap-grid-half py-grid-half'
            >
              <h3 className='type-card-title'>{beat.name}</h3>
              <p className='text-base text-text-muted'>{beat.body}</p>
            </RuledRow>
          ))}
        </RuledList>
        <div className='flex flex-wrap gap-x-grid-2 gap-y-grid-1'>
          <ArrowLink href={'/services/portal' as Route}>
            See the portal
          </ArrowLink>
          <TrackedLink
            href={REPO_URL}
            target='_blank'
            rel='noopener noreferrer'
            location='process-how-we-build'
            className='link-action'
          >
            <span className='link-label'>Read the code</span>{' '}
            <span aria-hidden className='link-out'>
              ↗
            </span>
            <span className='sr-only'> (opens in a new tab)</span>
          </TrackedLink>
        </div>
      </Reveal>
      {/* Every change starts as a task: here is one, open. */}
      <Reveal index={1} className='xl:col-span-7'>
        <PortalManagedWorkShot id='task' />
      </Reveal>
    </Section>
  )
}
