import type { Route } from 'next'
import { Reveal } from '@/src/components/primitives/animated-section'
import { Section, SectionHeading } from '@/src/components/patterns/section'
import { ArrowLink } from '@/src/components/patterns/arrow-link'
import { MessageCard } from '@/src/components/patterns/message-card'
import { SOUND_FAMILIAR } from '@/src/lib/home'

/**
 * Home's warning signs: "These sound familiar? It’s time to call." One row
 * per place you hear them (back office, store, tech side): the place, three
 * separate messages side by side, and what we build for it with one
 * link. The messages stand alone, each from its own person, so nobody reads
 * them as a conversation (Dec 20; they were three chat windows before).
 *
 * Laptops (from 1280px): the answer column, then the messages, tops level.
 * Tablets and small laptops: the answer above its three messages. Phones:
 * each place's messages are a sideways row with the next one peeking in, so
 * they never stack into a thread.
 *
 * Tone: dark.
 */
export function SoundFamiliarSection() {
  return (
    <Section className='flex flex-col gap-stack'>
      <Reveal index={0}>
        <SectionHeading
          label={SOUND_FAMILIAR.label}
          // Always two lines, one heading: the question, then the answer.
          title={SOUND_FAMILIAR.title.split(/(?<=\?) /).map(line => (
            <span key={line} className='block'>
              {line}
            </span>
          ))}
          intro={SOUND_FAMILIAR.intro}
        />
      </Reveal>
      <ul className='flex flex-col gap-grid-3 xl:gap-grid-2'>
        {SOUND_FAMILIAR.groups.map((group, i) => (
          <li key={group.name}>
            <Reveal
              index={i + 1}
              className='grid gap-grid-1 xl:grid-cols-12 xl:items-center'
            >
              {/* The answer to the row's complaints: the place, what we
                  build for it, and where to read more. Centered against the
                  row's cards on wide screens. */}
              <div className='flex flex-col items-start gap-grid-half xl:col-span-3 xl:pr-grid-1'>
                <h3 className='type-card-title'>{group.name}</h3>
                <p className='max-w-xl text-base text-pretty text-text-muted'>
                  {group.build}
                </p>
                <div className='pt-grid-half'>
                  <ArrowLink href={group.link.href as Route}>
                    {group.link.label}
                  </ArrowLink>
                </div>
              </div>
              <ul className='grid gap-grid-1 max-md:-mx-grid-1 max-md:-mb-grid-half max-md:snap-x max-md:snap-mandatory max-md:scroll-px-grid-1 max-md:[scrollbar-width:none] max-md:auto-cols-[72%] max-md:grid-flow-col max-md:gap-grid-half max-md:overflow-x-auto max-md:px-grid-1 max-md:pb-grid-half md:grid-cols-3 xl:col-span-9'>
                {group.messages.map(message => (
                  <MessageCard
                    key={message.name}
                    message={message}
                    className='snap-start'
                  />
                ))}
              </ul>
            </Reveal>
          </li>
        ))}
      </ul>
    </Section>
  )
}
SoundFamiliarSection.tone = 'dark' as const
