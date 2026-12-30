import { Hero } from '@/src/components/sections/hero'
import { ClientLogosSection } from '@/src/components/sections/client-logos-section'
import { ProofSection } from '@/src/components/sections/proof'
import { ManagedHomeSection } from '@/src/components/sections/managed-home'
import { ClientQuotesSection } from '@/src/components/sections/client-quotes'
import { SoundFamiliarSection } from '@/src/components/sections/sound-familiar'
import { WhoYouWorkWithSection } from '@/src/components/sections/who-you-work-with'
import { StepsSection } from '@/src/components/sections/process'
import { OwnershipSection } from '@/src/components/sections/ownership'
import { Band } from '@/src/components/patterns/section'
import { PhotoBand } from '@/src/components/patterns/stock-photo'
import { CtaBand } from '@/src/components/sections/cta-band'
import { HOW_IT_WORKS_HOME_INTRO } from '@/src/lib/home'

/** The Home page: hero and logos on dark, then alternating light and dark
 *  bands from the proof on (Nov 14), and the closing band. */
export function HomeTemplate() {
  return (
    // Home keeps its approved 24px from title to intro at every width.
    <main id='main' className='flex-1 [--spacing-intro:var(--spacing-grid-1)]'>
      {/* The hero and the logos are one dark block; from the proof on the
          bands alternate (Jason, Nov 14 and Dec 20: no long run of dark).
          Bands pad themselves by the section role, so content-to-content
          spacing is the same everywhere. */}
      <Hero variant='home'>
        <ClientLogosSection />
      </Hero>
      <Band tone='light'>
        <ProofSection />
      </Band>
      <PhotoBand src='/stock/wide-1.jpg'>
        <ClientQuotesSection />
      </PhotoBand>
      {/* Our most packaged offer, after the proof and the clients' words (Dec 21, 30). */}
      <Band tone='light'>
        <ManagedHomeSection />
      </Band>
      <Band tone='dark'>
        <SoundFamiliarSection />
      </Band>
      <Band tone='light'>
        <WhoYouWorkWithSection />
      </Band>
      <Band tone='dark'>
        <StepsSection showBilling intro={HOW_IT_WORKS_HOME_INTRO} />
      </Band>
      <Band tone='lime'>
        <OwnershipSection variant='statement' />
      </Band>
      <CtaBand location='home-cta-block' />
    </main>
  )
}
