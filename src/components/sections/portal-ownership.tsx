import { Reveal } from '@/src/components/primitives/animated-section'
import { Section, SectionHeading } from '@/src/components/patterns/section'
import { RuledRow } from '@/src/components/boxes'
import { PORTAL_OWNERSHIP } from '@/src/lib/portal'

/**
 * Portal, "Yours, not a subscription": what owning your copy means, in three
 * columns on the 2px ownership rules. The hero already says it starts as a
 * copy of ours and that the code is public. Tone: light.
 */
export function PortalOwnershipSection() {
  return (
    <Section className='flex flex-col gap-stack'>
      <Reveal index={0}>
        <SectionHeading
          label={PORTAL_OWNERSHIP.label}
          title={PORTAL_OWNERSHIP.title}
        />
      </Reveal>
      <Reveal index={1}>
        <ul className='grid gap-x-grid-2 gap-y-grid-2 md:grid-cols-3'>
          {PORTAL_OWNERSHIP.items.map(item => (
            <RuledRow
              key={item.title}
              strong
              className='flex flex-col gap-grid-1 pt-grid-1'
            >
              <h3 className='type-item-title'>{item.title}</h3>
              <p className='text-base text-pretty text-text-muted'>
                {item.body}
              </p>
            </RuledRow>
          ))}
        </ul>
      </Reveal>
    </Section>
  )
}
PortalOwnershipSection.tone = 'light' as const
