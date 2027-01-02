'use client'

import Image from 'next/image'
import { useId, useState } from 'react'
import { usePostHog } from 'posthog-js/react'
import { Icon, ArrowRight, ChevronDown } from '@/src/components/primitives/icon'
import { Reveal } from '@/src/components/primitives/animated-section'
import { RuledList, RuledRow } from '@/src/components/boxes'
import { ClosingBand } from '@/src/components/sections/cta-band'
import { TrackedLink } from '@/src/components/primitives/tracked-link'
import { ItemGrid } from '@/src/components/patterns/item-grid'
import { Band } from '@/src/components/patterns/section'
import { Button } from '@/src/components/primitives/button'
import { cn } from '@/src/lib/utils'
import { founders } from '@/src/lib/team'
import { WHO_YOU_WORK_WITH } from '@/src/lib/offers'
import { type Service, services } from '@/src/lib/services'
import { AuditLogoMarquee } from '@/src/components/sections/audit/audit-logo-marquee'
import { MediaFrame } from '@/src/components/patterns/media-frame'

interface AuditLandingProps {
  onStart: (location: string) => void
}

const FACETS = WHO_YOU_WORK_WITH.facets.map(f => ({
  name: f.title,
  body: f.body,
}))

const AUDIT_COVERS = [
  {
    name: 'Your business phase',
    body: 'Where you are on the journey from idea to scaled operation.',
  },
  {
    name: 'Top software opportunities',
    body: 'The highest-leverage places custom software could help.',
  },
  {
    name: 'Where to start first',
    body: 'A prioritized shortlist so you know what to build next.',
  },
  {
    name: 'Tailored recommendations',
    body: 'Specific services matched to your answers, not a generic pitch.',
  },
]

type ServiceRowProps = {
  service: Service
  isOpen: boolean
  onToggle: () => void
}

/** One capability on a rule: its name and one line, opening to the detail.
 *  The line steps aside while open, since the detail starts with it. */
