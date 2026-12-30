import Image from 'next/image'
import { Reveal } from '@/src/components/primitives/animated-section'
import { Section, SectionHeading } from '@/src/components/patterns/section'
import { ArrowLink } from '@/src/components/patterns/arrow-link'
import { MediaFrame } from '@/src/components/patterns/media-frame'
import { founders } from '@/src/lib/team'
import { WHO_YOU_WORK_WITH_HOME as WHO } from '@/src/lib/home'

/**
 * Home's "Who you work with", top down (Dec 20): the promise, then the two
 * founders as an equal pair, photo beside words, with no boxes, and the link
 * to About right under them. The client quotes have their own section.
 *
 * Laptops: the pair side by side, words beside each photo. Tablets: also side by
 * side, a smaller portrait beside the name and the words under both. Phones:
 * the same, one founder per row. Tone: light.
 */
export function WhoYouWorkWithSection() {
  return (
    <Section className='flex flex-col gap-stack'>
      {/* From lg the intro sits beside the title, as in How it works. */}
      <Reveal index={0} className='grid gap-intro lg:grid-cols-2 lg:items-end'>
        <SectionHeading label={WHO.label} title={WHO.title} />
        <p className='max-w-xl type-intro text-pretty'>{WHO.body}</p>
      </Reveal>
      <Reveal index={1} className='flex flex-col gap-grid-2'>
        <ul className='grid gap-x-grid-1 gap-y-grid-2 md:grid-cols-2'>
          {founders.map(member => (
            <li
              key={member.name}
              className='grid grid-cols-[auto_minmax(0,1fr)] gap-x-grid-1 gap-y-grid-1 lg:grid-cols-[12rem_minmax(0,1fr)] xl:grid-cols-[15rem_minmax(0,1fr)]'
            >
              <MediaFrame
                shape='portrait'
                className='w-grid-4 md:w-grid-6 lg:row-span-2 lg:w-full'
              >
                <Image
                  src={member.image}
                  alt={`${member.name}, ${member.title}`}
                  fill
                  sizes='(min-width: 1280px) 240px, (min-width: 1024px) 192px, (min-width: 768px) 144px, 96px'
                  className='object-cover [object-position:50%_20%]'
                />
              </MediaFrame>
              <div className='flex min-w-0 flex-col gap-grid-half self-center lg:self-end'>
                <h3 className='type-item-title'>{member.name}</h3>
                <span className='type-fine'>{member.title}</span>
              </div>
              <p className='max-w-md text-base text-pretty text-text-muted max-lg:col-span-2'>
                {WHO.founders[member.name]}
              </p>
            </li>
          ))}
        </ul>
        <ArrowLink href='/about'>About us</ArrowLink>
      </Reveal>
    </Section>
  )
}
