'use client'

import { useRef, useState } from 'react'
import { usePostHog } from 'posthog-js/react'
import { Button } from '@/src/components/primitives/button'
import { CTA } from '@/src/components/primitives/cta'
import { TrackedLink } from '@/src/components/primitives/tracked-link'

/**
 * The embeddable form of CTA.book.calendarUrl: that short link redirects to
 * this appointment schedule, and `gv=true` asks Google for the framed view.
 * If the schedule is ever recreated, follow the short link again
 * (curl -sIL) and paste the new id here.
 */
const CALENDAR_EMBED_URL =
  'https://calendar.google.com/calendar/appointments/schedules/AcZssZ2lyEHB_c_VNvlHguxzjbAEYU_SSdaKcdD-0ijvnKxsAOohqiAVJKtcZBRPyDZjYLlSzjfhWL9V?gv=true'

/**
 * The button that opens Google's booking calendar over the page. Google's
 * schedule is a white box we can't restyle and that can't tell us its
 * height, so it lives in a white sheet of its own: the sheet scrolls, the
 * frame inside never does (heights measured with a full day of times picked:
 * about 1,620px stacked under 600px wide, about 1,095px side by side), and
 * the room left under a short day is just more white sheet.
 */
export function BookingDialog() {
  const dialog = useRef<HTMLDialogElement>(null)
  const [opened, setOpened] = useState(false)
  const posthog = usePostHog()

  return (
    <>
      <Button
        type='button'
        size='lg'
        className='w-full sm:w-auto'
        onClick={() => {
          setOpened(true)
          posthog?.capture('booking_calendar_opened')
          dialog.current?.showModal()
        }}
      >
        See open times
      </Button>
      <dialog
        ref={dialog}
        aria-label='Book a free 30-minute intro call'
        className='theme-light m-auto hidden h-[calc(100dvh-var(--spacing-grid-2))] w-[min(68rem,calc(100vw-var(--spacing-grid-1)))] max-w-none flex-col overflow-hidden bg-bg-card p-0 backdrop:bg-ink/70 open:flex'
        onClick={event => {
          // A click on the backdrop lands on the dialog itself.
          if (event.target === dialog.current) dialog.current?.close()
        }}
      >
        <div className='flex items-center justify-between gap-grid-1 bg-bg-card px-grid-1 py-grid-half text-text'>
          <p className='type-fine'>
            Not loading?{' '}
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
          <Button
            type='button'
            size='sm'
            variant='outline'
            onClick={() => dialog.current?.close()}
          >
            Close
          </Button>
        </div>
        <div className='min-h-0 flex-1 overflow-y-auto overscroll-contain bg-bg-card'>
          {opened && (
            <iframe
              src={CALENDAR_EMBED_URL}
              title='Pick a time for the call'
              className='block h-[116rem] w-full border-0 min-[41rem]:h-[75rem]'
            />
          )}
        </div>
      </dialog>
    </>
  )
}
