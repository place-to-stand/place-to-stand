import type { Metadata } from 'next'
import {
  PageHeader,
  Section,
  SectionHeading,
} from '@/src/components/patterns/section'
import { CtaBand } from '@/src/components/sections/cta-band'
import {
  AuditLink,
  BookCallButton,
  BookCallGroup,
  NoteLink,
} from '@/src/components/primitives/cta'
import { LogoLockup } from '@/src/components/primitives/logo-mark'
import { SocialIcon } from '@/src/components/primitives/social-icon'
import { FooterSubscribe } from '@/src/components/sections/footer-subscribe'
import { Button } from '@/src/components/primitives/button'
import { Input } from '@/src/components/primitives/input'
import { FieldError } from '@/src/components/primitives/field-error'
import { ArrowLink } from '@/src/components/patterns/arrow-link'
import { MediaFrame } from '@/src/components/patterns/media-frame'
import { ArrowRight, Check, Icon, Menu } from '@/src/components/primitives/icon'
import {
  BulletRows,
  ItemGrid,
  NamedRows,
} from '@/src/components/patterns/item-grid'
import { OwnershipSection } from '@/src/components/sections/ownership'
import { StepsSection } from '@/src/components/sections/process'
import { ResultsSection } from '@/src/components/sections/results'
import { ClientsSection } from '@/src/components/sections/clients-section'
import { FAQ } from '@/src/lib/offers'
import { team } from '@/src/lib/team'
import {
  ChangeLogPiece,
  ProductCardPiece,
} from '@/src/components/patterns/pieces/heatonist'
import { ClientLogoWall } from '@/src/components/patterns/client-logo-wall'
import Image from 'next/image'
import { DesignIndex } from './_components/design-index'
import { DesignGroup, DesignSection, Specimen } from './_components/specimen'
import { SplitSection } from '@/src/components/patterns/split-section'
import { MessageCard } from '@/src/components/patterns/message-card'
import { SOUND_FAMILIAR } from '@/src/lib/home'
import { Quote } from '@/src/components/patterns/quote'
import { RuledLabel } from '@/src/components/patterns/ruled-label'
import {
  BLOCK_AVATAR_NAMES,
  BlockAvatar,
} from '@/src/components/patterns/block-avatars'
import {
  Callout,
  Card,
  Chip,
  LinkCard,
  Panel,
  RuledList,
  RuledRow,
  StatTile,
} from '@/src/components/boxes'
import {
  LiveVar,
  SpaceBar,
  Swatch,
  TypeSample,
} from './_components/live-values'
import { Hero } from '@/src/components/sections/hero'

/**
 * /design: the design system, rendered from the real tokens and components
 * (docs/design-system.md). Public so it can be shared, but noindex and in
 * neither the sitemap nor llms.txt.
 */
export const metadata: Metadata = {
  title: 'Design system',
  robots: { index: false, follow: false },
}

/** docs/design-system.md > Site principles, in the same words. */
const PRINCIPLES = [
  {
    name: '1. Don’t repeat.',
    rule: 'Each fact appears once per page, where it does the most work, and each sentence is written once in the code.',
    guard: 'scripts/design/repeats.mjs, scripts/copy-check.mjs',
  },
  {
    name: '2. Lead with the answer.',
    rule: 'A section opens with the number, the name or the result, then explains.',
    guard: 'review',
  },
  {
    name: '3. Hierarchy by type, not boxes.',
    rule: 'Size and weight say what matters; a box only holds things being compared. Nobody should meet a wall of text: intros aim for 45 words and card text for 25, and fail at 60 and 50.',
    guard: 'scripts/design/word-walls.mjs, scripts/copy-check.mjs, review',
  },
  {
    name: '4. Color by job.',
    rule: 'Lime is the main action plus one strong anchor per screen.',
    guard: 'lint design/lime-budget, scripts/design/lime.mjs',
  },
  {
    name: '5. Empty is silent.',
    rule: 'No dead space, no dead columns, no label or helper text that only fills a gap.',
    guard: 'scripts/design/dead-space.mjs, review',
  },
  {
    name: '6. Nothing moves.',
    rule: 'Hover, focus and reveal change color, opacity or transform, never layout or text.',
    guard: 'lint design/no-moving-states, scripts/design/shift.mjs',
  },
  {
    name: '7. One way per job.',
    rule: 'One label style per background, one card style, three link styles.',
    guard: 'lint design/link-role, design/no-raw-border',
  },
  {
    name: '8. Keep what works.',
    rule: 'The lime marker on light, the Book a call button, the hero’s choreography and the Heatonist panel stay as approved in November.',
    guard: 'test:visual, review',
  },
  {
    name: 'Standing rule',
    rule: 'On light sections lime appears only as the marker behind black label text and as the lime button.',
    guard: 'review',
  },
  {
    name: 'Standing rule',
    rule: 'Never a colored bar down the left of a block.',
    guard: 'lint design/no-left-accent',
  },
  {
    name: 'Standing rule',
    rule: 'No more than two dark sections in a row.',
    guard: 'scripts/design/dark-runs.mjs',
  },
  {
    name: 'Standing rule',
    rule: 'Everything that frames the page sits on the 24px grid.',
    guard: 'lint design/no-raw-spacing',
  },
  {
    name: 'Standing rule',
    rule: 'Nothing runs out of its box or makes the page scroll sideways.',
    guard: 'scripts/design/overflow.mjs',
  },
  {
    name: 'Standing rule',
    rule: 'Anything you tap is 24px or more each way.',
    guard: 'scripts/design/hit-areas.mjs',
  },
]

const COLORS = [
  '--color-bg',
  '--color-bg-card',
  '--color-bg-elevated',
  '--color-text',
  '--color-text-muted',
  '--color-accent',
  '--color-accent-line',
  '--color-accent-subtle',
  '--color-border',
  '--color-border-light',
  '--color-line',
  '--color-danger',
]

const TYPE = [
  { cls: 'type-closing-title', sample: 'Tell us.' },
  { cls: 'type-page-title', sample: 'Software you own.' },
  { cls: 'type-section-title', sample: 'You own all of it.' },
  { cls: 'type-item-title', sample: 'Run your business' },
  { cls: 'type-card-title', sample: 'Discovery session' },
  { cls: 'type-stat', sample: '1,400+' },
  { cls: 'type-time', sample: '1 to 2 weeks' },
  { cls: 'type-quote', sample: '“A tech team without the hire.”' },
  {
    cls: 'type-voice',
    sample: '“We run this on spreadsheets and it’s breaking.”',
  },
  { cls: 'type-lead', sample: 'Reading text one step up, in the text color.' },
  { cls: 'type-intro', sample: 'The paragraph under a page or section title.' },
  { cls: 'text-base', sample: 'Body text: reading text at 16px.' },
  { cls: 'type-fine', sample: 'Short fine print and tags' },
  { cls: 'bp-label font-mono', sample: 'Section label' },
]

const SPACING = [
  '--spacing-grid-half',
  '--spacing-intro',
  '--spacing-eyebrow',
  '--spacing-card',
  '--spacing-label',
  '--spacing-stack',
  '--spacing-header',
  '--spacing-page-top',
  '--spacing-callout',
  '--spacing-band-pad',
  '--spacing-band',
  '--spacing-edge',
  '--spacing-section',
]

