import { Band } from '@/src/components/patterns/section'
import { ContactSection } from '@/src/components/sections/contact-section'
import { BookingCalendarSection } from '@/src/components/sections/booking-calendar'
import { Hero } from '@/src/components/sections/hero'

/** Contact: the header, the call with its calendar, then the message form with the audit beside it. */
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

      <Band tone='dark'>
        <BookingCalendarSection />
      </Band>

      <Band tone='light' className='pb-edge'>
        <ContactSection />
      </Band>
    </main>
  )
}
