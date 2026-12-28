import type { Route } from 'next'
import type { ReactNode } from 'react'
import { Reveal } from '@/src/components/primitives/animated-section'
import { Section, SectionHeading } from '@/src/components/patterns/section'
import { ArrowLink } from '@/src/components/patterns/arrow-link'
import { ItemGrid, type Item } from '@/src/components/patterns/item-grid'
import { HeatonistSearchPiece } from '@/src/components/patterns/pieces/heatonist-live'
import { PortalModuleShot } from '@/src/components/patterns/pieces/portal-shots'
import {
  DATA_HOME,
  SENIOR_HELP,
  type Module,
  type Offer,
} from '@/src/lib/offers'
import { listed } from '@/src/lib/utils'

/**
 * What we build, on Services: three kinds of work, each its own section
 * (#run, #sell, #senior-help), then "One home for your data". Tone: whatever
 * band the page puts each one in; the Services template composes them.
 */

/** A Services section's title and intro, with no label: the title is the
 *  label's job here. */
function KindHeading({ title, intro }: { title: string; intro: string }) {
  return (
    <div className='flex flex-col gap-intro'>
      <h2 className='max-w-3xl type-section-title text-balance'>{title}</h2>
      <p className='max-w-2xl type-intro text-balance'>{intro}</p>
    </div>
  )
}

/** "Instead of HubSpot or Pipedrive", "Built for Heatonist and Hot Ones". */
function moduleItem({ name, job, insteadOf, builtFor }: Module): Item {
  return {
    name,
    body: job,
    note: insteadOf
      ? `Instead of ${listed(insteadOf, 'or')}`
      : builtFor && `Built for ${listed(builtFor, 'and')}`,
  }
}

/** The shared layout of the three kinds of work: heading beside
 *  a lifted-out piece, then the modules. */
function KindSection({
  id,
  title,
  intro,
  piece,
  modules,
  columns,
  after,
}: {
  id: string
  title: string
  intro: string
  /** A real screen or photo. Without one, the modules sit beside the
   *  heading: no drawn stand-in (Dec 28). */
  piece?: ReactNode
  modules: Module[]
  columns: 3 | 4
  after?: ReactNode
}) {
  if (!piece)
    return (
      <Section
        id={id}
        className='grid scroll-mt-24 grid-cols-1 gap-stack lg:grid-cols-12 lg:gap-x-grid-2'
      >
        <Reveal index={0} className='lg:col-span-5'>
          <KindHeading title={title} intro={intro} />
        </Reveal>
        <Reveal index={1} className='lg:col-span-7'>
          <ItemGrid items={modules.map(moduleItem)} columns={2} after={after} />
        </Reveal>
      </Section>
    )
  return (
    <Section id={id} className='flex scroll-mt-24 flex-col gap-stack'>
      <div className='grid grid-cols-1 gap-stack lg:grid-cols-12 lg:items-center lg:gap-x-grid-2'>
        <Reveal index={0} className='lg:col-span-5'>
          <KindHeading title={title} intro={intro} />
        </Reveal>
        <Reveal index={1} className='lg:col-span-7'>
          {piece}
        </Reveal>
      </div>
      <Reveal index={2}>
        <ItemGrid
          items={modules.map(moduleItem)}
          columns={columns}
          after={after}
        />
      </Reveal>
    </Section>
  )
}

/** Run your business (#run) or Sell online (#sell). */
export function OfferDetail({ offer }: { offer: Offer }) {
  const run = offer.slug === 'run'
  return (
    <KindSection
      id={offer.slug}
      title={offer.name}
      intro={offer.summary}
      piece={run ? <PortalModuleShot id='reports' /> : <HeatonistSearchPiece />}
      modules={offer.modules}
      columns={run ? 4 : 3}
      after={
        run ? (
          <ArrowLink href={'/services/portal' as Route}>
            See the portal it starts from
          </ArrowLink>
        ) : undefined
      }
    />
  )
}

/** Senior help for your team (#senior-help). */
export function SeniorHelpSection() {
  return (
    <KindSection
      id='senior-help'
      title={SENIOR_HELP.name}
      intro={SENIOR_HELP.summary}
      modules={SENIOR_HELP.items}
      columns={4}
    />
  )
}

/** One home for your data: the shared source under all three. */
export function DataHomeSection() {
  return (
    <Section
      id='data'
      className='grid scroll-mt-24 grid-cols-1 gap-stack lg:grid-cols-12 lg:items-center lg:gap-x-grid-2'
    >
      <Reveal index={0} className='lg:col-span-6'>
        <SectionHeading
          label={DATA_HOME.label}
          title={DATA_HOME.title}
          intro={DATA_HOME.body}
        />
      </Reveal>
      <Reveal index={1} className='lg:col-span-6'>
        <PortalModuleShot id='ai' />
      </Reveal>
    </Section>
  )
}
