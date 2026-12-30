import type { Route } from 'next'
import { Reveal } from '@/src/components/primitives/animated-section'
import { Section, SectionHeading } from '@/src/components/patterns/section'
import { ArrowLink } from '@/src/components/patterns/arrow-link'
import { StockPhoto } from '@/src/components/patterns/stock-photo'
import { RuledList, RuledRow } from '@/src/components/boxes'
import { SOUND_FAMILIAR } from '@/src/lib/home'

/** One photo per place, in the order of SOUND_FAMILIAR.groups. */
const PHOTOS = [
  {
    src: '/stock/office-2.jpg',
    alt: 'Tall stacks of paper files in an office',
  },
  {
    src: '/stock/store-3.jpg',
    alt: 'A stockroom aisle lined with boxed goods',
  },
  { src: '/stock/tech-2.jpg', alt: 'A network switch crowded with cables' },
]

/**
 * Home's warning signs: "These sound familiar? It’s time to call." One row
 * per place you hear them (back office, store, tech side): the place, three
 * separate messages side by side, and what we build for it with one
 * link. The messages stand alone, each from its own person, so nobody reads
 * them as a conversation (Dec 20; they were three chat windows before).
 *
 * Laptops (from 1280px): place, messages, answer, left to right. Tablets and
 * small laptops: the place above its three messages and the answer below,
 * its link at the right edge. Phones: each place's messages are a sideways
 * row with the next one peeking in, so they never stack into a thread.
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
      <ul className='grid gap-grid-2 lg:grid-cols-3 lg:gap-grid-1'>
        {SOUND_FAMILIAR.groups.map((group, i) => (
          <li key={group.name}>
            <Reveal index={i + 1} className='flex flex-col gap-grid-1'>
              <StockPhoto
                src={PHOTOS[i].src}
                alt={PHOTOS[i].alt}
                sizes='(min-width: 1024px) 440px, 100vw'
              />
              <div className='flex items-baseline justify-between gap-grid-1'>
                <h3 className='type-card-title'>{group.name}</h3>
                <ArrowLink href={group.link.href as Route} className='shrink-0'>
                  {group.link.label}
                </ArrowLink>
              </div>
              <RuledList>
                {group.messages.map(message => (
                  <RuledRow
                    key={message.name}
                    className='py-grid-half text-base text-pretty text-text'
                  >
                    &ldquo;{message.text}&rdquo;
                  </RuledRow>
                ))}
              </RuledList>
            </Reveal>
          </li>
        ))}
      </ul>
    </Section>
  )
}
SoundFamiliarSection.tone = 'dark' as const
