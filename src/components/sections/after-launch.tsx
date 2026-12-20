import type { Route } from 'next'
import { Reveal } from '@/src/components/primitives/animated-section'
import { Section, SectionHeading } from '@/src/components/patterns/section'
import { ArrowLink } from '@/src/components/patterns/arrow-link'
import { NamedRows } from '@/src/components/patterns/item-grid'
import { AFTER_LAUNCH, AFTER_LAUNCH_INTRO } from '@/src/lib/offers'

/**
 * Managed services, training and more building, with an intro and the
 * #after-launch anchor (Platform). Tone: light.
 */
export function AfterLaunchSection() {
  return (
    <Section id='after-launch' className='flex scroll-mt-24 flex-col gap-stack'>
      <Reveal index={0}>
        <SectionHeading
          label='After Launch'
          title='We stay on after it ships.'
          intro={AFTER_LAUNCH_INTRO}
        />
      </Reveal>
      <Reveal index={1}>
        <NamedRows
          items={AFTER_LAUNCH.map(({ name, body, link }) => ({
            name,
            body,
            after: link && (
              <ArrowLink href={link.href as Route}>{link.label}</ArrowLink>
            ),
          }))}
        />
      </Reveal>
    </Section>
  )
}
AfterLaunchSection.tone = 'light' as const
