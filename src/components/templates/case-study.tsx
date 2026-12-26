import {
  Band,
  Section,
  SectionHeading,
} from '@/src/components/patterns/section'
import { RuledList, RuledRow, StatTile } from '@/src/components/boxes'
import {
  HeatonistSearchPiece,
  HotOnesCardsPiece,
} from '@/src/components/patterns/pieces/heatonist-live'
import { ItemGrid } from '@/src/components/patterns/item-grid'
import { Quote } from '@/src/components/patterns/quote'
import { CtaBand } from '@/src/components/sections/cta-band'
import { JsonLd } from '@/src/components/seo/json-ld'
import { heatonistCaseStudy as cs } from '@/src/lib/case-study-heatonist'
import { caseStudyJsonLd } from '@/src/lib/structured-data'
import { Hero } from '@/src/components/sections/hero'

/** A section opener on a blueprint rule: the heading on the left
 * third, the body copy across the rest. Stacks below lg. */
function SpecRow({
  title,
  children,
}: {
  title: string
  children?: React.ReactNode
}) {
  return (
    <RuledRow
      as='div'
      className='grid gap-grid-1 pt-grid-1 lg:grid-cols-12 lg:gap-x-grid-1'
    >
      <h2 className='type-section-title text-balance lg:col-span-4'>{title}</h2>
      {children && (
        <div className='flex flex-col gap-grid-1 type-intro lg:col-span-7 lg:col-start-6'>
          {children}
        </div>
      )}
    </RuledRow>
  )
}

/** A case study (Heatonist): the header and numbers, the story with its
 * result and quote, then the work, each part beside the piece of the store it changed (the
 * lifted-out UI pieces, not screenshots), and its own closing band. */
export function CaseStudyTemplate() {
  const [introBefore, introAfter] = cs.intro.split(cs.introLink.text)

  return (
    <main id='main' className='flex-1 pt-page-start'>
      <JsonLd data={caseStudyJsonLd(cs)} />

      {/* The header, with the three numbers under it set as type */}
      <Hero
        variant='page'
        sectionClassName='flex flex-col gap-header pb-band-pad'
        label='Case Study · Heatonist'
        title={cs.headline}
        intro={
          <>
            {introBefore}
            <a
              href={cs.introLink.href}
              target='_blank'
              rel='noopener noreferrer'
              className='link-inline font-semibold'
            >
              {cs.introLink.text}
              <span className='sr-only'> (opens in a new tab)</span>
            </a>
            {introAfter}
          </>
        }
      >
        <ul className='grid w-full gap-x-grid-1 gap-y-grid-2 md:grid-cols-3'>
          {cs.stats.map(stat => (
            <StatTile key={stat.value} value={stat.value} label={stat.label} />
          ))}
        </ul>
      </Hero>

      {/* The story and its result first, then the evidence: the work, the
          custom builds and the launch. */}
      <Band tone='light'>
        <Section className='flex flex-col gap-stack'>
          <SpecRow title='The problem'>
            <p>{cs.problem}</p>
          </SpecRow>
          <SpecRow title='How we work together'>
            <p>{cs.howWeWork}</p>
          </SpecRow>
          <SpecRow title='The result'>
            <p>{cs.result}</p>
            <div className='pt-grid-1'>
              <Quote
                size='voice'
                text={cs.quote.text}
                name={`${cs.quote.name}, ${cs.quote.company}`}
              />
            </div>
          </SpecRow>
        </Section>
      </Band>
      <Band tone='dark'>
        {/* What we did, beside a product card (search and filters) */}
        <Section className='flex flex-col gap-stack'>
          <h2 className='type-section-title'>What we did</h2>
          <div className='grid gap-stack lg:grid-cols-12 lg:gap-x-grid-2'>
            <RuledList className='lg:col-span-7'>
              {cs.whatWeDid.map(item => (
                <RuledRow
                  key={item.title}
                  className='flex flex-col gap-grid-1 py-grid-1'
                >
                  <h3 className='type-card-title'>{item.title}</h3>
                  <p className='text-base text-pretty text-text-muted'>
                    {item.body}
                  </p>
                </RuledRow>
              ))}
            </RuledList>
            <HeatonistSearchPiece className='lg:col-span-5' />
          </div>
        </Section>
      </Band>
      <Band tone='light'>
        {/* Beyond Shopify: the four custom builds */}
        <Section className='flex flex-col gap-stack'>
          <SectionHeading
            beside
            title='Beyond what Shopify offers'
            intro={cs.beyondShopifyIntro}
          />
          <ItemGrid
            columns={4}
            items={cs.beyondShopify.map(b => ({ name: b.title, body: b.body }))}
          />
        </Section>

        {/* hotones.com, beside its lineup */}
        <Section className='grid items-center gap-stack lg:grid-cols-12 lg:gap-x-grid-2'>
          <div className='lg:col-span-5'>
            <SectionHeading
              label='Launched May 15, 2025'
              title='hotones.com'
              intro={cs.hotOnes}
            />
          </div>
          <HotOnesCardsPiece className='lg:col-span-7' />
        </Section>
      </Band>

      <CtaBand location='heatonist-case-study-cta' />
    </main>
  )
}
