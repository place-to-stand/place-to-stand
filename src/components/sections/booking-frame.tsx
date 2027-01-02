'use client'

import { useEffect, useRef, useState } from 'react'
import { cn } from '@/src/lib/utils'

/**
 * Google's booking calendar in a frame. Google's page can't tell ours how
 * tall it is, and it grows by about 400px once a day is picked (the list of
 * times opens). So the frame starts at the height of the day picker and
 * opens to the full height on the first click or key press inside it: the
 * window loses focus to the frame, which is the one thing we can see.
 * If that signal never comes, the calendar scrolls inside the frame.
 *
 * Heights are measured (Jan 1 2027, busiest day 21 slots), by frame width:
 * under 600px Google stacks the picker over the times (up to 1,286 before,
 * 1,729 after); 600 to 930px it sets them side by side (up to 759 before,
 * 1,112 after); from 1,024px it shows the week's times at once (1,067), a width the page
 * never gives it.
 */
export function BookingFrame({ src, title }: { src: string; title: string }) {
  const frame = useRef<HTMLIFrameElement>(null)
  const [open, setOpen] = useState(false)

  useEffect(() => {
    const check = () => {
      if (document.activeElement === frame.current) setOpen(true)
    }
    window.addEventListener('blur', check)
    // Some browsers move focus into the frame without a blur on the window.
    const poll = window.setInterval(check, 400)
    return () => {
      window.removeEventListener('blur', check)
      window.clearInterval(poll)
    }
  }, [])

  return (
    <iframe
      ref={frame}
      src={src}
      title={title}
      loading='lazy'
      className={cn(
        'block w-full border-0 transition-[height] duration-300 ease-out motion-reduce:transition-none',
        open
          ? 'h-[104rem] max-[22.5rem]:h-[110rem] min-[41rem]:h-[70rem]'
          : 'h-[82rem] min-[41rem]:h-[49rem]'
      )}
    />
  )
}
