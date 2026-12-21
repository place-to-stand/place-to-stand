import { Reveal } from '@/src/components/primitives/animated-section'
import { Section, SectionHeading } from '@/src/components/patterns/section'
import { PortalModuleShot } from '@/src/components/patterns/pieces/portal-shots'
import { PORTAL_MODULES, type PortalModule } from '@/src/lib/portal'
import { listed } from '@/src/lib/utils'

const note = ({ insteadOf }: PortalModule) =>
  insteadOf && `Instead of ${listed(insteadOf, 'or')}`

/**
 * Portal, "What's inside": every module with a picture of its screen,
 * cropped from the portal redesign, two to a row so the screens stay
 * readable. The full screens are in the carousel below. Tone: light.
 */
export function PortalModulesSection() {
  return (
    <Section className='flex flex-col gap-stack'>
      <Reveal index={0}>
        <SectionHeading label='Modules' title='What’s inside.' />
      </Reveal>
      <Reveal index={1}>
        <ul className='grid grid-cols-1 gap-x-grid-1 gap-y-grid-2 md:grid-cols-2'>
          {PORTAL_MODULES.map(module => (
            <li key={module.id} className='flex min-w-0 flex-col gap-grid-1'>
              <PortalModuleShot id={module.id} />
              <div className='flex flex-col gap-grid-half'>
                <h3 className='pb-grid-half type-card-title'>{module.title}</h3>
                <p className='text-base text-pretty text-text-muted'>
                  {module.body}
                </p>
                {module.insteadOf && (
                  <p className='text-sm text-text-muted'>{note(module)}</p>
                )}
              </div>
            </li>
          ))}
        </ul>
      </Reveal>
    </Section>
  )
}
PortalModulesSection.tone = 'light' as const
