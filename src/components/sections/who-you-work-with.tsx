import Image from 'next/image'
import { Reveal } from '@/src/components/primitives/animated-section'
import { Section, SectionHeading } from '@/src/components/patterns/section'
import { ArrowLink } from '@/src/components/patterns/arrow-link'
import { MediaFrame } from '@/src/components/patterns/media-frame'
import { Card } from '@/src/components/boxes'
import { team } from '@/src/lib/team'
import { WHO_YOU_WORK_WITH_HOME as WHO } from '@/src/lib/home'

/**
 * Home's "Who you work with": the promise, then the two founders as a pair
 * of equal cards, each photo running to the card's edges. The client quotes
 * have their own section (Dec 20).
 *
 * Laptops (from 1024px): photo on the left of each card, words beside it.
 * Tablets: a square photo across the card, words under it.
 * Phones: a small portrait beside the name, so both founders fit a screen.
 * Tone: light.
 */
export function WhoYouWorkWithSection() {
  return (
    <Section className='flex flex-col gap-stack'>
      <Reveal index={0}>
        <SectionHeading label={WHO.label} title={WHO.title} intro={WHO.body} />
      </Reveal>
      <Reveal index={1}>
        <ul className='grid gap-grid-1 md:grid-cols-2'>
          {team.map(member => (
            <Card
              as='li'
              key={member.name}
              className='grid grid-cols-[auto_minmax(0,1fr)] gap-x-grid-1 p-0 md:grid-cols-1 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)]'
            >
              <MediaFrame
                shape='portrait'
                squareOnTablets
                className='w-grid-5 md:w-full lg:row-span-2 lg:min-h-full'
              >
                <Image
                  src={member.image}
                  alt={`${member.name}, ${member.title}`}
                  fill
                  sizes='(min-width: 1024px) 280px, (min-width: 768px) 50vw, 120px'
                  className='object-cover'
                />
              </MediaFrame>
              <div className='flex min-w-0 flex-col justify-center gap-grid-half pr-grid-1 md:px-card md:pt-card lg:justify-end lg:pt-grid-1 lg:pl-grid-half'>
                <h3 className='type-card-title md:max-lg:type-item-title xl:type-item-title'>
                  {member.name}
                </h3>
                <span className='type-fine'>{member.title}</span>
              </div>
              <p className='p-grid-1 text-base text-pretty text-text-muted max-md:col-span-2 md:px-card md:pb-card lg:pl-grid-half'>
                {WHO.founders[member.name]}
              </p>
            </Card>
          ))}
        </ul>
      </Reveal>
      {/* The section's one action, after the row, as Process and Proof end. */}
      <Reveal index={2}>
        <ArrowLink href='/about'>About us</ArrowLink>
      </Reveal>
    </Section>
  )
}
