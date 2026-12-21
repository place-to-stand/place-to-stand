import { CONTACT_EMAIL, PHONE, STREET_ADDRESS } from '@/src/lib/site'
import { cn } from '@/src/lib/utils'

/**
 * The company's contact line in body text: optionally the email, then the
 * phone (a tap-to-call link) and the street address, set apart by middots on
 * laptops, one per line below that. One source for the footer and /contact,
 * written exactly as on the Google Business Profile (see PHONE and
 * STREET_ADDRESS in src/lib/site.ts).
 */
export function ContactDetails({
  email = false,
  stacked = false,
  className,
}: {
  /** Lead with the email (Contact), not in the footer. */
  email?: boolean
  /** One per line at every width (the footer). */
  stacked?: boolean
  className?: string
}) {
  return (
    <address
      className={cn(
        'flex flex-col items-start gap-grid-half text-base text-text-muted not-italic',
        !stacked && 'lg:flex-row lg:flex-wrap lg:items-baseline',
        className
      )}
    >
      {email && (
        <>
          <a href={`mailto:${CONTACT_EMAIL}`} className='link-nav'>
            {CONTACT_EMAIL}
          </a>
          {!stacked && (
            <span aria-hidden className='hidden lg:inline'>
              ·
            </span>
          )}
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
