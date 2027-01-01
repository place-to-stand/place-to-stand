import Image from 'next/image'
import { STEPS } from '@/src/lib/offers'
import { team } from '@/src/lib/team'
import { RuledRow } from '@/src/components/boxes'
import { MediaFrame } from '@/src/components/patterns/media-frame'
import { Section, SectionHeading } from '@/src/components/patterns/section'
import { Reveal } from '@/src/components/primitives/animated-section'
import { BookingDialog } from '@/src/components/sections/booking-dialog'

/**
 * What the intro call (a short fit check) is. What it costs is in the page's
 * intro. Copy approved by Jason on Nov 10.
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
 * Contact's call section (#call, where every Book a call button lands), read
 * in one pass: what to expect, the button that opens the calendar, and the
 * people on the other end. The calendar itself opens over the page
 * (BookingDialog), so nothing of Google's sits in our layout.
 */
export function BookingCalendarSection() {
  return (
    <Section
      id='call'
      className='grid scroll-mt-24 gap-grid-2 lg:grid-cols-12 lg:items-start lg:gap-x-grid-2'
    >
      <div className='flex flex-col gap-stack lg:col-span-5'>
        <Reveal index={0}>
          <SectionHeading title='What to expect' />
        </Reveal>
        <Reveal index={1}>
          <ol className='flex flex-col'>
            {CALL.map((item, i) => (
              <RuledRow
                key={item.name}
                className='grid grid-cols-[auto_minmax(0,1fr)] gap-x-grid-1 py-grid-1'
              >
                <span className='font-mono text-sm text-text-muted'>
                  {i + 1}
                </span>
                <div className='flex flex-col gap-grid-half'>
                  <h3 className='type-card-title'>{item.name}</h3>
                  <p className='text-base text-pretty text-text-muted'>
                    {item.body}
                  </p>
                </div>
              </RuledRow>
            ))}
          </ol>
        </Reveal>
        <Reveal index={2}>
          <BookingDialog />
        </Reveal>
      </div>
      <Reveal index={1} className='lg:col-span-7'>
        <ul className='grid grid-cols-3 gap-grid-half sm:gap-grid-1'>
          {team.map(member => (
            <li key={member.name} className='flex flex-col gap-grid-half'>
              <MediaFrame shape='portrait'>
                <Image
                  src={member.image}
                  alt=''
                  fill
                  sizes='(min-width: 1024px) 260px, 33vw'
                  className='object-cover [object-position:50%_25%]'
                />
              </MediaFrame>
              <div className='flex flex-col gap-1'>
                {/* Phones: first names, three across. */}
                <p className='type-card-title'>
                  {member.name.split(' ')[0]}
                  <span className='max-sm:hidden'>
                    {' '}
                    {member.name.split(' ').slice(1).join(' ')}
                  </span>
                </p>
                <p className='type-fine max-sm:hidden'>{member.title}</p>
              </div>
            </li>
          ))}
        </ul>
      </Reveal>
    </Section>
  )
}
