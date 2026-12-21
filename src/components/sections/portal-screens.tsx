import { Reveal } from '@/src/components/primitives/animated-section'
import { Section, SectionHeading } from '@/src/components/patterns/section'
import {
  PORTAL_SCREEN_SHOTS,
  PortalScreenShot,
} from '@/src/components/patterns/pieces/portal-shots'
import { PortalCarousel } from '@/src/components/sections/portal-carousel'
import { PORTAL_SCREENS } from '@/src/lib/portal'

/**
 * Portal, "See it whole": six full screens from the portal redesign in a
 * carousel, the same app the module pictures are cropped from. Tone: dark.
 */
export function PortalScreensSection() {
  return (
    <Section className='flex flex-col gap-stack'>
      <Reveal index={0}>
        <SectionHeading
          label={PORTAL_SCREENS.label}
          title={PORTAL_SCREENS.title}
        />
      </Reveal>
      <Reveal index={1}>
        <PortalCarousel
          label='Portal screens'
          captions={PORTAL_SCREEN_SHOTS.map(shot => shot.caption)}
          slides={PORTAL_SCREEN_SHOTS.map((shot, index) => (
            <PortalScreenShot key={shot.caption} index={index} />
          ))}
        />
      </Reveal>
    </Section>
  )
}
PortalScreensSection.tone = 'dark' as const
