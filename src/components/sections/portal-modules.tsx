import { Reveal } from '@/src/components/primitives/animated-section'
import { Section, SectionHeading } from '@/src/components/patterns/section'
import { ItemGrid } from '@/src/components/patterns/item-grid'
import { PortalModulePiece } from '@/src/components/patterns/pieces/portal'
import { PORTAL_MODULES, type PortalModule } from '@/src/lib/portal'
import { listed } from '@/src/lib/utils'

/** The modules shown with a piece of their screen; the rest are named. */
const PICTURED = ['crm', 'tasks', 'invoices', 'client', 'ai', 'roles']

const note = ({ insteadOf }: PortalModule) =>
  insteadOf && `Instead of ${listed(insteadOf, 'or')}`

/**
 * Portal, "What's inside": six modules with one lifted-out piece of their
 * screen, then the other six by name, so the section doesn't play one note
 * twelve times. The full screens are in the carousel below. Tone: light.
 */
export function PortalModulesSection() {
  const pictured = PORTAL_MODULES.filter(m => PICTURED.includes(m.id))
  const named = PORTAL_MODULES.filter(m => !PICTURED.includes(m.id))
  return (
    <Section className='flex flex-col gap-stack'>
      <Reveal index={0}>
        <SectionHeading label='Modules' title='What’s inside.' />
      </Reveal>
      <Reveal index={1}>
        <ul className='grid grid-cols-1 gap-x-grid-1 gap-y-grid-2 md:grid-cols-2 xl:grid-cols-3'>
          {pictured.map(module => (
            <li key={module.id} className='flex min-w-0 flex-col gap-grid-1'>
              <PortalModulePiece id={module.id} />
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
      <Reveal index={2}>
        <ItemGrid
          columns={3}
          items={named.map(module => ({
            name: module.title,
            body: module.body,
            note: note(module),
          }))}
        />
      </Reveal>
    </Section>
  )
}
PortalModulesSection.tone = 'light' as const
