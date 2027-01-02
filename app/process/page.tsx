import type { Metadata, Route } from 'next'
import Link from 'next/link'
import { pageMetadata } from '@/src/lib/page-metadata'
import { FoldRow, RuledList } from '@/src/components/boxes'
import {
  Band,
  Section,
  SectionHeading,
} from '@/src/components/patterns/section'
import { BulletRows } from '@/src/components/patterns/item-grid'
import { Reveal } from '@/src/components/primitives/animated-section'
import { CtaBand } from '@/src/components/sections/cta-band'
import { PortalSection } from '@/src/components/sections/portal-section'
import { StepsSection } from '@/src/components/sections/process'
import { vendors } from '@/src/lib/vendors'
import { vendorIcons } from '@/src/components/primitives/vendor-icons'
import { AFTER_LAUNCH, PAYMENT, FAQ } from '@/src/lib/offers'
import { PortalHeroShot } from '@/src/components/patterns/pieces/portal-shots'
import { Hero } from '@/src/components/sections/hero'
import { OwnershipSection } from '@/src/components/sections/ownership'
import { PhotoBand } from '@/src/components/patterns/stock-photo'
import { BookCallGroup } from '@/src/components/primitives/cta'

export const metadata: Metadata = pageMetadata({
  title: 'Process',
  description:
    'How we work: a free 30-minute intro call, a one-hour discovery session, time with your team, the most important piece shipped first, then more. You pay only for people’s time.',
  path: '/process',
})

const ONCE_IT_WORKS = [
  'If you want, we keep it running for an agreed price, with a monthly email and a 30-minute check-in.',
  // Training, then keep building.
  ...AFTER_LAUNCH.slice(1).map(item => item.body),
]

export default function ProcessPage() {
  return (
    <main id='main' className='flex-1 pt-page-start'>
      <Hero
        variant='page'
        sectionClassName='pb-grid-2'
        label='Process'
        title='We start with the people, not a feature list.'
        intro='Most software fails because no one asked the people who use it. So we meet them first, ship what matters most, and build from there.'
        media={<PortalHeroShot caption='Project board' />}
        action={
          <BookCallGroup
            location='process-hero'
            beside
            className='w-full self-start sm:w-auto'
            buttonClassName='w-full sm:w-auto'
          />
        }
      />

      <Band tone='light'>
        <StepsSection variant='rows' />
      </Band>

      <Band tone='dark'>
        <PortalSection />
      </Band>

      <Band tone='light'>
        <Section className='grid gap-stack lg:grid-cols-12 lg:gap-x-grid-2'>
          <Reveal index={0} className='lg:col-span-5'>
            <SectionHeading
              label='Once It Works'
              title='You choose what happens next.'
            />
          </Reveal>
          <Reveal index={1} className='lg:col-span-7'>
            <BulletRows items={ONCE_IT_WORKS} />
          </Reveal>
        </Section>
      </Band>

      <Band tone='lime'>
        <OwnershipSection
          variant='statement'
          label='How You Pay'
          title={PAYMENT.title}
          items={PAYMENT.lines.map(body => ({ body }))}
        />
      </Band>

      <PhotoBand src='/stock/tech-1.jpg'>
        <Section className='flex flex-col gap-stack'>
          <Reveal index={0}>
            <SectionHeading
              label='Our Stack'
              title='Our usual stack.'
              intro='The tools we reach for first, because they’re fast, safe and cheap to run.'
            />
          </Reveal>
          <Reveal index={1} className='flex flex-col gap-stack'>
            <ul className='grid grid-cols-3 gap-x-grid-half gap-y-grid-1 sm:grid-cols-5 lg:grid-cols-9'>
              {vendors.map(vendor => {
                const Icon = vendorIcons[vendor.name]
                return (
                  <li
                    key={vendor.name}
                    className='flex flex-col items-center gap-grid-half'
                  >
                    {Icon && (
                      <Icon
                        className='h-9 w-9 shrink-0 text-text'
                        aria-hidden
                      />
                    )}
                    <span className='text-sm whitespace-nowrap text-text-muted'>
                      {vendor.name}
                    </span>
                  </li>
                )
              })}
            </ul>
            <p className='max-w-2xl text-base text-text-muted'>
              We also work in what you already run, like ChatGPT, Gemini,
              Convex, AWS, Google Cloud, Google Workspace, Slack, Teams and
              Google Chat.
            </p>
          </Reveal>
        </Section>
      </PhotoBand>

      <Band tone='light'>
        <Section id='faq' className='flex scroll-mt-24 flex-col gap-stack'>
          <Reveal index={0}>
            <SectionHeading
              label='Questions'
              title='What people ask before they start.'
            />
          </Reveal>
          <Reveal index={1}>
            <RuledList as='div'>
              {FAQ.map(item => (
                <FoldRow key={item.q} title={item.q}>
                  {item.a}
                  {item.link && (
                    <>
                      {' '}
                      <Link
                        href={item.link.href as Route}
                        className='link-inline'
                      >
                        {item.link.label}
                      </Link>
                    </>
                  )}
                </FoldRow>
              ))}
            </RuledList>
          </Reveal>
        </Section>
      </Band>

      <CtaBand location='process-cta-block' />
    </main>
  )
}
