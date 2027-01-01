import { STEPS } from '@/src/lib/offers'
import { Section } from '@/src/components/patterns/section'
import { Reveal } from '@/src/components/primitives/animated-section'
import { CTA } from '@/src/components/primitives/cta'
import { TrackedLink } from '@/src/components/primitives/tracked-link'
import Image from 'next/image'
import { Panel, RuledRow } from '@/src/components/boxes'
import { Quote } from '@/src/components/patterns/quote'
import { heatonistCaseStudy } from '@/src/lib/case-study-heatonist'
import { MediaFrame } from '@/src/components/patterns/media-frame'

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

const SESSION_SRC = '/process-working-session-2026.jpg'
const SESSION_ALT =
  'Jason, Kris and Dave working through a problem together at one screen'

/**
 * Contact's call section (#call, where every Book a call button lands), read
 * in one pass: who is on the call, what happens on it, then the calendar.
 * Laptops put the people and the three points beside the calendar. Phones
 * keep the calendar right under the photo, with the points after it.
 */
export function BookingCalendarSection() {
  return (
    <Section
      id='call'
      className='grid scroll-mt-grid-3 gap-grid-2 md:grid-cols-12 md:gap-x-grid-2 lg:scroll-mt-24 xl:grid-rows-[auto_1fr]'
    >
      <Reveal index={0} className='md:col-span-4 md:col-start-1 md:row-start-1'>
        {/* Wide on phones so the calendar stays close, upright from tablets. */}
        <MediaFrame shape='work' className='md:hidden'>
          <Image
            src={SESSION_SRC}
            alt={SESSION_ALT}
            fill
            sizes='100vw'
            className='object-cover [object-position:50%_45%]'
          />
        </MediaFrame>
        <MediaFrame shape='portrait' className='max-md:hidden'>
          <Image
            src={SESSION_SRC}
            alt={SESSION_ALT}
            fill
            sizes='(min-width: 1280px) 420px, 33vw'
            className='object-cover [object-position:50%_50%]'
          />
        </MediaFrame>
      </Reveal>
      <Reveal
        index={1}
        className='flex flex-col gap-grid-half md:col-span-12 md:row-start-2 xl:col-span-8 xl:col-start-5 xl:row-span-2 xl:row-start-1'
      >
        <h2 className='pb-grid-half type-section-title'>Pick a time.</h2>
        {/* Sized to Google's own layout, measured with a full day of times
            picked: about 1,620px while it stacks the month over the times
            (frame under 600px wide), about 1,095px side by side. Both leave
            room for a busier day, so the frame never scrolls inside. */}
        <Panel className='overflow-hidden p-0'>
          <iframe
            src={CALENDAR_EMBED_URL}
            title='Book a free 30-minute intro call'
            loading='lazy'
            className='block h-[110rem] w-full border-0 max-[22.5rem]:h-[116rem] min-[41rem]:h-[75rem]'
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
      <Reveal
        index={2}
        className='md:col-span-8 md:col-start-5 md:row-start-1 xl:col-span-4 xl:col-start-1 xl:row-start-2'
      >
        <ol className='flex flex-col'>
          {CALL.map((item, i) => (
            <RuledRow
              key={item.name}
              className='grid grid-cols-[auto_minmax(0,1fr)] gap-x-grid-1 gap-y-grid-half py-grid-1 last:pb-0'
            >
              <span className='font-mono text-sm text-text-muted'>{i + 1}</span>
              <div className='flex flex-col gap-grid-half'>
                <h3 className='type-card-title'>{item.name}</h3>
                <p className='text-base text-pretty text-text-muted'>
                  {item.body}
                </p>
              </div>
            </RuledRow>
          ))}
        </ol>
        <div className='pt-grid-2 max-xl:hidden'>
          <Quote
            size='voice'
            text={heatonistCaseStudy.quote.text}
            name={`${heatonistCaseStudy.quote.name}, ${heatonistCaseStudy.quote.company}`}
          />
        </div>
      </Reveal>
    </Section>
  )
}
