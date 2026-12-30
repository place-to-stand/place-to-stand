import type { Message } from '@/src/components/patterns/message-card'
import { heatonistCaseStudy } from '@/src/lib/case-study-heatonist'
import {
  MANAGED_HEADER,
  MANAGED_SERVICES_PATH,
} from '@/src/lib/managed-services'

/**
 * Home page copy (approved Nov 13). The hero, steps, ownership and closing
 * band keep their copy in their own components and src/lib/offers.ts; this
 * holds the sections built for Home: proof, the "Sound familiar?" groups and
 * who you work with. Referral reuses WHO_YOU_WORK_WITH_HOME.
 */

export const HOME_HERO = {
  sub: 'Our senior engineers build the systems behind your business and the stores in front of it. We keep building after launch, for as long as you want. You own the code and the data, with no seat fees.',
  auditLead: 'Not ready to talk?',
} as const

export const HOME_PROOF = {
  label: 'Client Results',
  // A no-break space keeps "Hot Ones" on one line.
  title: 'Building for Heatonist and Hot\u00a0Ones since 2023.',
  // The last sentence names the offer (Dec 21), in the case study's words.
  body: 'Online stores and Shopify apps for Heatonist and its long-time partner, Hot Ones. They hire us by the hour, and we’ve been their engineering team ever since.',
  // The case study's numbers; the first drops its "since April 2023", which
  // the title already says.
  stats: heatonistCaseStudy.stats.map(s => ({
    ...s,
    label: s.label.replace(' since April 2023', ''),
  })),
  links: [
    { label: 'Read the Heatonist case study', href: '/clients/heatonist' },
    {
      label: 'See senior engineers for your team',
      href: '/services#senior-help',
    },
  ],
} as const

export const SOUND_FAMILIAR = {
  label: 'Warning Signs',
  /** Proposal (Nov 15): the signs to listen for in your own company. */
  // Jason’s headline (Nov 15).
  title: 'These sound familiar? It’s time to call.',
  intro:
    'Stop bending your business to fit your software. Each of these could be holding you back. None of them have to stay that way.',
  // Each group is three separate messages (Dec 20), every one from its own
  // made-up person; the words are unchanged from the chats they were in.
  // No-break spaces keep "can’t do" and "for us" together.
  groups: [
    {
      name: 'In the back office',
      messages: [
        {
          name: 'Dana',
          role: 'Ops lead',
          text: 'We run this on spreadsheets and it’s breaking.',
          reactions: [['😩', 2]],
        },
        {
          name: 'Marcus',
          role: 'Finance',
          text: 'We pay for five tools that don’t talk to each\u00a0other.',
          reactions: [['💯', 3]],
        },
        {
          name: 'Rachel',
          role: 'Owner',
          text: 'I have all this data and still can’t answer one simple question about my business.',
        },
      ],
      build:
        'One system for the work behind the scenes, built around how you work, with all your data in one place. We run Place To Stand on it ourselves.',
      link: { label: 'Run your business', href: '/services#run' },
    },
    {
      name: 'In your store',
      messages: [
        {
          name: 'Priya',
          role: 'Marketing',
          text: 'Our Shopify store can’t\u00a0do the thing we need.',
          reactions: [['👀', 4]],
        },
        {
          name: 'Leo',
          role: 'Support',
          text: 'Orders come in by DM, text and phone, and we lose track of them.',
          reactions: [
            ['😩', 1],
            ['🙃', 2],
          ],
        },
        {
          name: 'Elena',
          role: 'Merchandising',
          text: 'Off-the-shelf store tools weren’t built to sell what we sell.',
        },
      ],
      build:
        'A store built around what you sell, on Shopify when it fits and custom when it doesn’t. Every order lands in one place, however it came in.',
      link: { label: 'Sell online', href: '/services#sell' },
    },
    {
      name: 'On the tech side',
      messages: [
        {
          name: 'Sam',
          role: 'Founder',
          text: 'We need a developer but can’t hire one full\u2011time.',
          reactions: [['🙏', 1]],
        },
        {
          name: 'Jordan',
          role: 'Head of ops',
          text: 'Someone built this for\u00a0us and disappeared.',
          reactions: [['😬', 5]],
        },
        {
          name: 'Owen',
          role: 'Product',
          text: 'We built it with AI and now it keeps breaking.',
        },
      ],
      build:
        'Senior engineers who stick around. We’re able to pick up where others left off, fix what AI built, and work alongside your\u00a0developers.',
      link: { label: 'Senior engineers', href: '/services#senior-help' },
    },
  ] as {
    name: string
    messages: Message[]
    build: string
    link: { label: string; href: string }
  }[],
}

/** Two clients in their own words: excerpts from our public Google reviews
 *  (read Nov 15, 2026), trimmed with an ellipsis where marked. Their own
 *  section, after Client Results (Dec 20). */
export const CLIENT_QUOTES = {
  label: 'What clients say',
  picks: [
    {
      text: 'They ask the right questions, understand not just what needs to be built, but why… It genuinely feels like they’re part of our team rather than an outside company.',
      name: 'Dan A.',
      url: 'https://share.google/UdDwjx0vGokNHla8f',
    },
    {
      text: 'Jason and Kris have been fantastic to work with… always responsive and willing to jump on a call to help us find the best solutions.',
      name: 'Eric C.',
      url: 'https://share.google/RxyKMm1HU8hyCZ0jo',
    },
  ],
} as const

export const WHO_YOU_WORK_WITH_HOME = {
  label: 'Who You Work With',
  title: 'The people on the call build it.',
  body: 'No account managers and no middlemen. You talk to the engineers who build it, so nothing gets lost along the way.',
  /** Home's one line per founder, matched to src/lib/team.ts by name. */
  founders: {
    'Jason Desiderio':
      'Led the teams behind Squarespace’s drag-and-drop website builder, used by millions of people with little to no training. Now he builds software just as easy for your team to use.',
    'Kris Crawford':
      'Designed physical systems built to last decades; now he builds software that holds up just as well. After ten years running his own businesses, he knows what yours needs.',
  } as Record<string, string>,
} as const

/** Home's "How it works" intro: moved here from "Who you work with" (Nov 15)
 *  so the AI workflow and the 5x stay on Home. */
export const HOW_IT_WORKS_HOME_INTRO =
  'The most important piece ships first, so you’re using real software in weeks, not months.'

/** Managed services on Home, right after the Heatonist proof (Dec 21): our
 *  most packaged offer, with its two plans. Words from the Managed services
 *  page, so both say the same thing. */
export const HOME_MANAGED = {
  label: 'Managed Services',
  title: MANAGED_HEADER.title,
  intro: MANAGED_HEADER.intro,
  link: { label: 'See managed services', href: MANAGED_SERVICES_PATH },
} as const
