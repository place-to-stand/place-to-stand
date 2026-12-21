import { Reveal } from '@/src/components/primitives/animated-section'
import { Section } from '@/src/components/patterns/section'
import { Quote } from '@/src/components/patterns/quote'
import { TrackedLink } from '@/src/components/primitives/tracked-link'
import { CLIENT_QUOTES } from '@/src/lib/home'

/**
 * Two clients in their own words, set large and side by side (stacked on
 * phones), right after the work they follow from. Moved out of "Who you work
 * with" Dec 20. Tone: light.
 */
export function ClientQuotesSection() {
  return (
    <Section
      aria-labelledby='client-quotes'
      className='flex flex-col gap-label'
    >
      <Reveal index={0} className='flex'>
        <h2 id='client-quotes' className='bp-label font-mono'>
          {CLIENT_QUOTES.label}
        </h2>
      </Reveal>
      <Reveal index={1}>
        <ul className='grid gap-grid-2 md:grid-cols-2 lg:gap-grid-4'>
          {CLIENT_QUOTES.picks.map(r => (
            <li key={r.name}>
              <Quote
                size='voice'
                text={r.text}
                name={r.name}
                rating={5}
                source={
                  <TrackedLink
                    href={r.url}
                    target='_blank'
                    rel='noopener noreferrer'
                    location='home-who-reviews'
                    className='link-action text-text-muted hover:text-text'
                  >
                    <span className='link-label'>Read on Google</span>{' '}
                    <span aria-hidden className='link-out'>
                      ↗
                    </span>
                    <span className='sr-only'> (opens in a new tab)</span>
                  </TrackedLink>
                }
              />
            </li>
          ))}
        </ul>
      </Reveal>
    </Section>
  )
}
ClientQuotesSection.tone = 'light' as const
