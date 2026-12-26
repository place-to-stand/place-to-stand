import type { Route } from 'next'
import { Reveal } from '@/src/components/primitives/animated-section'
import { ArrowLink } from '@/src/components/patterns/arrow-link'
import { Section, SectionHeading } from '@/src/components/patterns/section'
import { TrackedLink } from '@/src/components/primitives/tracked-link'
import { ItemGrid } from '@/src/components/patterns/item-grid'

const REPO_URL = 'https://github.com/place-to-stand/place-to-stand-portal'

/**
 * "How we build" on Process: who does what on every change. Three beats
 * under the headline that names them. The animated pipeline that stood here
 * was cut Dec 26: it showed a portal flow we no longer use, in developer
 * terms.
 */
const BEATS = [
  {
    name: 'Humans decide.',
    body: 'You and an engineer agree on what to build and why.',
  },
  {
    name: 'Agents build.',
    body: 'AI writes much of the code, in a workspace sealed off from your live system.',
  },
  {
    name: 'We check.',
    body: 'An engineer reviews every change before it ships.',
  },
]

export function PortalSection() {
  return (
    <Section id='portal' className='flex scroll-mt-24 flex-col'>
      <Reveal index={0} className='flex flex-col gap-stack'>
        <SectionHeading
          label='How We Build'
          title='Humans decide. Agents build. We check.'
          intro='That’s how we work up to 5x faster than a traditional team. Sign in any time to see the work, your hours left and your invoices.'
          beside
        />
        <ItemGrid items={BEATS} columns={3} />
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
    </Section>
  )
}
