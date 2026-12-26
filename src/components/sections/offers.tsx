import type { Route } from 'next'
import type { ReactNode } from 'react'
import { Reveal } from '@/src/components/primitives/animated-section'
import { Section, SectionHeading } from '@/src/components/patterns/section'
import { ArrowLink } from '@/src/components/patterns/arrow-link'
import { ItemGrid, type Item } from '@/src/components/patterns/item-grid'
import { ChangeLogPiece } from '@/src/components/patterns/pieces/heatonist'
import { HeatonistSearchPiece } from '@/src/components/patterns/pieces/heatonist-live'
import { PortalModuleShot } from '@/src/components/patterns/pieces/portal-shots'
import { RuledList, RuledRow } from '@/src/components/boxes'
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

/** "Sound familiar?": visitors' own words, one per ruled row, the same in
 *  all three sections. */
function SoundFamiliar({ quotes }: { quotes: string[] }) {
  return (
    <div className='flex flex-col gap-grid-1'>
      <h3 className='type-card-title'>Sound familiar?</h3>
      <RuledList>
        {quotes.map(quote => (
          <RuledRow key={quote} className='py-grid-half'>
            <q className='type-lead'>{quote}</q>
          </RuledRow>
        ))}
      </RuledList>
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

/** The shared layout of the three kinds of work: heading and quotes beside
 *  a lifted-out piece, then the modules. */
function KindSection({
  id,
  title,
  intro,
  quotes,
  piece,
  modules,
  columns,
  after,
}: {
  id: string
  title: string
  intro: string
  quotes: string[]
  piece: ReactNode
  modules: Module[]
  columns: 3 | 4
  after?: ReactNode
}) {
  return (
    <Section id={id} className='flex scroll-mt-24 flex-col gap-stack'>
      <div className='grid grid-cols-1 gap-stack lg:grid-cols-12 lg:gap-x-grid-2'>
        <Reveal index={0} className='flex flex-col gap-stack lg:col-span-6'>
          <KindHeading title={title} intro={intro} />
          <SoundFamiliar quotes={quotes} />
        </Reveal>
        <Reveal index={1} className='lg:col-span-6 lg:self-center'>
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
      quotes={offer.quotes}
      piece={run ? <PortalModuleShot id='crm' /> : <HeatonistSearchPiece />}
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
      quotes={SENIOR_HELP.quotes}
      piece={<ChangeLogPiece />}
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
