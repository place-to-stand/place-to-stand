import { Band } from '@/src/components/patterns/section'
import { CtaBand } from '@/src/components/sections/cta-band'
import {
  DataHomeSection,
  OfferDetail,
  SeniorHelpSection,
} from '@/src/components/sections/offers'
import { OwnershipSection } from '@/src/components/sections/ownership'
import { AfterLaunchSection } from '@/src/components/sections/after-launch'
import { JsonLd } from '@/src/components/seo/json-ld'
import { servicesJsonLd } from '@/src/lib/structured-data'
import { ItemGrid } from '@/src/components/patterns/item-grid'
import { OFFERS, PLATFORM_HEADER } from '@/src/lib/offers'
import { PLATFORM_OFFERS } from '@/src/lib/services'
import { Hero } from '@/src/components/sections/hero'

/**
 * The Services page (approved Nov 13): header with the four offers (Dec
 * 21), the three kinds of work (#run,
 * #sell, #senior-help), one home for your data, the full ownership block
 * (#own), after launch (#after-launch) and the closing band.
 */
export function OfferPageTemplate() {
  const [run, sell] = OFFERS
  return (
    <main id='main' className='flex-1 pt-page-start'>
      <JsonLd data={servicesJsonLd} />
      <Hero
        variant='page'
        sectionClassName='flex flex-col gap-stack pb-grid-2'
        label={PLATFORM_HEADER.label}
        title={PLATFORM_HEADER.title}
        intro={PLATFORM_HEADER.intro}
      >
        {/* Every offer in one place, each linking on (Dec 21). */}
        <div>
          <h2 className='sr-only'>What we do</h2>
          <ItemGrid columns={4} items={PLATFORM_OFFERS} />
        </div>
      </Hero>
      <Band tone='light'>
        <OfferDetail offer={run} />
      </Band>
      <Band tone='dark'>
        <OfferDetail offer={sell} />
      </Band>
      <Band tone='light'>
        <SeniorHelpSection />
      </Band>
      <Band tone='dark'>
        <DataHomeSection />
      </Band>
      <Band tone='lime'>
        <div id='own' className='scroll-mt-24'>
          <OwnershipSection variant='statement' />
        </div>
      </Band>
      <Band tone='light'>
        <AfterLaunchSection />
      </Band>
      <CtaBand location='platform-cta-block' />
    </main>
  )
}
