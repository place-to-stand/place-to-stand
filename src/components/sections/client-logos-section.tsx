import { Section } from '@/src/components/patterns/section'
import { Reveal } from '@/src/components/primitives/animated-section'
import { ClientLogoWall } from '@/src/components/patterns/client-logo-wall'

/**
 * Homepage proof bar — the client roster, at the foot of the hero,
 * on the same dark block.
 *
 * Deliberately mute. "Who we work with" is argued one section down, by persona,
 * and a logo row that also makes a case competes with it: the roster skews
 * consumer brand, the personas target mid-market teams without engineers. So
 * this carries a label and nothing else. It registers as "real clients" in
 * passing and hands the argument off.
 *
 * The grid shows ten cells and swaps in the rest of the roster one at a time
 * (see client-logo-wall.tsx). Each cell is a fixed-height row that the mark is fitted into with
 * object-contain, so wide wordmarks and square marks share a baseline instead
 * of a bounding box. Height alone would leave a 1:1 mark towering over an 8:1
 * wordmark, so `logoScale` (see src/lib/clients.ts) knocks the heavy marks back
 * to match optical weight. Marks render as white silhouettes (or gray, per
 * `logoTone`) so client brand colors don't fight the site's muted palette.
 */
export function ClientLogosSection() {
  return (
    <Section className='pt-grid-1 pb-band-pad'>
      <div className='flex flex-col gap-label'>
        <Reveal index={0} className='flex'>
          <span className='bp-label font-mono'>Trusted by</span>
        </Reveal>

        <Reveal index={1}>
          <ClientLogoWall />
        </Reveal>
      </div>
    </Section>
  )
}
