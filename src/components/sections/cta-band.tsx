import type { ReactNode } from 'react'
import type { Route } from 'next'
import { AuditLink, BookCallGroup } from '@/src/components/primitives/cta'
import {
  AnimatedSection,
  Reveal,
} from '@/src/components/primitives/animated-section'
import { Button } from '@/src/components/primitives/button'
import { TrackedLink } from '@/src/components/primitives/tracked-link'
import { cn } from '@/src/lib/utils'

/** The closing title on Home, Platform, Process, Clients and About
 *  (approved Nov 13). */
export const CTA_BAND_TITLE = 'Tell us where it hurts most.'

/**
 * The last thing on a page: one line in the largest type on it, across the
 * full width of the window, with its action right with the words. No box
 * and no corner marks; a hairline and the blueprint dots set it apart. Put
 * it last in <main id='main'>. Most pages use CtaBand below; Referral and
 * the audit pass their own action.
 */
export function ClosingBand({
  label,
  title,
  description,
  children,
  className,
}: {
  label?: string
  title: string
  description?: string
  /** The action: a button, with at most one quiet line under it. */
  children: ReactNode
  className?: string
}) {
  return (
    <div className={cn('dots-band', className)}>
      {/* From lg the action stands at the end of the line, level with its
          last words, so the band stays short and runs into the footer. */}
      <AnimatedSection className='grid gap-grid-2 pt-grid-3 pb-grid-2 lg:grid-cols-[minmax(0,1fr)_auto] lg:items-end lg:py-grid-4'>
        <Reveal index={0} className='flex flex-col gap-grid-1'>
          {label && <span className='bp-label font-mono'>{label}</span>}
          <h2 className='max-w-[12em] type-closing-title text-balance'>
            {title}
          </h2>
          {/* Clear of the tails on the big line's g, p and y. */}
          {description && (
            <p className='max-w-2xl pt-grid-half type-intro lg:pt-grid-1'>
              {description}
            </p>
          )}
        </Reveal>
        <Reveal index={1}>{children}</Reveal>
      </AnimatedSection>
    </div>
  )
}

/** The closing band with the site's call to action. */
export function CtaBand({
  location,
  title = CTA_BAND_TITLE,
  description,
  label = 'Next Step',
  action = 'call',
  quiet = 'note',
  secondary,
}: {
  /** Analytics location for the links, e.g. 'home-cta-block'. */
  location: string
  title?: string
  description?: string
  label?: string
  /** 'call': the Book a call button with "or send us a note" beside it
   *  (every page). 'audit': the audit link alone. */
  action?: 'call' | 'audit'
  /** The quiet line beside Book a call: "or send us a note", or "or take
   *  the free audit" (Managed services). */
  quiet?: 'note' | 'audit'
  /** A second button beside Book a call, in place of the note line (Portal:
   *  "See the code"). External links open in a new tab. */
  secondary?: { label: string; href: string }
}) {
  const external = secondary?.href.startsWith('http')
  return (
    <ClosingBand label={label} title={title} description={description}>
      {action === 'audit' ? (
        <AuditLink location={location} />
      ) : (
        <div className='flex flex-col gap-grid-1 sm:flex-row sm:gap-grid-half lg:flex-col'>
          <BookCallGroup
            location={location}
            beside
            secondary={secondary ? 'none' : quiet}
            buttonClassName='w-full sm:w-auto'
          />
          {secondary && (
            <Button asChild size='lg' variant='outline'>
              <TrackedLink
                href={secondary.href as Route}
                location={location}
                {...(external
                  ? { target: '_blank', rel: 'noopener noreferrer' }
                  : {})}
              >
                {secondary.label}
              </TrackedLink>
            </Button>
          )}
        </div>
      )}
    </ClosingBand>
  )
}
