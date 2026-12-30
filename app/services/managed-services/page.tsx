import type { Metadata } from 'next'
import { pageMetadata } from '@/src/lib/page-metadata'
import { Band } from '@/src/components/patterns/section'
import { BookCallGroup } from '@/src/components/primitives/cta'
import { PortalHeroShot } from '@/src/components/patterns/pieces/portal-shots'
import { Hero } from '@/src/components/sections/hero'
import { CtaBand } from '@/src/components/sections/cta-band'
import {
  ManagedCoversSection,
  ManagedFitSection,
  ManagedGetSection,
  ManagedKnowSection,
  ManagedPlansSection,
  ManagedStartSection,
} from '@/src/components/sections/managed-services'
import { JsonLd } from '@/src/components/seo/json-ld'
import { managedServicesJsonLd } from '@/src/lib/structured-data'
import {
  MANAGED_CTA,
  MANAGED_DESCRIPTION,
  MANAGED_HEADER,
  MANAGED_SERVICES_PATH,
} from '@/src/lib/managed-services'

export const metadata: Metadata = pageMetadata({
  title: 'Managed services for web apps',
  description: MANAGED_DESCRIPTION,
  path: MANAGED_SERVICES_PATH,
})

/** Managed services: what we do each month, the two plans, and how to start. */
export default function ManagedServicesPage() {
  return (
    <main id='main' className='flex-1 pt-page-start'>
      <JsonLd data={managedServicesJsonLd} />
      <Hero
        variant='page'
        sectionClassName='pb-grid-2'
        label={MANAGED_HEADER.label}
        title={MANAGED_HEADER.title}
        intro={MANAGED_HEADER.intro}
        media={<PortalHeroShot caption='Managed services' />}
        action={
          <BookCallGroup
            location='managed-hero'
            beside
            className='w-full self-start sm:w-auto'
            buttonClassName='w-full sm:w-auto'
          />
        }
      />
      <Band tone='light'>
        <ManagedFitSection />
        <ManagedGetSection />
      </Band>
      <Band tone='dark'>
        <ManagedPlansSection />
      </Band>
      <Band tone='light'>
        <ManagedCoversSection />
      </Band>
      <Band tone='dark'>
        <ManagedKnowSection />
      </Band>
      <Band tone='light'>
        <ManagedStartSection />
      </Band>
      <CtaBand
        location='managed-cta-block'
        title={MANAGED_CTA.title}
        description={MANAGED_CTA.description}
        quiet='audit'
      />
    </main>
  )
}
