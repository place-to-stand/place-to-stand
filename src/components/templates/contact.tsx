import {
  Band,
  Section,
  SectionHeading,
} from '@/src/components/patterns/section'
import { Reveal } from '@/src/components/primitives/animated-section'
import { ContactSection } from '@/src/components/sections/contact-section'
import { BookingCalendarSection } from '@/src/components/sections/booking-calendar'
import { Button } from '@/src/components/primitives/button'
import { TrackedLink } from '@/src/components/primitives/tracked-link'
import { CTA } from '@/src/components/primitives/cta'
import { Hero } from '@/src/components/sections/hero'

/** Contact: the header, the call with its calendar, the audit and the message form. */
export function ContactTemplate() {
  return (
    <main id='main' className='flex-1 pt-page-start'>
      <Hero
        variant='page'
        sectionClassName='pb-grid-2'
        label='Contact'
        title='Book a call.'
        intro={
          <>
            A free 30-minute call, no commitment. Or{' '}
            <a href='#message' className='link-inline'>
              send us a note
            </a>
            , or{' '}
            <a href='#audit' className='link-inline'>
              take the free audit
            </a>
            .
          </>
        }
      />

      <Band tone='light'>
        <BookingCalendarSection />

        {/* The heading, then the text and its button together beside it */}
        <Section
          id='audit'
          className='grid scroll-mt-24 gap-intro lg:grid-cols-2 lg:items-start'
        >
          <Reveal index={0}>
            <SectionHeading
              label='Free Audit · 2 Min'
              title='Not ready to talk?'
            />
          </Reveal>
          <Reveal index={1} className='flex flex-col items-start gap-grid-1'>
            <p className='max-w-2xl type-intro text-pretty'>
              Answer a few questions and see where software would help most. You
              get a preview on screen and the full results by email.
            </p>
            <Button
              asChild
              size='lg'
              variant='outline'
              className='w-full sm:w-auto'
            >
              <TrackedLink href={CTA.audit.href} location='contact-audit'>
                {CTA.audit.label}
              </TrackedLink>
            </Button>
          </Reveal>
        </Section>
      </Band>

      <Band tone='dark' className='pb-edge'>
        <ContactSection />
      </Band>
    </main>
  )
}