function ServiceRow({ service, isOpen, onToggle }: ServiceRowProps) {
  const id = useId()
  const panelId = `${id}-panel`

  return (
    <RuledRow>
      <button
        type='button'
        id={id}
        onClick={onToggle}
        aria-expanded={isOpen}
        aria-controls={panelId}
        className='group grid w-full cursor-pointer grid-cols-[1fr_auto] items-center gap-x-grid-1 py-grid-1 text-left md:grid-cols-12'
      >
        <span className='type-card-title transition-colors group-hover:text-text-muted md:col-span-4'>
          {service.title}
        </span>
        <span
          className={cn(
            'hidden text-base text-text-muted transition-opacity md:col-span-7 md:block',
            isOpen && 'opacity-0'
          )}
        >
          {service.tagline}
        </span>
        <span className='flex justify-end'>
          <Icon
            icon={ChevronDown}
            className={cn(
              'transition-transform duration-300 ease-out',
              isOpen && 'rotate-180'
            )}
          />
        </span>
      </button>

      {/* Detail panel */}
      <div
        id={panelId}
        role='region'
        aria-labelledby={id}
        aria-hidden={!isOpen}
        className={cn(
          'grid overflow-hidden transition-all duration-500 ease-in-out',
          isOpen ? 'grid-rows-[1fr]' : 'grid-rows-[0fr] opacity-0'
        )}
      >
        <div className='overflow-hidden'>
          <div className='grid gap-grid-1 pb-grid-2 md:grid-cols-12'>
            <p className='text-base text-pretty text-text-muted md:col-span-4'>
              {service.description}
            </p>
            <ul className='flex flex-col gap-grid-half md:col-span-7'>
              {service.features.map(feature => (
                <li
                  key={feature}
                  className='flex items-start gap-2 text-base text-text-muted'
                >
                  <span
                    aria-hidden
                    className='mt-2 h-1.5 w-1.5 shrink-0 bg-text-muted'
                  />
                  {feature}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </RuledRow>
  )
}

export function AuditLandingContent({ onStart }: AuditLandingProps) {
  const posthog = usePostHog()
  const [openService, setOpenService] = useState<number | null>(null)

  const handleStart = (location: string) => {
    posthog?.capture('audit_landing_cta_click', { location })
    onStart(location)
  }

  return (
    <div>
      <div>
        <div className='flex flex-col gap-header pb-band-pad'>
          {/* Hero Block */}
          <Reveal index={0}>
            <div className='dots-hero flex flex-col items-center gap-intro text-center max-lg:[--dots-bottom:var(--spacing-grid-1)]'>
              <div className='flex flex-col items-center gap-eyebrow'>
                <span className='bp-label font-mono'>Opportunity Audit</span>
                <h1 className='max-w-3xl type-page-title text-balance'>
                  Find your biggest software opportunity
                </h1>
              </div>
              <p className='mx-auto max-w-xl type-intro text-balance'>
                Place To Stand builds custom software for businesses that have
                outgrown a stack of tools that don’t talk to each other. Take
                our free, 2-minute audit: see a preview on screen, then get the
                full results by email.
              </p>
              <Button
                type='button'
                size='lg'
                onClick={() => handleStart('hero')}
                className='mt-grid-1 px-grid-2'
              >
                Start the audit
                <Icon icon={ArrowRight} className='ml-2' />
              </Button>
            </div>
          </Reveal>

          {/* Client Trust Strip */}
          <Reveal index={1}>
            <div className='flex flex-col gap-label'>
              <span className='bp-label font-mono'>Trusted by</span>
              <div className='relative'>
                <AuditLogoMarquee />
              </div>
            </div>
          </Reveal>
        </div>
        {/* What you get first, then who is behind it and what we build: one
            light band, full width out of the page's column */}
        <Band tone='light' className='ml-[calc(50%-50vw)] w-screen'>
          <div className='mx-auto flex w-full max-w-content flex-col gap-section px-grid-1 lg:px-grid-2'>
            <Reveal index={2} className='flex flex-col gap-stack'>
              <h2 className='type-section-title'>What the audit covers</h2>
              <ItemGrid items={AUDIT_COVERS} columns={4} />
            </Reveal>

            <Reveal index={2} className='flex flex-col gap-stack'>
              <h2 className='type-section-title'>{WHO_YOU_WORK_WITH.title}</h2>
              <ItemGrid items={FACETS} columns={3} />
              {/* Team strip */}
              <div className='flex flex-wrap items-center gap-grid-1'>
                {founders.map(member => (
                  <div
                    key={member.name}
                    className='flex items-center gap-grid-half'
                  >
                    <MediaFrame
                      shape='person'
                      className='h-12 w-12 rounded-dot border border-border'
                    >
                      <Image
                        src={member.image}
                        alt={member.name}
                        fill
                        // The avatar is a fixed 48px at every breakpoint, so this is
                        // exact rather than a viewport estimate.
                        sizes='48px'
                        className='object-cover'
                      />
                    </MediaFrame>
                    <div className='flex flex-col gap-2'>
                      <p className='text-base font-semibold text-text'>
                        {member.name}
                      </p>
                      <p className='text-sm text-text-muted'>{member.title}</p>
                    </div>
                  </div>
                ))}
              </div>
            </Reveal>

            <Reveal index={3} className='flex flex-col gap-stack'>
              <h2 className='type-section-title'>What we can build for you</h2>
              <RuledList>
                {services.map((service, index) => (
                  <ServiceRow
                    key={service.slug}
                    service={service}
                    isOpen={openService === index}
                    onToggle={() =>
                      setOpenService(prev => (prev === index ? null : index))
                    }
                  />
                ))}
              </RuledList>
            </Reveal>
          </div>
        </Band>
      </div>

      {/* The closing band, full width out of the page's column and down over
          its bottom padding to the footer. */}
      <ClosingBand
        className='-mb-band ml-[calc(50%-50vw)] w-screen'
        title='Ready to find your leverage?'
        description='Zero obligation.'
      >
        <div className='flex flex-col items-center gap-grid-1 sm:flex-row'>
          <Button
            type='button'
            size='lg'
            onClick={() => handleStart('bottom')}
            className='w-full px-grid-2 sm:w-auto'
          >
            Start the audit
            <Icon icon={ArrowRight} className='ml-2' />
          </Button>
          <p className='text-base text-text-muted'>
            Prefer to talk first?{' '}
            <TrackedLink
              href='/contact'
              location='audit-landing-bottom-cta'
              className='link-inline'
            >
              Book a call
            </TrackedLink>
            .
          </p>
        </div>
      </ClosingBand>
    </div>
  )
}
