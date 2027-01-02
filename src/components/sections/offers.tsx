import { MediaFrame } from '@/src/components/patterns/media-frame'
import Image from 'next/image'
import type { Route } from 'next'
import type { ReactNode } from 'react'
import { Reveal } from '@/src/components/primitives/animated-section'
import { Section, SectionHeading } from '@/src/components/patterns/section'
import { ArrowLink } from '@/src/components/patterns/arrow-link'
import {
  FactRows,
  ItemGrid,
  type Item,
} from '@/src/components/patterns/item-grid'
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
  after,
}: {
  id: string
  title: string
  intro: string
  /** A real screen or photo. Without one, the modules sit beside the
   *  heading: no drawn stand-in (Dec 28). */
  piece?: ReactNode
  modules: Module[]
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
        {/* The link sits under the intro, beside the picture it is about:
            as a last row of the facts it picked up their lines (Dec 30). */}
        <Reveal index={0} className='flex flex-col gap-stack lg:col-span-5'>
          <KindHeading title={title} intro={intro} />
          {after}
        </Reveal>
        <Reveal index={1} className='lg:col-span-7'>
          {piece}
        </Reveal>
      </div>
      <Reveal index={2}>
        <FactRows items={modules.map(moduleItem)} />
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
      piece={run ? <PortalModuleShot id='reports' /> : <StoreMosaic />}
      modules={offer.modules}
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
      <Reveal index={0} className='lg:col-span-7'>
        <SectionHeading
          label={DATA_HOME.label}
          title={DATA_HOME.title}
          intro={DATA_HOME.body}
        />
      </Reveal>
      {/* A dialog cut close, so a narrower column: at half the width it
          stood far taller than the words beside it. */}
      <Reveal index={1} className='lg:col-span-5'>
        <PortalModuleShot id='ai' />
      </Reveal>
    </Section>
  )
}

/** Sell online's picture: photos from stores we built, edge to edge. The
 *  main one keeps its own 16:10 shape so nothing is cut at the sides, and
 *  all three are warm, lit photos: packshots on white read cold beside it
 *  (Dec 30). */
function StoreMosaic() {
  return (
    <figure
      aria-label='Photos from client stores: Blake Brown Beauty, Officina del Bere 1397 and Betsy & Adam.'
      className='grid grid-cols-2 gap-0.5'
    >
      <MediaFrame shape='work' className='col-span-2'>
        <Image
          src='/work-blake-brown-beauty-shot.webp'
          alt=''
          fill
          sizes='(min-width: 1024px) 780px, 100vw'
          className='object-cover'
        />
      </MediaFrame>
      <MediaFrame shape='wide'>
        <Image
          src='/work-officina-del-bere-1397-photo.jpg'
          alt=''
          fill
          sizes='(min-width: 1024px) 390px, 50vw'
          className='object-cover'
        />
      </MediaFrame>
      <MediaFrame shape='wide'>
        <Image
          src='/work-betsy-adam-shot.webp'
          alt=''
          fill
          sizes='(min-width: 1024px) 390px, 50vw'
          className='object-cover'
        />
      </MediaFrame>
    </figure>
  )
}
