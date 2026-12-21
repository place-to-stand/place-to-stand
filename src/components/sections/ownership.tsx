import { Reveal } from '@/src/components/primitives/animated-section'
import { Section, SectionHeading } from '@/src/components/patterns/section'
import { Card } from '@/src/components/boxes'
import { OwnershipArtifact } from '@/src/components/patterns/ownership-artifact'
import { ArrowLink } from '@/src/components/patterns/arrow-link'
import { OWNERSHIP, OWNERSHIP_SHORT, OWNERSHIP_TITLE } from '@/src/lib/offers'
import { cn } from '@/src/lib/utils'

/**
 * The ownership promise as a set piece. Variants:
 * - full: six cards, each topped by the thing you end up holding
 *   (Services #own, and Home).
 * - short: the title, one line and a link to the full list (unused since Nov 16).
 */
export function OwnershipSection({
  variant = 'full',
  title = OWNERSHIP_TITLE,
  items = OWNERSHIP,
}: {
  variant?: 'full' | 'short'
  title?: string
  items?: { title: string; body: string }[]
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
            <Card as='li' key={item.title} className='flex flex-col p-0'>
              <OwnershipArtifact title={item.title} />
              <div className='flex flex-col gap-grid-1 p-grid-1 xl:p-card'>
                <h3 className='type-item-title'>{item.title}</h3>
                <p className='text-base text-pretty text-text-muted'>
                  {item.body}
                </p>
              </div>
            </Card>
          ))}
        </ul>
      </Reveal>
    </Section>
  )
}
/** Dark on the offer pages; light on Home (Nov 14). */
OwnershipSection.tone = 'dark' as const
