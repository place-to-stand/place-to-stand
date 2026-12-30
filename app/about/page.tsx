import type { Metadata } from 'next'
import { Band, Section } from '@/src/components/patterns/section'
import { CtaBand } from '@/src/components/sections/cta-band'
import { pageMetadata } from '@/src/lib/page-metadata'
import { JsonLd } from '@/src/components/seo/json-ld'
import { teamJsonLd } from '@/src/lib/structured-data'
import Image from 'next/image'
import { team, type TeamMember } from '@/src/lib/team'
import { cn } from '@/src/lib/utils'
import { Reveal } from '@/src/components/primitives/animated-section'
import { ArrowLink } from '@/src/components/patterns/arrow-link'
import { SocialIcon } from '@/src/components/primitives/social-icon'
import { ALT_ROW } from '@/src/components/patterns/alt-row'
import { BUILT_BY } from '@/src/lib/site'
import { Hero } from '@/src/components/sections/hero'
import { MediaFrame } from '@/src/components/patterns/media-frame'

export const metadata: Metadata = pageMetadata({
  title: 'About',
  description: `Place To Stand builds software its clients own, from Austin and Brooklyn. ${BUILT_BY}`,
  path: '/about',
})

export default function AboutPage() {
  return (
    <main id='main' className='flex-1 pt-page-start'>
      <JsonLd data={teamJsonLd} />
      <Hero
        variant='page'
        sectionClassName='pb-grid-2'
        label='About'
        title='Founders who build.'
        intro='Senior engineers in Austin and Brooklyn, building for clients since 2023. The people on your first call are the people who build your software.'
      />

      {/* The founders at work, edge to edge: the page's one big picture. */}
      <MediaFrame shape='work' wideFrom='md'>
        <Image
          src='/about-founders-2026.jpg'
          alt='Jason and Kris laughing at a table with their laptops, a user flow sketched on the whiteboard behind them'
          fill
          priority
          sizes='100vw'
          className='object-cover [object-position:50%_22%]'
        />
      </MediaFrame>

      <Band tone='light'>
        {/* One full-width row per founder, the same alternating pattern as
            the Clients page: a big photo on one side, the person on the
            other, switching sides each row from tablets up. */}
        <Section className='flex flex-col gap-grid-4'>
          {team.map((member, index) => {
            const flipped = index % 2 === 1
            return (
              <article
                key={member.name}
                id={member.name.toLowerCase().replace(/\s+/g, '-')}
                className={cn(
                  'scroll-mt-24 gap-y-grid-2 md:items-center',
                  ALT_ROW,
                  'md:grid-cols-12'
                )}
              >
                <MediaFrame
                  shape='person'
                  className={cn(
                    'md:col-span-5 md:row-start-1',
                    flipped ? 'md:col-start-8' : 'md:col-start-1'
                  )}
                >
                  <Image
                    src={member.image}
                    alt={`${member.name}, ${member.title}`}
                    fill
                    loading='eager'
                    sizes='(min-width: 1440px) 552px, (min-width: 768px) 40vw, 100vw'
                    className='object-cover'
                  />
                </MediaFrame>
                <div
                  className={cn(
                    'flex flex-col gap-stack md:col-span-7 md:row-start-1',
                    flipped ? 'md:col-start-1' : 'md:col-start-6'
                  )}
                >
                  <div className='flex flex-col gap-intro'>
                    <div className='flex flex-col gap-grid-1'>
                      <h2 className='type-section-title'>{member.name}</h2>
                      <p className='text-base'>
                        {member.title} · {member.city.name},{' '}
                        {member.city.region}
                      </p>
                    </div>
                    <p className='type-intro'>{member.bio}</p>
                  </div>
                  <SocialLinks member={member} />
                </div>
              </article>
            )
          })}
        </Section>
      </Band>
      <Band tone='lime'>
        <Section className='grid gap-stack lg:grid-cols-12 lg:items-end lg:gap-x-grid-2'>
          <Reveal index={0} className='flex flex-col gap-label lg:col-span-7'>
            <p className='bp-label font-mono'>How We Work</p>
            <h2 className='type-page-title text-balance'>
              No middlemen. Just engineers.
            </h2>
          </Reveal>
          <Reveal index={1} className='flex flex-col gap-stack lg:col-span-5'>
            <p className='type-intro text-pretty text-text'>
              We decide what to build with you, AI agents write much of the
              code, and nothing ships until one of us has checked it.
            </p>
            <div className='flex flex-wrap gap-x-grid-2 gap-y-grid-half'>
              <ArrowLink href='/process'>See how we work</ArrowLink>
              <ArrowLink href='/services#own'>What you own, in full</ArrowLink>
            </div>
          </Reveal>
        </Section>
      </Band>
      <CtaBand location='about-cta-block' />
    </main>
  )
}

function SocialLinks({ member }: { member: TeamMember }) {
  const networks = ['linkedin', 'x', 'github', 'instagram'] as const
  const names = {
    linkedin: 'LinkedIn',
    x: 'X',
    github: 'GitHub',
    instagram: 'Instagram',
  }
  return (
    <div className='flex gap-grid-half'>
      {networks.map(network => {
        const href = member.socials[network]
        return href ? (
          <SocialIcon
            key={network}
            network={network}
            href={href}
            label={`${member.name} on ${names[network]}`}
          />
        ) : null
      })}
    </div>
  )
}
