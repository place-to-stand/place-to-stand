import type { Metadata } from 'next'
import { Band, Section } from '@/src/components/patterns/section'
import { CtaBand } from '@/src/components/sections/cta-band'
import { pageMetadata } from '@/src/lib/page-metadata'
import { JsonLd } from '@/src/components/seo/json-ld'
import { teamJsonLd } from '@/src/lib/structured-data'
import Image from 'next/image'
import { founders, team, type TeamMember } from '@/src/lib/team'
import { Reveal } from '@/src/components/primitives/animated-section'
import { ArrowLink } from '@/src/components/patterns/arrow-link'
import { SocialIcon } from '@/src/components/primitives/social-icon'
import { BUILT_BY } from '@/src/lib/site'
import { Hero } from '@/src/components/sections/hero'
import { MediaFrame } from '@/src/components/patterns/media-frame'

export const metadata: Metadata = pageMetadata({
  title: 'About',
  description: `Place To Stand builds software its clients own, from Austin and Brooklyn. ${BUILT_BY}`,
  path: '/about',
})

const others = team.filter(member => !member.founder)

export default function AboutPage() {
  return (
    <main id='main' className='flex-1 pt-page-start'>
      <JsonLd data={teamJsonLd} />
      <Hero
        variant='page'
        label='About'
        title='Founders who build.'
        intro='Senior engineers in Austin and Brooklyn, building for clients since 2023. The people on your first call are the people who build your software.'
      />

      {/* The founders on the dark ground their portraits were shot on, so
          the pictures sit in the page and the names lead. */}
      <Band tone='dark'>
        <Section>
          <Reveal index={0} className='flex flex-col gap-grid-3'>
            <h2 className='sr-only'>The team</h2>
            <div className='grid gap-grid-3 lg:grid-cols-2 lg:gap-x-grid-2'>
              {founders.map(member => (
                <div
                  key={member.name}
                  id={member.name.toLowerCase().replace(/\s+/g, '-')}
                  className='grid scroll-mt-24 grid-cols-[minmax(0,2fr)_minmax(0,3fr)] items-start gap-grid-1'
                >
                  <MediaFrame shape='portrait'>
                    <Image
                      src={member.image}
                      alt={`${member.name}, ${member.title}`}
                      fill
                      loading='eager'
                      sizes='(min-width: 1024px) 260px, 40vw'
                      className='object-cover [object-position:50%_25%]'
                    />
                  </MediaFrame>
                  <div className='flex flex-col gap-grid-1'>
                    <div className='flex flex-col gap-grid-half'>
                      <h3 className='type-section-title'>{member.name}</h3>
                      <p className='bp-label font-mono'>
                        {member.title}
                        {member.city &&
                          ` · ${member.city.name}, ${member.city.region}`}
                      </p>
                    </div>
                    {member.bio && (
                      <p className='text-base text-pretty text-text-muted'>
                        {member.bio}
                      </p>
                    )}
                    <SocialLinks member={member} />
                  </div>
                </div>
              ))}
            </div>
            {others.length > 0 && (
              <div className='flex flex-col gap-grid-1'>
                <p className='bp-label font-mono'>Also On The Team</p>
                <ul className='flex flex-wrap gap-grid-2'>
                  {others.map(member => (
                    <li
                      key={member.name}
                      className='flex items-center gap-grid-half'
                    >
                      <MediaFrame shape='person' className='w-grid-3 shrink-0'>
                        <Image
                          src={member.image}
                          alt=''
                          fill
                          sizes='72px'
                          className='object-cover [object-position:50%_20%]'
                        />
                      </MediaFrame>
                      <div className='flex flex-col gap-1'>
                        <p className='type-card-title'>{member.name}</p>
                        <p className='text-base text-text-muted'>
                          {member.title}
                        </p>
                      </div>
                    </li>
                  ))}
                </ul>
              </div>
            )}
          </Reveal>
        </Section>
      </Band>
      <Band tone='lime'>
        <Section className='grid gap-grid-2 lg:grid-cols-12 lg:items-center lg:gap-x-grid-2'>
          <Reveal index={0} className='flex flex-col gap-stack lg:col-span-5'>
            <div className='flex flex-col gap-label'>
              <p className='bp-label font-mono'>How We Work</p>
              <h2 className='type-page-title text-balance'>
                No middlemen. Just engineers.
              </h2>
            </div>
            <p className='type-intro text-pretty text-text'>
              We decide what to build with you, AI agents write much of the
              code, and nothing ships until one of us has checked it.
            </p>
            <div className='flex flex-wrap gap-x-grid-2 gap-y-grid-half'>
              <ArrowLink href='/process'>See how we work</ArrowLink>
              <ArrowLink href='/services#own'>What you own, in full</ArrowLink>
            </div>
          </Reveal>
          <Reveal index={1} className='lg:col-span-7'>
            <MediaFrame shape='work'>
              <Image
                src='/about-founders-2026.jpg'
                alt='Jason and Kris laughing at a table with their laptops, a user flow sketched on the whiteboard behind them'
                fill
                sizes='(min-width: 1024px) 800px, 100vw'
                className='object-cover [object-position:60%_50%]'
              />
            </MediaFrame>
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
