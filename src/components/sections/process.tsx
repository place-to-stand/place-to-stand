/* oxlint-disable design/no-raw-border -- the timeline's own line */
import { Reveal } from '@/src/components/primitives/animated-section'
import { Section, SectionHeading } from '@/src/components/patterns/section'
import { ArrowLink } from '@/src/components/patterns/arrow-link'
import { RuledRow } from '@/src/components/boxes'
import {
  PortalModuleShot,
  PortalBoardWide,
} from '@/src/components/patterns/pieces/portal-shots'
import { BILLING, STEPS } from '@/src/lib/offers'
import { cn } from '@/src/lib/utils'

/**
 * The five steps. Variants:
 * - timeline: each step's time and name along one line, down the left edge
 *   and across the top from xl, optionally with the billing promise and a
 *   link to Process (Home). Just the facts (Dec 21); Process has the detail.
 * - rows: one ruled row per step with its full detail (Process).
 * Tone: light on Process, dark on Home (Nov 14).
 */
export function StepsSection({
  variant = 'timeline',
  showLink = true,
  showBilling = false,
  intro,
}: {
  variant?: 'timeline' | 'rows'
  showLink?: boolean
  /** Close the steps with the billing promise (timeline, Home). */
  showBilling?: boolean
  /** A line under the title (timeline; Home). */
  intro?: string
}) {
  return variant === 'rows' ? (
    <StepsRows />
  ) : (
    <StepsTimeline
      showLink={showLink}
      showBilling={showBilling}
      intro={intro}
    />
  )
}
/** Light on Process; dark on Home (Nov 14). */
StepsSection.tone = 'light' as const

function StepsTimeline({
  showLink = true,
  showBilling = false,
  intro,
}: {
  showLink?: boolean
  /** Close the steps with the billing promise (Home). */
  showBilling?: boolean
  intro?: string
}) {
  return (
    <Section className='flex flex-col gap-stack'>
      {/* From lg the intro sits beside the title, its last line level with
          the title's, so the steps start higher. */}
      <Reveal index={0} className='grid gap-intro lg:grid-cols-2 lg:items-end'>
        <SectionHeading
          label='How It Works'
          title='From first call to first release.'
        />
        {intro && <p className='max-w-xl type-intro text-pretty'>{intro}</p>}
      </Reveal>
      <Reveal index={1}>
        <ol className='grid xl:grid-cols-5'>
          {STEPS.map((step, i) => (
            <li
              key={step.number}
              className='relative grid gap-grid-1 pb-grid-2 pl-grid-2 last:pb-0 md:grid-cols-[15rem_minmax(0,1fr)] lg:grid-cols-[18rem_minmax(0,1fr)] xl:flex xl:flex-col xl:gap-grid-2 xl:pt-grid-2 xl:pr-grid-1 xl:pb-0 xl:pl-0'
            >
              <TimelineMark first={i === 0} last={i === STEPS.length - 1} />
              {/* How long it takes is what the eye runs along the line. */}
              <span className='type-time'>{step.time}</span>
              <h3 className='type-card-title'>{step.name}</h3>
            </li>
          ))}
        </ol>
      </Reveal>
      {/* Home: the project board the steps run on, full width. */}
      {showBilling && (
        <Reveal index={2}>
          <PortalBoardWide />
        </Reveal>
      )}
      {(showBilling || showLink) && (
        <Reveal
          index={2}
          className='flex flex-col gap-grid-2 md:flex-row md:items-baseline md:justify-between'
        >
          {showBilling && (
            <p className='max-w-3xl text-base text-pretty text-text-muted'>
              {BILLING}
            </p>
          )}
          {showLink && (
            <ArrowLink href='/process' className='shrink-0'>
              See the full process
            </ArrowLink>
          )}
        </Reveal>
      )}
    </Section>
  )
}

/** A step's square on the line, and the line on to the next one: down the
 *  left edge, or along the top from xl. Only the first square is lime, where
 *  the work starts. The last step's line is dashed, because the work keeps
 *  going. */
function TimelineMark({ first, last }: { first: boolean; last: boolean }) {
  return (
    <span aria-hidden className='contents'>
      <span
        className={cn(
          'absolute top-0 bottom-0 left-1.5 border-l border-line md:top-1 md:-bottom-1 xl:top-1.5 xl:right-0 xl:bottom-auto xl:left-0 xl:border-t xl:border-l-0',
          last && 'border-dashed'
        )}
      />
      <span
        className={cn(
          'absolute top-0 left-0 size-3 md:top-1 xl:top-0',
          first ? 'bg-accent-line' : 'bg-text-muted'
        )}
      />
    </span>
  )
}

function StepsRows() {
  return (
    <Section className='grid gap-stack xl:grid-cols-12 xl:gap-x-grid-2'>
      <div className='flex flex-col gap-stack xl:col-span-6'>
        <Reveal index={0}>
          <SectionHeading
            label='The Steps'
            title='Five steps, each with a time.'
          />
        </Reveal>
        <Reveal index={1}>
          <ol className='flex flex-col'>
            {STEPS.map(step => (
              <RuledRow
                key={step.number}
                className='grid gap-grid-half py-grid-1 last:pb-0 md:grid-cols-[12rem_minmax(0,1fr)] md:gap-x-grid-1'
              >
                {/* The time leads, as on Home. */}
                <span className='type-time'>{step.time}</span>
                <div className='flex flex-col gap-grid-half'>
                  <h3 className='type-card-title'>{step.name}</h3>
                  <p className='text-base text-pretty text-text-muted'>
                    {step.detail}
                  </p>
                </div>
              </RuledRow>
            ))}
          </ol>
        </Reveal>
      </div>
      {/* What the client sees from the first release on: their own page in
          the portal. It stays in view while the steps scroll past. */}
      <Reveal index={2} className='xl:col-span-6'>
        <div className='xl:sticky xl:top-grid-5'>
          <PortalModuleShot id='client' />
        </div>
      </Reveal>
    </Section>
  )
}