export default function DesignPage() {
  return (
    <main id='main' className='flex-1 pt-page-start'>
      <Hero
        variant='page'
        sectionClassName='pb-grid-3 lg:pb-header'
        label='Design System'
        title='Place To Stand, piece by piece.'
        intro='The colors, type, spacing and building blocks behind placetostandagency.com, shown live.'
      />

      <Section className='grid gap-section pb-section lg:grid-cols-12 lg:gap-x-grid-2'>
        <div className='min-w-0 lg:col-span-3'>
          <DesignIndex />
        </div>
        <div className='flex min-w-0 flex-col gap-band lg:col-span-9'>
          <DesignGroup title='Principles' />
          <DesignSection
            id='principles'
            label='Principles'
            title='Site principles'
            when='What every page follows, each with what guards it: a check that fails on its own, or a person looking.'
          >
            <Specimen
              names={[
                'npm run lint',
                'npm run test:layout',
                'npm run review:shots',
              ]}
            >
              <RuledList as='dl' className='flex flex-col'>
                {PRINCIPLES.map(({ name, rule, guard }) => (
                  <RuledRow
                    as='div'
                    key={rule}
                    className='grid gap-grid-half py-grid-1 md:grid-cols-[minmax(0,1fr)_minmax(0,2fr)] md:gap-grid-1'
                  >
                    <dt className='type-card-title'>{name}</dt>
                    <dd className='flex flex-col gap-grid-half text-base text-text-muted'>
                      {rule}
                      <span className='font-mono text-sm'>{guard}</span>
                    </dd>
                  </RuledRow>
                ))}
              </RuledList>
            </Specimen>
          </DesignSection>

          {/* ── Tokens ── */}
          <DesignGroup title='Tokens' />
          <DesignSection
            id='color'
            label='Tokens'
            title='Color'
            when='Tokens only, solid colors. The left stage is a dark band, the right a light band: the same names resolve differently, so components never need a light variant.'
          >
            <Specimen
              names={['bg-*', 'text-*', 'border-*', 'accent-line']}
              note='lime on dark, ink on light'
              tones
            >
              <div className='grid gap-grid-1 sm:grid-cols-2'>
                {COLORS.map(name => (
                  <Swatch key={name} name={name} />
                ))}
              </div>
            </Specimen>
          </DesignSection>

          <DesignSection
            id='type'
            label='Tokens'
            title='Type'
            when='One role per text block. Sizes shown are live for this window width; resize to see each step.'
          >
            <Specimen names={TYPE.map(t => t.cls.split(' ')[0])}>
              <div className='flex flex-col gap-grid-1'>
                {TYPE.map(t => (
                  <TypeSample
                    key={t.cls}
                    cls={t.cls}
                    sample={t.sample}
                    proposed={'proposed' in t}
                  />
                ))}
              </div>
            </Specimen>
          </DesignSection>

          <DesignSection
            id='spacing'
            label='Tokens'
            title='Spacing'
            when='Every structural gap is one of these roles, on the 24px grid (12px half steps). Bars show the live value at this width.'
          >
            <Specimen
              names={['gap-section', 'gap-stack', 'p-card', 'py-band-pad']}
            >
              <div className='flex flex-col gap-grid-half overflow-x-auto'>
                {SPACING.map(name => (
                  <SpaceBar key={name} name={name} />
                ))}
              </div>
            </Specimen>
          </DesignSection>

          <DesignSection
            id='motion'
            label='Tokens'
            title='Motion'
            when='Durations and easings by role, as tokens. The Home hero intro is the reference choreography: content wipes and rises in a short, staged sequence, the drawing builds after it, and reduced motion shows the end state.'
          >
            <Specimen
              names={[
                '--motion-fast',
                '--motion-base',
                '--motion-enter',
                '--motion-slow',
                '--motion-spin',
                '--ease-standard',
                '--ease-enter',
                '--ease-in-out',
                '--ease-exit',
              ]}
            >
              <div className='flex flex-col'>
                {[
                  '--motion-fast',
                  '--motion-base',
                  '--motion-enter',
                  '--motion-slow',
                  '--motion-spin',
                  '--ease-standard',
                  '--ease-enter',
                  '--ease-in-out',
                  '--ease-exit',
                ].map(name => (
                  <LiveVar key={name} name={name} />
                ))}
              </div>
            </Specimen>
            <Specimen
              names={['hero-section.tsx', '.hero-line', '.hero-reveal']}
              note={'the Home hero intro, the reference choreography'}
            >
              <RuledList as='dl' className='flex flex-col'>
                <RuledRow
                  as='div'
                  className='grid gap-grid-half py-grid-1 md:grid-cols-[minmax(0,1fr)_minmax(0,2fr)] md:gap-grid-1'
                >
                  <dt className='type-card-title'>0s</dt>
                  <dd className='text-base text-text-muted'>
                    Corner marks snap in (0.4s, ease-enter).
                  </dd>
                </RuledRow>
                <RuledRow
                  as='div'
                  className='grid gap-grid-half py-grid-1 md:grid-cols-[minmax(0,1fr)_minmax(0,2fr)] md:gap-grid-1'
                >
                  <dt className='type-card-title'>0s</dt>
                  <dd className='text-base text-text-muted'>
                    The headline settles 10px while a curtain slides off it
                    (0.5s). The text paints opaque from the first frame.
                  </dd>
                </RuledRow>
                <RuledRow
                  as='div'
                  className='grid gap-grid-half py-grid-1 md:grid-cols-[minmax(0,1fr)_minmax(0,2fr)] md:gap-grid-1'
                >
                  <dt className='type-card-title'>0.85s</dt>
                  <dd className='text-base text-text-muted'>
                    The description rises 14px and fades in (0.6s).
                  </dd>
                </RuledRow>
                <RuledRow
                  as='div'
                  className='grid gap-grid-half py-grid-1 md:grid-cols-[minmax(0,1fr)_minmax(0,2fr)] md:gap-grid-1'
                >
                  <dt className='type-card-title'>1s</dt>
                  <dd className='text-base text-text-muted'>
                    The buttons rise and fade in (0.6s).
                  </dd>
                </RuledRow>
                <RuledRow
                  as='div'
                  className='grid gap-grid-half py-grid-1 md:grid-cols-[minmax(0,1fr)_minmax(0,2fr)] md:gap-grid-1'
                >
                  <dt className='type-card-title'>0.8s on</dt>
                  <dd className='text-base text-text-muted'>
                    The drawing builds group by group (0 to 1.75s after its
                    start), bars grow from 1.9s, the live detail at 3.2s.
                  </dd>
                </RuledRow>
                <RuledRow
                  as='div'
                  className='grid gap-grid-half py-grid-1 md:grid-cols-[minmax(0,1fr)_minmax(0,2fr)] md:gap-grid-1'
                >
                  <dt className='type-card-title'>Up to 3s</dt>
                  <dd className='text-base text-text-muted'>
                    Sections already in view under the hero wait for the intro
                    to finish before they reveal.
                  </dd>
                </RuledRow>
                <RuledRow
                  as='div'
                  className='grid gap-grid-half py-grid-1 md:grid-cols-[minmax(0,1fr)_minmax(0,2fr)] md:gap-grid-1'
                >
                  <dt className='type-card-title'>Reduced motion</dt>
                  <dd className='text-base text-text-muted'>
                    Every step shows its end state at once.
                  </dd>
                </RuledRow>
              </RuledList>
            </Specimen>
          </DesignSection>

          {/* ── Primitives ── */}
          <DesignGroup title='Primitives' />
          <DesignSection
            id='buttons'
            label='Primitives'
            title='Buttons and the call to action'
            when='Primary is always the lime Book a call, which goes to the calendar on Contact (/contact#call); secondary is the outline that draws itself on hover. The CTA unit puts one quiet line under the button, or beside it in the closing band: or take the free audit, or send us a note.'
          >
            <Specimen names={['Button', 'variant="outline"']} tones>
              <div className='flex flex-wrap items-center gap-grid-1'>
                <Button size='lg'>Primary</Button>
                <Button size='lg' variant='outline'>
                  Secondary
                </Button>
                <Button size='sm'>Small</Button>
              </div>
            </Specimen>
            <Specimen
              names={['BookCallButton', 'BookCallGroup', 'secondary']}
              note='header size, then the CTA unit with audit and note'
            >
              <div className='flex flex-wrap items-start gap-stack'>
                <BookCallButton location='design' size='sm' />
                <BookCallGroup location='design' />
                <BookCallGroup location='design' secondary='note' />
              </div>
            </Specimen>
          </DesignSection>

          <DesignSection
            id='links'
            label='Primitives'
            title='Links'
            when='Three roles only, all in body text: mono caps are for labels and numbers, never links. Nav and action links get the sliding bar; inline links sit in sentences with a quiet underline.'
          >
            <Specimen names={['link-nav', 'link-icon', 'SocialIcon']} tones>
              <div className='flex flex-wrap items-center gap-grid-1'>
                <a href='#links' className='link-nav'>
                  Platform
                </a>
                <a href='#links' className='link-nav' aria-current='page'>
                  Current page
                </a>
                <SocialIcon
                  network='linkedin'
                  href='https://www.linkedin.com/company/placetostandagency/'
                  label='Place To Stand on LinkedIn'
                />
                <SocialIcon
                  network='github'
                  href='https://github.com/place-to-stand'
                  label='Place To Stand on GitHub'
                />
              </div>
            </Specimen>
            <Specimen
              names={['link-action', 'ArrowLink', 'AuditLink', 'NoteLink']}
              tones
            >
              <div className='flex flex-wrap items-center gap-grid-1'>
                <ArrowLink href='/services'>See our services</ArrowLink>
                <AuditLink location='design' />
                <NoteLink location='design' />
              </div>
            </Specimen>
            <Specimen names={['link-inline']} tones>
              <p className='text-base text-text-muted'>
                Links inside sentences, like{' '}
                <a href='#links' className='link-inline'>
                  this one
                </a>
                , wrap with the text.
              </p>
            </Specimen>
          </DesignSection>

          <DesignSection
            id='marks'
            label='Primitives'
            title='Labels, bullets and chips'
            when='On dark, lime is for the main action and one highlight per screen. On light, it is only ever a fill behind dark text: the label marker and the button. Bullets are muted gray on both.'
          >
            <Specimen names={['bp-label', 'bg-text-muted', 'border-t']} tones>
              <div className='flex flex-col items-start gap-grid-1'>
                <span className='bp-label font-mono'>Section label</span>
                <span className='flex items-center gap-2 text-base'>
                  <span aria-hidden className='h-1.5 w-1.5 bg-text-muted' />A
                  bullet
                </span>
                <span className='w-full border-t border-border-light' />
              </div>
            </Specimen>
          </DesignSection>

          <DesignSection
            id='logo'
            label='Primitives'
            title='Logo'
            when='The lockup spins on hover or focus: a half turn each way with a small overshoot, always finishing.'
          >
            <Specimen names={['LogoLockup']}>
              <LogoLockup />
            </Specimen>
          </DesignSection>

          <DesignSection
            id='forms'
            label='Primitives'
            title='Forms'
            when='Inputs and the newsletter form. The full contact form lives on /contact.'
          >
            <Specimen names={['Input', 'Button']} tones>
              <div className='flex max-w-xl flex-col gap-grid-half sm:flex-row'>
                <Input placeholder='you@company.com' />
                <Button size='lg'>Send</Button>
              </div>
            </Specimen>
            <Specimen names={['FooterSubscribe']}>
              <div className='max-w-sm'>
                <FooterSubscribe />
              </div>
            </Specimen>
          </DesignSection>

          {/* ── Boxes ── */}
          <DesignGroup title='Boxes' />
          <DesignSection
            id='boxes'
            label='Boxes'
            title='Boxes and strokes'
            when='Every box on the site is one of these, and each owns its stroke: box lines are 1px, and 2px is only for selected and focus. Pages never draw a border themselves (lint: design/no-raw-border).'
          >
            <Specimen
              names={['Card', 'LinkCard', 'StatTile']}
              note='a card always has a 1px stroke; a link card changes fill on hover; a stat sits open on a hairline'
              tones
              stack
            >
              <div className='grid gap-grid-1 sm:grid-cols-2 xl:grid-cols-3'>
                <Card className='flex flex-col gap-grid-half'>
                  <span className='type-card-title'>Card</span>
                  <span className='text-base text-text-muted'>
                    Modules, steps, facets, after-launch.
                  </span>
                </Card>
                <LinkCard href='#boxes' className='flex flex-col gap-grid-half'>
                  <span className='type-card-title'>LinkCard</span>
                  <span className='text-base text-text-muted'>
                    The whole card is one link.
                  </span>
                </LinkCard>
                <ul>
                  <StatTile value='3.5 yrs' label='One stat, one style.' />
                </ul>
              </div>
            </Specimen>
            <Specimen
              names={['Callout']}
              note='set apart by its fill: no stroke, no corner marks (those frame the home headline only)'
            >
              <Callout className='flex flex-col gap-grid-half'>
                <span className='type-card-title'>Callout</span>
                <span className='text-base text-text-muted'>
                  The Heatonist quote, the newsletter box on the blog.
                </span>
              </Callout>
            </Specimen>
            <Specimen
              names={['Panel']}
              note='holds a form or a tool: fill only'
            >
              <Panel className='flex flex-col gap-grid-half'>
                <span className='type-card-title'>Panel</span>
                <span className='text-base text-text-muted'>
                  The contact form, audit results.
                </span>
              </Panel>
            </Specimen>
            <Specimen
              names={['RuledList', 'RuledRow', 'RuledRow strong']}
              note='a 1px top rule in the tone’s rule color; strong (2px) only on the ownership rows'
              tones
            >
              <RuledList className='flex flex-col'>
                <RuledRow className='py-grid-1 text-base'>First row</RuledRow>
                <RuledRow className='py-grid-1 text-base'>Second row</RuledRow>
                <RuledRow strong className='py-grid-1 text-base'>
                  Ownership rule
                </RuledRow>
              </RuledList>
            </Specimen>
            <Specimen names={['Chip']} note='one tag style' tones>
              <div className='flex flex-wrap gap-grid-half'>
                <Chip>#1</Chip>
              </div>
            </Specimen>
          </DesignSection>

          {/* ── Patterns ── */}
          <DesignGroup title='Patterns' />
          <DesignSection
            id='headings'
            label='Patterns'
            title='Page and section headings'
            when='PageHeader opens a page (with the dots); SectionHeading opens a section.'
          >
            <Specimen
              names={['PageHeader']}
              className='relative overflow-hidden'
            >
              <PageHeader
                label='Services'
                title='Software you own.'
                intro='The paragraph under the title uses the intro role.'
              />
            </Specimen>
            <Specimen names={['SectionHeading']} tones stack>
              <SectionHeading
                label='What we build'
                title='Three kinds of work.'
                intro='Intro paragraph, one intro gap under the title.'
              />
            </Specimen>
          </DesignSection>

          <DesignSection
            id='rows'
            label='Patterns'
            title='Ruled rows'
            when='ItemGrid for short, even items side by side; NamedRows when lengths differ; BulletRows for single lines. No boxes: the name is the hierarchy.'
          >
            <Specimen names={['ItemGrid']} tones stack>
              <ItemGrid
                columns={3}
                items={[
                  {
                    name: 'First item',
                    body: 'A line or two about it.',
                    note: 'One quiet note, if it needs one.',
                  },
                  { name: 'Second item', body: 'About as long as the first.' },
                  { name: 'Third item', body: 'Open, on the same rule.' },
                ]}
              />
            </Specimen>
            <Specimen names={['NamedRows', 'BulletRows']} stack>
              <NamedRows
                items={[
                  {
                    name: 'A long one',
                    body: 'The name sits beside its text.',
                  },
                  {
                    name: 'A short one',
                    body: 'So uneven text leaves no gap.',
                  },
                ]}
              />
              <BulletRows items={['A single line', 'Another line']} />
            </Specimen>
            <Specimen names={['OwnershipSection']} className='[&_section]:px-0'>
              <OwnershipSection />
            </Specimen>
          </DesignSection>

          <DesignSection
            id='grouped-rows'
            label='Patterns'
            title='Grouped ruled rows'
            when='A group title in the left third and its ruled rows down the rest, the title on top below lg (Clients). One line per client: the name, who they are, what we built, their site.'
          >
            <Specimen
              names={['ClientsSection', 'limit']}
              className='[&_section]:px-0'
            >
              <ClientsSection limit={2} />
            </Specimen>
          </DesignSection>

          <DesignSection
            id='media'
            label='Patterns'
            title='FAQ, logos, media and captions'
            when='Questions as ruled rows, the logo wall, every photo in a fixed frame, and a caption under it in body text.'
          >
            <Specimen names={['FAQ', 'RuledRow as="div"']} tones stack>
              <dl className='grid gap-x-grid-3 md:grid-cols-2'>
                {FAQ.slice(0, 2).map(item => (
                  <RuledRow
                    as='div'
                    key={item.q}
                    className='flex flex-col gap-grid-half py-grid-1'
                  >
                    <dt className='type-card-title'>{item.q}</dt>
                    <dd className='text-base text-text-muted'>{item.a}</dd>
                  </RuledRow>
                ))}
              </dl>
            </Specimen>
            <Specimen
              names={['ClientLogoWall']}
              note='white silhouettes, sized by ink'
            >
              <ClientLogoWall />
            </Specimen>
            <Specimen
              names={['MediaFrame', 'caption']}
              note='work 16:10, person 1:1, wide 21:9, cropped from the center; the caption is body text, the name in the text color'
            >
              <figure className='flex max-w-72 flex-col gap-grid-half'>
                <MediaFrame shape='person'>
                  <Image
                    src={team[0].image}
                    alt={`${team[0].name}, ${team[0].title}`}
                    fill
                    sizes='288px'
                    className='object-cover'
                  />
                </MediaFrame>
                <figcaption className='text-base text-text-muted'>
                  <span className='text-text'>Jason Desiderio.</span>{' '}
                  Co-founder, engineer.
                </figcaption>
              </figure>
            </Specimen>
          </DesignSection>

          <DesignSection
            id='pieces'
            label='Patterns'
            title='Lifted-out UI pieces'
            when='How client work is shown: one piece of the real screen, enlarged and layered on the blueprint, built as HTML with sample data. The portal is shown with crops of its redesign, made-up data, no dollar amounts.'
          >
            <Specimen
              names={['UiPiece', 'patterns/pieces']}
              note='two Heatonist pieces'
            >
              <div className='grid gap-grid-1 md:grid-cols-2'>
                <ProductCardPiece />
                <ChangeLogPiece />
              </div>
            </Specimen>
          </DesignSection>

          <DesignSection
            id='quote'
            label='Patterns'
            title='Quote'
            when='A client in their own words: a large opening quote mark, the quote in regular body text, then the name (mono, text color) with optional stars and a quieter source link. A group of quotes can open with a RuledLabel: a mono caps label and a 1px hairline to the group’s right edge. The mark and stars use accent-line, ink on light and lime on dark. No box, bar or rule; stack quotes 24px apart.'
          >
            <Specimen
              names={['Quote', 'rating', 'source', 'RuledLabel']}
              tones
              stack
            >
              <div className='flex max-w-xl flex-col gap-grid-1'>
                <RuledLabel>Don’t just take our word for&nbsp;it</RuledLabel>
                <Quote
                  text='They ask the right questions, understand not just what needs to be built, but why.'
                  name='Dan A.'
                  rating={5}
                  source={
                    <a
                      href='#quote'
                      className='link-action text-text-muted hover:text-text'
                    >
                      <span className='link-label'>Read on Google</span>{' '}
                      <span aria-hidden className='link-out'>
                        ↗
                      </span>
                    </a>
                  }
                />
              </div>
            </Specimen>
          </DesignSection>

          <DesignSection
            id='chat'
            label='Patterns'
            title='Message card'
            when='One thing somebody at work says, standing on its own (Home’s warning signs): a block portrait, name, role, the words, and reactions on the card’s bottom edge that you can add to. Never in a window, with times, or two from one person, so it doesn’t read as a conversation.'
          >
            <Specimen names={['MessageCard', 'BlockAvatar']}>
              <div className='flex max-w-md flex-col gap-grid-2'>
                <ul>
                  <MessageCard message={SOUND_FAMILIAR.groups[1].messages[0]} />
                </ul>
                <div className='flex flex-wrap gap-grid-half'>
                  {BLOCK_AVATAR_NAMES.map(name => (
                    <span
                      key={name}
                      className='flex flex-col items-center gap-1'
                    >
                      <BlockAvatar name={name} className='size-12' />
                      <span className='font-mono text-xs text-text-muted'>
                        {name}
                      </span>
                    </span>
                  ))}
                </div>
              </div>
            </Specimen>
          </DesignSection>

          <DesignSection
            id='split'
            label='Patterns'
            title='Split section'
            when='One statement held still on the left, a long run of content on the right: columns 1-5 and 7-12, with column 6 as air. Below lg the two stack and nothing sticks.'
          >
            <Specimen
              names={['SplitSection', 'type-voice']}
              note='aside sticks under the nav'
            >
              <SplitSection
                aside={
                  <SectionHeading
                    label='Warning Signs'
                    title='These sound familiar? It’s time to call.'
                  />
                }
              >
                <div className='flex flex-col gap-grid-1'>
                  <span className='type-fine'>In the back office</span>
                  <blockquote className='type-voice'>
                    &ldquo;We run this on spreadsheets and it’s breaking.&rdquo;
                  </blockquote>
                  <blockquote className='type-voice'>
                    &ldquo;We pay for five tools that don’t talk to each
                    other.&rdquo;
                  </blockquote>
                </div>
              </SplitSection>
            </Specimen>
          </DesignSection>

          {/* ── Sections ── */}
          <DesignGroup title='Sections' />
          <DesignSection
            id='cards'
            label='Sections'
            title='Steps'
            when='The steps in their Home variant: five steps on one line, with how billing works under them.'
          >
            <Specimen
              names={['StepsSection', 'showBilling']}
              className='[&_section]:px-0'
            >
              <StepsSection showBilling showLink={false} />
            </Specimen>
          </DesignSection>

          <DesignSection
            id='featured'
            label='Sections'
            title='Results'
            when='The Heatonist case study as one block: heading and intro beside the Hot Ones lineup, then the numbers. It opens Clients.'
          >
            <Specimen names={['ResultsSection']}>
              <ResultsSection />
            </Specimen>
          </DesignSection>

          <DesignSection
            id='cta-band'
            label='Sections'
            title='Closing band'
            when='Last in every page’s main: one line in the largest type on the page, full width over the dots, with its button right under the line. No box, no corner marks. Default title “Tell us where it hurts most.” with Book a call and “or send us a note”; pass secondary for a second button in place of the note line. The footer below this page is the real footer.'
          >
            <Specimen
              names={['CtaBand', 'ClosingBand']}
              className='[&_section]:px-0'
            >
              <CtaBand location='design' />
            </Specimen>
          </DesignSection>

          <DesignSection
            id='section-list'
            label='Sections'
            title='Sections and their variants'
            when={
              'Page-level blocks. Each has named variants and a fixed tone, so a page picks a section instead of composing raw pieces.'
            }
          >
            <Specimen
              names={[
                'Hero',
                'ProofSection',
                'SoundFamiliarSection',
                'OfferDetail',
                'ResultsSection',
                'StepsSection',
                'AfterLaunchSection',
                'OwnershipSection',
                'WhoYouWorkWithSection',
                'CtaBand',
              ]}
            >
              <RuledList as='dl' className='flex flex-col'>
                <RuledRow
                  as='div'
                  className='grid gap-grid-half py-grid-1 md:grid-cols-[minmax(0,1fr)_minmax(0,2fr)] md:gap-grid-1'
                >
                  <dt className='type-card-title'>Hero</dt>
                  <dd className='text-base text-text-muted'>
                    home (the Home hero), page (an inner page title). Dark.
                  </dd>
                </RuledRow>
                <RuledRow
                  as='div'
                  className='grid gap-grid-half py-grid-1 md:grid-cols-[minmax(0,1fr)_minmax(0,2fr)] md:gap-grid-1'
                >
                  <dt className='type-card-title'>Proof</dt>
                  <dd className='text-base text-text-muted'>
                    one layout (Home, #results): heading, the three Heatonist
                    numbers, then the black panel of lifted-out pieces. Light.
                  </dd>
                </RuledRow>
                <RuledRow
                  as='div'
                  className='grid gap-grid-half py-grid-1 md:grid-cols-[minmax(0,1fr)_minmax(0,2fr)] md:gap-grid-1'
                >
                  <dt className='type-card-title'>Sound familiar</dt>
                  <dd className='text-base text-text-muted'>
                    one layout (Home): per place, three separate message cards
                    and what we build for it. Dark.
                  </dd>
                </RuledRow>
                <RuledRow
                  as='div'
                  className='grid gap-grid-half py-grid-1 md:grid-cols-[minmax(0,1fr)_minmax(0,2fr)] md:gap-grid-1'
                >
                  <dt className='type-card-title'>Offers</dt>
                  <dd className='text-base text-text-muted'>
                    detail: Platform&rsquo;s Run, Sell and Senior help sections
                    and the data block (OfferDetail, SeniorHelpSection,
                    DataHomeSection). Each takes the tone of its band; Platform
                    alternates light and dark.
                  </dd>
                </RuledRow>
                <RuledRow
                  as='div'
                  className='grid gap-grid-half py-grid-1 md:grid-cols-[minmax(0,1fr)_minmax(0,2fr)] md:gap-grid-1'
                >
                  <dt className='type-card-title'>Results</dt>
                  <dd className='text-base text-text-muted'>
                    one layout (top of Clients). Dark.
                  </dd>
                </RuledRow>
                <RuledRow
                  as='div'
                  className='grid gap-grid-half py-grid-1 md:grid-cols-[minmax(0,1fr)_minmax(0,2fr)] md:gap-grid-1'
                >
                  <dt className='type-card-title'>Steps</dt>
                  <dd className='text-base text-text-muted'>
                    timeline (Home, with billing, dark), rows (Process, light).
                  </dd>
                </RuledRow>
                <RuledRow
                  as='div'
                  className='grid gap-grid-half py-grid-1 md:grid-cols-[minmax(0,1fr)_minmax(0,2fr)] md:gap-grid-1'
                >
                  <dt className='type-card-title'>After launch</dt>
                  <dd className='text-base text-text-muted'>
                    one layout (Platform, #after-launch). Light.
                  </dd>
                </RuledRow>
                <RuledRow
                  as='div'
                  className='grid gap-grid-half py-grid-1 md:grid-cols-[minmax(0,1fr)_minmax(0,2fr)] md:gap-grid-1'
                >
                  <dt className='type-card-title'>Ownership</dt>
                  <dd className='text-base text-text-muted'>
                    full (six cards): light on Home, dark on Platform.
                  </dd>
                </RuledRow>
                <RuledRow
                  as='div'
                  className='grid gap-grid-half py-grid-1 md:grid-cols-[minmax(0,1fr)_minmax(0,2fr)] md:gap-grid-1'
                >
                  <dt className='type-card-title'>Who you work with</dt>
                  <dd className='text-base text-text-muted'>
                    one layout (Home): the heading with its intro beside it,
                    then the two founders side by side. Light.
                  </dd>
                </RuledRow>
                <RuledRow
                  as='div'
                  className='grid gap-grid-half py-grid-1 md:grid-cols-[minmax(0,1fr)_minmax(0,2fr)] md:gap-grid-1'
                >
                  <dt className='type-card-title'>Logo wall</dt>
                  <dd className='text-base text-text-muted'>
                    the Home hero’s foot, on the hero’s own background. Dark.
                  </dd>
                </RuledRow>
                <RuledRow
                  as='div'
                  className='grid gap-grid-half py-grid-1 md:grid-cols-[minmax(0,1fr)_minmax(0,2fr)] md:gap-grid-1'
                >
                  <dt className='type-card-title'>Closing band</dt>
                  <dd className='text-base text-text-muted'>
                    call (Book a call with &ldquo;or send us a note&rdquo;, or a
                    second button), audit (audit link only). Dark, last in every
                    page.
                  </dd>
                </RuledRow>
                <RuledRow
                  as='div'
                  className='grid gap-grid-half py-grid-1 md:grid-cols-[minmax(0,1fr)_minmax(0,2fr)] md:gap-grid-1'
                >
                  <dt className='type-card-title'>Header, footer, audit</dt>
                  <dd className='text-base text-text-muted'>
                    site chrome and the audit tool.
                  </dd>
                </RuledRow>
              </RuledList>
            </Specimen>
          </DesignSection>

          {/* ── Templates ── */}
          <DesignGroup title='Templates' />
          <DesignSection
            id='templates'
            label='Templates'
            title='Page templates'
            when={
              'Whole-page layouts in src/components/templates. A page file keeps its metadata and data loading and renders its template.'
            }
          >
            <Specimen
              names={[
                'HomeTemplate',
                'OfferPageTemplate',
                'CaseStudyTemplate',
                'ArticleShell',
                'ArticleBody',
                'ContactTemplate',
              ]}
            >
              <RuledList as='dl' className='flex flex-col'>
                <RuledRow
                  as='div'
                  className='grid gap-grid-half py-grid-1 md:grid-cols-[minmax(0,1fr)_minmax(0,2fr)] md:gap-grid-1'
                >
                  <dt className='type-card-title'>Home</dt>
                  <dd className='text-base text-text-muted'>
                    Hero home, logos and proof, then light and dark bands: sound
                    familiar, who you work with, steps with billing, ownership
                    short, closing band.
                  </dd>
                </RuledRow>
                <RuledRow
                  as='div'
                  className='grid gap-grid-half py-grid-1 md:grid-cols-[minmax(0,1fr)_minmax(0,2fr)] md:gap-grid-1'
                >
                  <dt className='type-card-title'>Offer page</dt>
                  <dd className='text-base text-text-muted'>
                    Platform: hero page, Run, Sell, Senior help, the data block
                    with ownership full, after launch, closing band.
                  </dd>
                </RuledRow>
                <RuledRow
                  as='div'
                  className='grid gap-grid-half py-grid-1 md:grid-cols-[minmax(0,1fr)_minmax(0,2fr)] md:gap-grid-1'
                >
                  <dt className='type-card-title'>Case study</dt>
                  <dd className='text-base text-text-muted'>
                    Heatonist: hero page with the numbers, spec rows, quote, the
                    work beside lifted-out pieces, its own closing band.
                  </dd>
                </RuledRow>
                <RuledRow
                  as='div'
                  className='grid gap-grid-half py-grid-1 md:grid-cols-[minmax(0,1fr)_minmax(0,2fr)] md:gap-grid-1'
                >
                  <dt className='type-card-title'>Article</dt>
                  <dd className='text-base text-text-muted'>
                    A shell shared by every post (prefetched once) and the post
                    body that streams into it.
                  </dd>
                </RuledRow>
                <RuledRow
                  as='div'
                  className='grid gap-grid-half py-grid-1 md:grid-cols-[minmax(0,1fr)_minmax(0,2fr)] md:gap-grid-1'
                >
                  <dt className='type-card-title'>Contact</dt>
                  <dd className='text-base text-text-muted'>
                    Hero page with three ways in, the call, the audit, the
                    message form.
                  </dd>
                </RuledRow>
                <RuledRow
                  as='div'
                  className='grid gap-grid-half py-grid-1 md:grid-cols-[minmax(0,1fr)_minmax(0,2fr)] md:gap-grid-1'
                >
                  <dt className='type-card-title'>Not templated yet</dt>
                  <dd className='text-base text-text-muted'>
                    Process, About, Clients, Portal, Referral, Blog list,
                    Privacy, Terms, the audit and 404 compose sections directly.
                  </dd>
                </RuledRow>
              </RuledList>
            </Specimen>
          </DesignSection>

          {/* ── Guidelines ── */}
          <DesignGroup title='Guidelines' />
          <DesignSection
            id='imagery'
            label='Guidelines'
            title='Imagery'
            when='Approved Nov 10, rule 6 Nov 13. Lint keeps every aspect ratio inside MediaFrame (design/no-raw-aspect).'
          >
            <Specimen names={['MediaFrame', 'UiPiece']} note='six rules'>
              <RuledList as='dl' className='flex flex-col'>
                <RuledRow
                  as='div'
                  className='grid gap-grid-half py-grid-1 md:grid-cols-[minmax(0,1fr)_minmax(0,2fr)] md:gap-grid-1'
                >
                  <dt className='type-card-title'>1. Color.</dt>
                  <dd className='text-base text-text-muted'>
                    Natural. No filters on photos or screenshots; logos keep
                    their one-color treatment.
                  </dd>
                </RuledRow>
                <RuledRow
                  as='div'
                  className='grid gap-grid-half py-grid-1 md:grid-cols-[minmax(0,1fr)_minmax(0,2fr)] md:gap-grid-1'
                >
                  <dt className='type-card-title'>2. Shapes.</dt>
                  <dd className='text-base text-text-muted'>
                    Three only, through MediaFrame: 16:10 for work, 1:1 for
                    people, 21:9 for full-width moments.
                  </dd>
                </RuledRow>
                <RuledRow
                  as='div'
                  className='grid gap-grid-half py-grid-1 md:grid-cols-[minmax(0,1fr)_minmax(0,2fr)] md:gap-grid-1'
                >
                  <dt className='type-card-title'>3. What goes where.</dt>
                  <dd className='text-base text-text-muted'>
                    Photos show the client’s world. Screenshots show software we
                    built, always in a frame. Drawings explain how something
                    works, never decoration.
                  </dd>
                </RuledRow>
                <RuledRow
                  as='div'
                  className='grid gap-grid-half py-grid-1 md:grid-cols-[minmax(0,1fr)_minmax(0,2fr)] md:gap-grid-1'
                >
                  <dt className='type-card-title'>4. Founder photos.</dt>
                  <dd className='text-base text-text-muted'>
                    Matching light and background.
                  </dd>
                </RuledRow>
                <RuledRow
                  as='div'
                  className='grid gap-grid-half py-grid-1 md:grid-cols-[minmax(0,1fr)_minmax(0,2fr)] md:gap-grid-1'
                >
                  <dt className='type-card-title'>5. Alt text.</dt>
                  <dd className='text-base text-text-muted'>
                    Describe what the work shows; alt=”” only for pure texture.
                  </dd>
                </RuledRow>
                <RuledRow
                  as='div'
                  className='grid gap-grid-half py-grid-1 md:grid-cols-[minmax(0,1fr)_minmax(0,2fr)] md:gap-grid-1'
                >
                  <dt className='type-card-title'>6. Lifted-out pieces.</dt>
                  <dd className='text-base text-text-muted'>
                    Approved Nov 13. Client work is shown as lifted-out pieces
                    of real UI (UiPiece): one piece of the screen, enlarged and
                    layered on the blueprint, sample data only. The portal uses
                    dark crops of its redesign (Dec 21), made-up data, no dollar
                    amounts. No lifestyle photos in new sections.
                  </dd>
                </RuledRow>
              </RuledList>
            </Specimen>
          </DesignSection>

          <DesignSection
            id='icons'
            label='Guidelines'
            title='Icons'
            when='Approved Nov 10. Lint keeps lucide-react inside the Icon primitive.'
          >
            <Specimen names={['Icon']} note='16 · 24 · 48'>
              <div className='flex flex-wrap items-end gap-grid-2 text-text'>
                {([16, 24, 48] as const).map(size => (
                  <div
                    key={size}
                    className='flex flex-col items-start gap-grid-half'
                  >
                    <div className='flex items-center gap-grid-half'>
                      <Icon icon={ArrowRight} size={size} />
                      <Icon icon={Check} size={size} />
                      <Icon icon={Menu} size={size} />
                    </div>
                    <span className='bp-label font-mono'>
                      {size}px · {size === 48 ? 1 : 2}px line
                    </span>
                  </div>
                ))}
              </div>
            </Specimen>
            <Specimen names={['Icon']} note='five rules'>
              <RuledList as='dl' className='flex flex-col'>
                <RuledRow
                  as='div'
                  className='grid gap-grid-half py-grid-1 md:grid-cols-[minmax(0,1fr)_minmax(0,2fr)] md:gap-grid-1'
                >
                  <dt className='type-card-title'>1. One set.</dt>
                  <dd className='text-base text-text-muted'>
                    Lucide, through the Icon primitive. Lint keeps lucide-react
                    inside it.
                  </dd>
                </RuledRow>
                <RuledRow
                  as='div'
                  className='grid gap-grid-half py-grid-1 md:grid-cols-[minmax(0,1fr)_minmax(0,2fr)] md:gap-grid-1'
                >
                  <dt className='type-card-title'>2. Sizes.</dt>
                  <dd className='text-base text-text-muted'>
                    16 beside text, 24 for a button that is only an icon (the
                    menu). 48 for a rare feature spot.
                  </dd>
                </RuledRow>
                <RuledRow
                  as='div'
                  className='grid gap-grid-half py-grid-1 md:grid-cols-[minmax(0,1fr)_minmax(0,2fr)] md:gap-grid-1'
                >
                  <dt className='type-card-title'>3. Lines.</dt>
                  <dd className='text-base text-text-muted'>
                    A fixed width at every size: 2px at 16 and 24, 1px at 48.
                  </dd>
                </RuledRow>
                <RuledRow
                  as='div'
                  className='grid gap-grid-half py-grid-1 md:grid-cols-[minmax(0,1fr)_minmax(0,2fr)] md:gap-grid-1'
                >
                  <dt className='type-card-title'>4. Where.</dt>
                  <dd className='text-base text-text-muted'>
                    Only in working parts: forms, the audit, arrows, the menu.
                    No icons as section decoration.
                  </dd>
                </RuledRow>
                <RuledRow
                  as='div'
                  className='grid gap-grid-half py-grid-1 md:grid-cols-[minmax(0,1fr)_minmax(0,2fr)] md:gap-grid-1'
                >
                  <dt className='type-card-title'>
                    5. Brand and social marks.
                  </dt>
                  <dd className='text-base text-text-muted'>
                    Their real shapes, in one color.
                  </dd>
                </RuledRow>
              </RuledList>
            </Specimen>
          </DesignSection>

          <DesignSection
            id='states'
            label='Guidelines'
            title='Interaction states'
            when='Approved Nov 10. Lint (design/no-raw-focus) blocks hand-made focus rings, outlines and opacity-faded disabled states.'
          >
            <Specimen
              names={['focus-ring']}
              note='keyboard focus, shown here held on (tab through the page to see it live)'
            >
              <div className='flex flex-wrap items-start gap-grid-1'>
                <div className='flex flex-col items-start gap-grid-half p-card'>
                  <span className='bp-label font-mono'>Dark band</span>
                  <Button className='focus-ring'>Book a call</Button>
                </div>
                <div className='theme-light flex flex-col items-start gap-grid-half p-card'>
                  <span className='bp-label font-mono'>Light band</span>
                  <Button variant='outline' className='focus-ring'>
                    See our services
                  </Button>
                </div>
              </div>
            </Specimen>
            <Specimen
              names={['Button']}
              note='rest · pressed (down 1px) · disabled · loading'
            >
              <div className='flex flex-wrap items-center gap-grid-1'>
                <Button>Send message</Button>
                <Button className='translate-y-px'>Send message</Button>
                <Button disabled>Send message</Button>
                <Button loading loadingLabel='Sending…'>
                  Send message
                </Button>
              </div>
              <div className='mt-grid-1 flex flex-wrap items-center gap-grid-1'>
                <Button variant='outline'>Send to the team</Button>
                <Button variant='outline' disabled>
                  Send to the team
                </Button>
                <Button variant='outline' loading loadingLabel='Sending…'>
                  Send to the team
                </Button>
              </div>
            </Specimen>
            <Specimen
              names={['Input', 'FieldError']}
              note='disabled · error under the field'
            >
              <div className='grid max-w-2xl gap-grid-1 md:grid-cols-2'>
                <div className='flex flex-col gap-2'>
                  <Input placeholder='you@company.com' disabled />
                </div>
                <div className='flex flex-col gap-2'>
                  <Input defaultValue='name@' aria-invalid />
                  <FieldError>Please enter a valid email address.</FieldError>
                </div>
              </div>
            </Specimen>
            <Specimen names={['Button']} note='the five rules'>
              <RuledList as='dl' className='flex flex-col'>
                <RuledRow
                  as='div'
                  className='grid gap-grid-half py-grid-1 md:grid-cols-[minmax(0,1fr)_minmax(0,2fr)] md:gap-grid-1'
                >
                  <dt className='type-card-title'>1. Focus.</dt>
                  <dd className='text-base text-text-muted'>
                    One ring: 2px with a 2px gap, on keyboard focus only
                    (:focus-visible). Accent-subtle on dark bands, solid ink on
                    light ones, so it reaches 3:1 on both. Every focusable
                    element gets it from the global focus-ring; nothing sets its
                    own.
                  </dd>
                </RuledRow>
                <RuledRow
                  as='div'
                  className='grid gap-grid-half py-grid-1 md:grid-cols-[minmax(0,1fr)_minmax(0,2fr)] md:gap-grid-1'
                >
                  <dt className='type-card-title'>2. Pressed.</dt>
                  <dd className='text-base text-text-muted'>
                    Buttons move down 1px while pressed, nothing else.
                  </dd>
                </RuledRow>
                <RuledRow
                  as='div'
                  className='grid gap-grid-half py-grid-1 md:grid-cols-[minmax(0,1fr)_minmax(0,2fr)] md:gap-grid-1'
                >
                  <dt className='type-card-title'>3. Disabled.</dt>
                  <dd className='text-base text-text-muted'>
                    One look: muted text on the muted line, no fill, and a
                    not-allowed cursor. Never faded with opacity.
                  </dd>
                </RuledRow>
                <RuledRow
                  as='div'
                  className='grid gap-grid-half py-grid-1 md:grid-cols-[minmax(0,1fr)_minmax(0,2fr)] md:gap-grid-1'
                >
                  <dt className='type-card-title'>4. Loading.</dt>
                  <dd className='text-base text-text-muted'>
                    The button’s label changes (“Sending…”) with a 16px spinner
                    in front, and the button is disabled until it’s done. The
                    audit keeps its progress bar.
                  </dd>
                </RuledRow>
                <RuledRow
                  as='div'
                  className='grid gap-grid-half py-grid-1 md:grid-cols-[minmax(0,1fr)_minmax(0,2fr)] md:gap-grid-1'
                >
                  <dt className='type-card-title'>5. Errors and success.</dt>
                  <dd className='text-base text-text-muted'>
                    An error is one plain sentence right under its field, in the
                    danger color, announced as it appears. Success replaces the
                    form in place.
                  </dd>
                </RuledRow>
              </RuledList>
            </Specimen>
          </DesignSection>

          <DesignSection
            id='a11y'
            label='Guidelines'
            title='Accessibility'
            when='Approved Nov 10. npm run test:a11y and npm run test:contrast check it on every page.'
          >
            <Specimen
              names={['Input', 'Checkbox', 'Button']}
              note='control edges at 3:1, next to a soft decorative line'
            >
              <div className='grid max-w-2xl gap-grid-1 md:grid-cols-2'>
                <Input placeholder='Field edge: control' />
                <Card className='flex items-center p-grid-half text-base text-text-muted'>
                  Card edge: border (decorative)
                </Card>
                <Button variant='outline' className='self-start'>
                  Outline button
                </Button>
              </div>
            </Specimen>
            <Specimen names={['SkipLink']} note='the five rules'>
              <RuledList as='dl' className='flex flex-col'>
                <RuledRow
                  as='div'
                  className='grid gap-grid-half py-grid-1 md:grid-cols-[minmax(0,1fr)_minmax(0,2fr)] md:gap-grid-1'
                >
                  <dt className='type-card-title'>1. The bar.</dt>
                  <dd className='text-base text-text-muted'>
                    WCAG 2.2 AA on every page.
                  </dd>
                </RuledRow>
                <RuledRow
                  as='div'
                  className='grid gap-grid-half py-grid-1 md:grid-cols-[minmax(0,1fr)_minmax(0,2fr)] md:gap-grid-1'
                >
                  <dt className='type-card-title'>2. Focus.</dt>
                  <dd className='text-base text-text-muted'>
                    The one focus ring from Interaction states, 3:1 on dark and
                    light bands.
                  </dd>
                </RuledRow>
                <RuledRow
                  as='div'
                  className='grid gap-grid-half py-grid-1 md:grid-cols-[minmax(0,1fr)_minmax(0,2fr)] md:gap-grid-1'
                >
                  <dt className='type-card-title'>3. Skip to content.</dt>
                  <dd className='text-base text-text-muted'>
                    The first thing Tab reaches on every page, shown only on
                    keyboard focus. It jumps past the header to the page’s main
                    content.
                  </dd>
                </RuledRow>
                <RuledRow
                  as='div'
                  className='grid gap-grid-half py-grid-1 md:grid-cols-[minmax(0,1fr)_minmax(0,2fr)] md:gap-grid-1'
                >
                  <dt className='type-card-title'>4. Checked, not hoped.</dt>
                  <dd className='text-base text-text-muted'>
                    An axe scan of every page at 390 and 1440 fails on serious
                    or critical issues, and checks one h1 per page with no
                    skipped heading levels, no repeated ids and the skip link
                    (npm run test:a11y).
                  </dd>
                </RuledRow>
                <RuledRow
                  as='div'
                  className='grid gap-grid-half py-grid-1 md:grid-cols-[minmax(0,1fr)_minmax(0,2fr)] md:gap-grid-1'
                >
                  <dt className='type-card-title'>5. Lines that matter.</dt>
                  <dd className='text-base text-text-muted'>
                    Decorative lines stay soft. The edge of anything you click
                    or type into (fields, checkboxes, outline buttons) reaches
                    3:1, from the control color.
                  </dd>
                </RuledRow>
              </RuledList>
            </Specimen>
          </DesignSection>

          <DesignSection
            id='voice'
            label='Guidelines'
            title='Voice'
            when='How the site sounds. Approved Nov 10. The banned phrases and British spellings fail npm run lint (scripts/voice.mjs).'
          >
            <Specimen names={['scripts/voice.mjs']} note='six rules'>
              <RuledList as='dl' className='flex flex-col'>
                <RuledRow
                  as='div'
                  className='grid gap-grid-half py-grid-1 md:grid-cols-[minmax(0,1fr)_minmax(0,2fr)] md:gap-grid-1'
                >
                  <dt className='type-card-title'>1. Say what we do.</dt>
                  <dd className='text-base text-text-muted'>
                    Describe the work plainly. AI is a tool we use, not who we
                    are. Never “small business” or “Next.js agency”.
                  </dd>
                </RuledRow>
                <RuledRow
                  as='div'
                  className='grid gap-grid-half py-grid-1 md:grid-cols-[minmax(0,1fr)_minmax(0,2fr)] md:gap-grid-1'
                >
                  <dt className='type-card-title'>2. Short and active.</dt>
                  <dd className='text-base text-text-muted'>
                    Short words, active verbs. Cut any word that can go.
                  </dd>
                </RuledRow>
                <RuledRow
                  as='div'
                  className='grid gap-grid-half py-grid-1 md:grid-cols-[minmax(0,1fr)_minmax(0,2fr)] md:gap-grid-1'
                >
                  <dt className='type-card-title'>3. Concrete or nothing.</dt>
                  <dd className='text-base text-text-muted'>
                    Name tools, times and numbers. Only claim what we can prove;
                    client numbers only with the client’s OK.
                  </dd>
                </RuledRow>
                <RuledRow
                  as='div'
                  className='grid gap-grid-half py-grid-1 md:grid-cols-[minmax(0,1fr)_minmax(0,2fr)] md:gap-grid-1'
                >
                  <dt className='type-card-title'>
                    4. Sound like the engineers you’ll meet.
                  </dt>
                  <dd className='text-base text-text-muted'>
                    “We” and “you”, no hype, no stock phrases.
                  </dd>
                </RuledRow>
                <RuledRow
                  as='div'
                  className='grid gap-grid-half py-grid-1 md:grid-cols-[minmax(0,1fr)_minmax(0,2fr)] md:gap-grid-1'
                >
                  <dt className='type-card-title'>5. Our own words.</dt>
                  <dd className='text-base text-text-muted'>
                    Never borrow phrasing from another site.
                  </dd>
                </RuledRow>
                <RuledRow
                  as='div'
                  className='grid gap-grid-half py-grid-1 md:grid-cols-[minmax(0,1fr)_minmax(0,2fr)] md:gap-grid-1'
                >
                  <dt className='type-card-title'>6. House style.</dt>
                  <dd className='text-base text-text-muted'>
                    US spelling, sentence case for headings and buttons, no
                    prices except the Managed services plans.
                  </dd>
                </RuledRow>
              </RuledList>
            </Specimen>
          </DesignSection>
        </div>
      </Section>
    </main>
  )
}
