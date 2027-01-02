import type { ReactNode } from 'react'
import { Button } from '@/src/components/primitives/button'
import { TrackedLink } from '@/src/components/primitives/tracked-link'
import { AuditLink, BookCallGroup } from '@/src/components/primitives/cta'
import { HOME_HERO } from '@/src/lib/home'
import { BlueprintCorners } from '@/src/components/boxes/corners'
import { HeroGraphic } from '@/src/components/patterns/drawings/hero-graphic'
import { HeroDrawingSlot } from '@/src/components/sections/hero-drawing-slot'

/** A few words of the headline that never break. */
function HeroWords({ children }: { children: string }) {
  return <span className='inline-block whitespace-nowrap'>{children}</span>
}

export function HeroSection({
  children,
}: {
  /** The block's foot: the client logos. */
  children?: ReactNode
}) {
  return (
    <section
      id='home'
      data-pts-hero
      className='relative overflow-hidden [--hero-gap:var(--space-page-top)] [--hero-pad:var(--spacing-grid-2)] md:[--hero-gap:calc(var(--space-page-top)+0.75rem)] md:[--hero-pad:var(--space-page-top)] lg:[--hero-gap:clamp(3rem,calc(3rem+(100svh-50rem)*0.24),4.5rem)] lg:[--hero-pad-b:clamp(1.5rem,calc(1.5rem+(100svh-50rem)*0.24),3rem)] lg:[--hero-pad:clamp(3rem,calc(3rem+(100svh-50rem)*0.24),4.5rem)]'
    >
      {/* One dark block: the hero fills the first screen and what stands at its
          foot (the client logos) follows on the same dots, with no line
          between them (Dec 20). */}
      <div className='dots-hero [--dots-top:0px]'>
        <div className='mx-auto flex min-h-[clamp(600px,100svh,1200px)] w-full max-w-content flex-col px-grid-1 pt-[calc(var(--nav-height)+var(--hero-top,var(--hero-pad)))] pb-(--hero-pad) max-md:[--hero-top:var(--space-page-top)] lg:px-grid-2 lg:pt-[calc(var(--nav-height)+var(--hero-pad))] lg:pb-(--hero-pad-b) md:portrait:min-h-0'>
          {/* The hero's gaps: under the nav, between the headline and the
            row below, and under the content. Phones and tablets use 48px for
            all three. On laptops and up the top and bottom are 72px on
            windows up to 800px tall, growing smoothly to 96px at 900px tall
            and over, and the headline-to-content gap is one step less (48
            growing to 72). They grow slowly enough that the drawing (sized to
            fill the rest of the screen) keeps growing as the window gets
            taller instead of jumping. On phones
            only the space under the nav follows the page-top role (36px, like
            every page's title); the other two stay 48px. On laptops the drawing is
            sized so the hero fills the screen; once it hits its width limit
            (wide or tall windows) the leftover height goes above and below
            the content instead of into the gaps. */}
          {/* The hero fills one screen (the fixed nav sits over its top
            padding), clamped to 600-1200px (25 and 50 grid cells): very short
            windows and landscape phones get their content's height, and
            windows over 1200px tall stop there and the next section begins.
            Content taller than that sets the height itself. Where the capped
            headline and drawing leave height over, the content centers. */}
          <div className='flex flex-1 flex-col justify-center'>
            {/* Headline with blueprint corner marks. Its size follows the window
              width, but short laptop windows (under about 945px tall) cap it by
              height so the drawing below has room. Below 800px tall it stops
              shrinking and the hero runs off the bottom of the screen. Stacked, it centers with
              the text below, inset 12px on both sides. The frame sits 1px in
              from the gutter (mx-px) because the corner marks hang 1px outside
              it; that puts their outer edge flush with the header's logo mark. */}
            <div className='hero-frame relative mx-px'>
              {/* Hero keeps the full-strength accent corners — the muted default
                is for content cards further down the page. */}
              <BlueprintCorners size={20} />
              <h1 className='px-grid-half py-grid-half text-center font-headline text-[clamp(2.25rem,min(7vw,max(11svh,5.5rem)),6.5rem)] leading-[0.88] font-bold tracking-tight text-text md:pr-0 md:pl-grid-1 md:text-left md:max-lg:text-[8.6vw]'>
                {/* The whole headline arrives as one sentence: one curtain, one
                  start (Dec 20). Phones break by phrase (Off-the-shelf /
                  software is built / for everyone.); from md up the first
                  sentence is two lines. */}
                <span className='hero-line block'>
                  <HeroWords>Off-the-shelf</HeroWords>{' '}
                  <br className='md:hidden' />
                  <HeroWords>software</HeroWords>{' '}
                  <br className='max-md:hidden' />
                  <HeroWords>is built</HeroWords> <br className='md:hidden' />
                  <HeroWords>for everyone.</HeroWords>
                  {/* On phones "everyone." sits right above this line and its
                    "y" tail touched the "W"; a little room keeps them apart. */}
                  <span className='mt-[0.1em] block text-accent md:mt-0'>
                    We build for you.
                  </span>
                </span>
              </h1>
            </div>

            <div aria-hidden className='h-(--hero-gap)' />

            {/* Supporting subtext + CTA (left) beside the comparison graphic (right).
              Phones put the drawing first (order-1), then the text column: a
              two-sentence pitch, then the button and fine print, 36px apart
              (48px on laptops). Side by side, the drawing's ink sits 28px
              in from the corner mark, and so does the text column once the nav
              shows in full (lg; under it, with the menu button, the text is not
              inset), which reads level
              with the headline's 24px once its glyph spacing is counted.
              Stacked, neither is inset, the text centers and the button runs
              full width up to 448px. */}
            <div className='flex flex-col gap-grid-1 md:flex-row md:items-start md:gap-grid-2 lg:gap-grid-3'>
              {/* Side by side, the row is top-aligned and the text column
                drops its first line level with the drawings' windows, under
                their titles (--draw-top, set by HeroDrawingSlot; 48px until
                it has measured), less the line's half-leading. */}
              {/* oxlint-disable-next-line design/no-raw-spacing -- a measured offset, not a spacing role */}
              <div className='flex flex-col max-md:order-2 md:flex-1 md:pt-[calc(var(--draw-top,3rem)-0.25rem)] lg:pl-grid-1'>
                <div className='flex flex-col gap-grid-1 text-center md:text-left lg:gap-grid-2'>
                  <div
                    className='hero-reveal flex gap-grid-half self-center md:self-start'
                    style={{ animationDelay: '0.85s' }}
                  >
                    <div className='flex max-w-lg flex-col gap-grid-1 lg:max-w-[35rem]'>
                      {/* oxlint-disable-next-line design/no-raw-text-size -- the home hero is sized to the window (see docs/design-system.md) */}
                      <p className='text-base text-pretty text-text lg:text-[1.375rem] lg:leading-[1.875rem]'>
                        {HOME_HERO.sub}
                      </p>
                    </div>
                  </div>
                  <div
                    className='hero-reveal mx-auto flex w-full max-w-md shrink-0 flex-col items-stretch gap-grid-half md:mx-0 md:w-auto md:max-w-none md:items-start'
                    style={{ animationDelay: '1s' }}
                  >
                    <div className='flex flex-col gap-grid-1 sm:flex-row sm:items-start sm:gap-grid-half'>
                      {/* The button with "Not ready to talk? Take the free
                        audit." under it, in the same mono line style as
                        BookCallGroup's "or …" line: centered on phones, and
                        from sm up on one line from the button's left edge,
                        running on under "See our work" (w-0, so the line
                        never widens the button). */}
                      <div className='flex w-full flex-col items-center gap-grid-1 sm:w-auto sm:items-start'>
                        <BookCallGroup
                          location='hero'
                          secondary='none'
                          className='w-full'
                          buttonClassName='w-full'
                          data-pts-hero-cta
                        />
                        <p className='-mr-[0.1em] font-mono text-xs tracking-[0.1em] text-text-muted uppercase max-sm:text-center max-sm:text-balance sm:w-0 sm:whitespace-nowrap'>
                          {HOME_HERO.auditLead} <AuditLink location='hero' />
                        </p>
                      </div>
                      <Button
                        asChild
                        size='lg'
                        variant='outline'
                        className='w-full sm:w-auto'
                      >
                        <TrackedLink href='/#results' location='hero'>
                          See our work
                        </TrackedLink>
                      </Button>
                    </div>
                  </div>
                </div>
              </div>

              {/* Hero comparison set piece — turn this (clutter) into this (one app).
                Phones: right under the headline, above the button.
                Tablets and up: centered in the right column. At full width its ink
                sits about 28px in from the corner mark, like the text column
                (pr-4.5 plus the drawing's own margin); when the text leaves room
                (short windows shrink the drawing; balanced lines end early), it
                slides left to sit centered between the text and the frame's right
                edge (HeroDrawingSlot). On laptops its width follows the
                window height (minus the nav, the headline, which shrinks on
                short screens, and the hero's gaps), so short screens still
                show the whole drawing, database included. */}
              <HeroDrawingSlot className='max-md:order-1 md:flex md:flex-1 md:justify-center md:pr-grid-half lg:pr-grid-2 xl:pr-grid-half'>
                {/* The drawing's viewBox ends at the database, so its box is its
                  ink. Side by side, the row centers the drawing and the text
                  column on each other at every width. On laptops the
                  max-width sizes the drawing so the hero fills the screen: the
                  space left after the nav, headline and gaps, times the
                  drawing's width-to-height ratio (274 / 187.3). */}
                {/* On phones (below sm), the drawing's width follows the window
                  height too (21svh tall at most), so the hero's content,
                  "See our work" included, fits one phone screen. */}
                <div className='mx-auto w-full max-w-md max-sm:max-w-[min(28rem,calc(21svh*1.4629))] md:mx-0 md:max-w-none lg:max-w-[clamp(20rem,calc((max(100svh,50rem)-6.3125rem-var(--hero-gap)-var(--hero-pad)-var(--hero-pad-b)-2.64*min(7vw,max(11svh,5.5rem),6.5rem))*1.4629),100%)]'>
                  <HeroGraphic className='w-full' />
                </div>
              </HeroDrawingSlot>
            </div>
          </div>
        </div>
        {children}
      </div>
    </section>
  )
}
