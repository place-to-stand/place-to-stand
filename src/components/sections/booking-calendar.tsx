import { STEPS } from '@/src/lib/offers'
import { Section } from '@/src/components/patterns/section'
import { Reveal } from '@/src/components/primitives/animated-section'
import { CTA } from '@/src/components/primitives/cta'
import { TrackedLink } from '@/src/components/primitives/tracked-link'
import { Panel } from '@/src/components/boxes'
import { ItemGrid } from '@/src/components/patterns/item-grid'
import { BookingFrame } from '@/src/components/sections/booking-frame'

/**
 * The embeddable form of CTA.book.calendarUrl: that short link redirects to
 * this appointment schedule, and `gv=true` asks Google for the framed view.
 * If the schedule is ever recreated, follow the short link again
 * (curl -sIL) and paste the new id here.
 */
const CALENDAR_EMBED_URL =
  'https://calendar.google.com/calendar/appointments/schedules/AcZssZ2lyEHB_c_VNvlHguxzjbAEYU_SSdaKcdD-0ijvnKxsAOohqiAVJKtcZBRPyDZjYLlSzjfhWL9V?gv=true'

/**
 * What the intro call (a short fit check) is, under the calendar. What it
 * costs is in the page's intro. Copy approved by Jason on Nov 10.
 */
const CALL = [
  {
    name: 'What happens',
    body: STEPS[0].detail,
  },
  {
    name: 'Who you meet',
    body: 'The engineers who would build it. No account managers or project managers in between.',
  },
  {
    name: 'What you leave with',
    body: 'A straight answer on whether we can help, and if we can, the next step: a 1-hour discovery session.',
  },
]

/**
 * Contact's call section (#call, where every Book a call button lands): the
 * Google booking calendar first, with a plain link under it in case the frame
 * is blocked, then what happens on the call.
 */
export function BookingCalendarSection() {
  return (
    <Section
      id='call'
      // Phones: just clear the short header, so the calendar's top is in
      // view on landing. Larger screens keep the site's usual offset.
      className='flex scroll-mt-grid-3 flex-col gap-stack lg:scroll-mt-24 xl:grid xl:grid-cols-12 xl:items-start xl:gap-x-grid-2'
    >
      {/* The page title already says "Book a call.", and the calendar says the
          rest, so the heading is for screen readers. */}
      <h2 className='sr-only'>Pick a time</h2>
      <Reveal
        index={0}
        className='flex flex-col gap-grid-half xl:col-span-8 xl:col-start-5 xl:row-start-1'
      >
        <Panel className='overflow-hidden p-0'>
          <BookingFrame
            src={CALENDAR_EMBED_URL}
            title='Book a free 30-minute intro call'
          />
        </Panel>
        <p className='type-fine'>
          Calendar not loading?{' '}
          <TrackedLink
            href={CTA.book.calendarUrl}
            location='contact-calendar-fallback'
            target='_blank'
            rel='noreferrer noopener'
            className='link-inline'
          >
            Open it in a new tab.
          </TrackedLink>
        </p>
      </Reveal>
      {/* Beside the calendar on wide screens, under it below that. */}
      <Reveal index={1} className='xl:col-span-4 xl:col-start-1 xl:row-start-1'>
        <ItemGrid
          items={CALL}
          columns={3}
          className='xl:grid-cols-1 xl:gap-y-grid-1'
        />
      </Reveal>
    </Section>
  )
}
