import { Reveal } from '@/src/components/primitives/animated-section'
import { Section, SectionHeading } from '@/src/components/patterns/section'
import { Card, RuledList, RuledRow } from '@/src/components/boxes'
import { ArrowLink } from '@/src/components/patterns/arrow-link'
import { OWNERSHIP, OWNERSHIP_SHORT, OWNERSHIP_TITLE } from '@/src/lib/offers'
import { cn } from '@/src/lib/utils'

/**
 * The ownership promise as a set piece. Variants:
 * - full: six plain cards, a promise each (Services #own, and Home). The
 *   made-up status strips on top were cut Dec 26: fake UI, not proof.
 * - short: the title, one line and a link to the full list (unused since Nov 16).
 */
export function OwnershipSection({
  variant = 'full',
  title = OWNERSHIP_TITLE,
  items = OWNERSHIP,
  label = 'What You Own',
}: {
  variant?: 'full' | 'short' | 'statement'
  title?: string
  /** `statement` rows may be one plain line each, with no title. */
  items?: { title?: string; body: string }[]
  label?: string
}) {
  if (variant === 'short')
    return (
      <Section className='flex flex-col gap-stack'>
        <Reveal index={0}>
          <SectionHeading
            label='What You Own'
            title={title}
            intro={OWNERSHIP_SHORT}
          />
        </Reveal>
        <Reveal index={1}>
          <ArrowLink href='/services#own'>What you own, in full</ArrowLink>
        </Reveal>
      </Section>
    )
  if (variant === 'statement')
    return (
      <Section className='grid gap-stack lg:grid-cols-12 lg:gap-x-grid-2'>
        <Reveal index={0} className='flex flex-col gap-label lg:col-span-5'>
          <p className='bp-label font-mono'>{label}</p>
          <h2 className='type-page-title text-balance'>{title}</h2>
        </Reveal>
        <Reveal index={1} className='lg:col-span-7'>
          <RuledList>
            {items.map(item => (
              <RuledRow
                key={item.body}
                className='grid gap-x-grid-1 gap-y-grid-half py-grid-1 md:grid-cols-12 md:items-baseline'
              >
                {item.title && (
                  <h3 className='type-card-title md:col-span-5'>
                    {item.title}
                  </h3>
                )}
                <p
                  className={cn(
                    'text-pretty',
                    item.title
                      ? 'text-base md:col-span-7'
                      : 'type-intro text-text md:col-span-12'
                  )}
                >
                  {item.body}
                </p>
              </RuledRow>
            ))}
          </RuledList>
        </Reveal>
      </Section>
    )
  return (
    <Section className='flex flex-col gap-stack'>
      <Reveal index={0}>
        <SectionHeading label='What You Own' title={title} />
      </Reveal>
      <Reveal index={1}>
        <ul
          className={cn(
            'grid gap-grid-half md:grid-cols-2 md:gap-grid-1',
            items.length % 3 === 0 ? 'xl:grid-cols-3' : 'xl:grid-cols-4'
          )}
        >
          {items.map(item => (
            <Card
              as='li'
              key={item.title}
              className='flex flex-col gap-grid-1 p-grid-1 xl:p-card'
            >
              <h3 className='type-item-title'>{item.title}</h3>
              <p className='text-base text-pretty text-text-muted'>
                {item.body}
              </p>
            </Card>
          ))}
        </ul>
      </Reveal>
    </Section>
  )
}
/** Dark on the offer pages; light on Home (Nov 14). */
OwnershipSection.tone = 'dark' as const
