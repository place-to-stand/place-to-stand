import { CONTACT_EMAIL, PHONE, STREET_ADDRESS } from '@/src/lib/site'
import { cn } from '@/src/lib/utils'

/**
 * The company's contact line in mono fine print: optionally the email, then
 * the phone (a tap-to-call link) and the street address, set apart by
 * middots on laptops, one per line below that. One source for the footer
 * and /contact, written exactly as on the Google Business Profile (see PHONE
 * and STREET_ADDRESS in src/lib/site.ts).
 */
export function ContactDetails({
  email = false,
  stacked = false,
  className,
}: {
  /** Lead with the email (Contact), not in the footer. */
  email?: boolean
  /** One per line at every width (the footer's brand column). */
  stacked?: boolean
  className?: string
}) {
  return (
    <address
      className={cn(
        'flex flex-col items-start gap-1 type-fine not-italic',
        !stacked && 'lg:flex-row lg:flex-wrap lg:items-baseline lg:gap-x-2',
        className
      )}
    >
      {email && (
        <>
          <a href={`mailto:${CONTACT_EMAIL}`} className='link-nav'>
            {CONTACT_EMAIL}
          </a>
          <span aria-hidden className='hidden lg:inline'>
            ·
          </span>
        </>
      )}
      <a href={PHONE.href} className='link-nav'>
        {PHONE.display}
      </a>
      {!stacked && (
        <span aria-hidden className='hidden lg:inline'>
          ·
        </span>
      )}
      <span>{STREET_ADDRESS.line}</span>
    </address>
  )
}
