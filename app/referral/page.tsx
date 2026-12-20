import type { Metadata } from 'next'
import { pageMetadata } from '@/src/lib/page-metadata'
import {
  Band,
  Section,
  SectionHeading,
} from '@/src/components/patterns/section'
import { ItemGrid, NamedRows } from '@/src/components/patterns/item-grid'
import { Hero } from '@/src/components/sections/hero'
import { RuledRow } from '@/src/components/boxes'
import { ClosingBand } from '@/src/components/sections/cta-band'
import { Button } from '@/src/components/primitives/button'
import { TrackedLink } from '@/src/components/primitives/tracked-link'
import { referralContent as c } from '@/src/lib/referral-content'

export const metadata: Metadata = pageMetadata({
  title: c.meta.title,
  description: c.meta.description,
  path: '/referral',
})

const toItem = ({ title, body }: { title: string; body: string }) => ({
  name: title,
  body,
})

export default function ReferralPage() {
  return (
    <main id='main' className='flex-1 pt-page-start'>
      <Hero
        variant='page'
        sectionClassName='flex flex-col gap-stack pb-grid-2'
        label={c.hero.label}
        title={
          <>
            {c.hero.headline}
            <a
              href='#referral-terms'
              aria-label='See referral program terms'
              className='link-inline ml-1 align-super font-mono text-[0.45em] font-normal'
            >
              *
            </a>
          </>
        }
        intro={c.hero.body}
      >
        <div className='flex flex-col gap-grid-half sm:flex-row sm:items-center sm:gap-grid-1'>
          <Button asChild size='lg' className='w-full sm:w-auto'>
            <TrackedLink href={c.join.href} location='referral-hero'>
              {c.hero.joinLabel}
            </TrackedLink>
          </Button>
          {/*
            A plain anchor rather than next/link: the target is a route handler
            that streams a file, so client-side navigation (and prefetching)
            would generate the PDF once for the router and again for the
            browser's fallback hard navigation.
          */}
          <Button
            asChild
            size='lg'
            variant='outline'
            className='w-full sm:w-auto'
          >
            <a href='/referral/pdf' download>
              {c.hero.downloadLabel}
            </a>
          </Button>
        </div>
      </Hero>

      <Band tone='light'>
        {/* How it works, with the terms behind the hero's asterisk */}
        <Section className='flex flex-col gap-stack'>
          <h2 className='type-section-title'>{c.howItWorks.label}</h2>
          <ItemGrid
            numbered
            columns={3}
            items={c.howItWorks.steps.map(toItem)}
          />
          <p
            id='referral-terms'
            className='scroll-mt-grid-4 text-base text-text-muted'
          >
            <span className='font-mono' aria-hidden>
              *
            </span>{' '}
            {c.join.note}{' '}
            <TrackedLink
              href={c.join.href}
              location='referral-join-footnote'
              className='link-inline font-semibold'
            >
              {c.join.noteCta}
            </TrackedLink>
          </p>
        </Section>
      </Band>
      <Band tone='dark'>
        {/* Who to refer, and what they say */}
        <Section className='flex flex-col gap-stack'>
          <h2 className='type-section-title'>{c.whoToSend.label}</h2>
          <ItemGrid columns={3} items={c.whoToSend.cards.map(toItem)} />
          <div className='flex flex-col gap-grid-1 pt-grid-1'>
            <h3 className='type-card-title'>{c.whoToSend.leadIn}</h3>
            <ul className='grid lg:grid-cols-2 lg:gap-x-grid-2'>
              {c.whoToSend.quotes.map(quote => (
                <RuledRow key={quote} className='py-grid-half text-base'>
                  &ldquo;{quote}&rdquo;
                </RuledRow>
              ))}
            </ul>
          </div>
        </Section>
      </Band>
      <Band tone='light'>
        {/* Who we are: what we build, the items on one line each */}
        <Section className='flex flex-col gap-stack'>
          <SectionHeading
            beside
            label={c.whoWeAre.label}
            title={c.whoWeAre.headline}
            intro={c.whoWeAre.body}
          />
          <NamedRows
            items={c.whoWeAre.services.map(service => ({
              name: service.name,
              // The dot stays with the item before it, never opening a line.
              body: service.items.join('\u00a0· '),
            }))}
          />
        </Section>
        <Section className='flex flex-col gap-stack'>
          <h2 className='type-section-title'>{c.howWeWork.label}</h2>
          <ItemGrid columns={3} items={c.howWeWork.points.map(toItem)} />
        </Section>
      </Band>
      <ClosingBand title={c.audit.heading} description={c.audit.body}>
        <Button asChild size='lg' className='w-full sm:w-auto'>
          <TrackedLink href={c.audit.href} location='referral-audit-callout'>
            {c.audit.buttonLabel}
          </TrackedLink>
        </Button>
      </ClosingBand>
    </main>
  )
}
