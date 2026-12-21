import { OFFERS, PLAN_HOURS, SENIOR_HELP } from '@/src/lib/offers'

const [run, sell] = OFFERS

export type Service = {
  slug: string
  title: string
  tagline: string
  description: string
  icon: string
  features: string[]
}

/**
 * The services list used by the audit page, Referral and the Services
 * structured data. It mirrors Services (src/lib/offers.ts): the three kinds
 * of work, then the after-launch services. Keep the two in step, and keep
 * the slugs: stored audit results refer to them.
 */
export const services: Service[] = [
  {
    slug: 'run-your-business',
    title: 'Run your business',
    tagline: 'One system for the work behind the scenes',
    description: `${run.summary} Every person and every AI tool sees only what their role allows.`,
    icon: 'GitBranch',
    features: [
      'Team workspace: clients, projects, tasks and time',
      'CRM: every lead, contact and company, with its whole history',
      'Workflows: the steps your team repeats, done the same way every time',
      'Automations: reports, reminders and syncing data between tools',
      'Client portal: progress, hours and payments for your customers',
      'Reports: live numbers from your own data',
      'Website: your marketing site, with every form feeding the CRM',
    ],
  },
  {
    slug: 'sell-online',
    title: 'Sell online',
    tagline: 'Custom stores and marketplaces, on Shopify when it fits',
    description: `${sell.summary} Built for brands like Hot Ones and Heatonist.`,
    icon: 'Code2',
    features: [
      'Custom marketplaces',
      'Shopify stores and apps',
      'Made-to-order and drop-ship',
      'Order intake',
      'Payments',
      'Order routing',
    ],
  },
  {
    slug: 'senior-help',
    title: 'Senior engineers for your team',
    tagline: 'Someone senior beside the team you have',
    description: SENIOR_HELP.summary,
    icon: 'Users',
    features: SENIOR_HELP.items.map(item => item.name),
  },
  {
    slug: 'managed-services',
    title: 'Managed services',
    tagline: 'We keep it running after launch',
    description: `Uptime and security checks, updates tested before they go live, and fixes for what we find, with a monthly email and a 30-minute check-in. ${PLAN_HOURS}`,
    icon: 'ServerCog',
    features: [
      'Uptime, sign-in and security checks',
      'Updates tested before they go live',
      'Fixes for what the checks find',
      'A monthly email and a 30-minute check-in',
    ],
  },
  {
    slug: 'technical-consulting',
    title: 'Technical consulting',
    tagline: 'What to build, buy or hire for',
    description:
      'Advice from people who build every day: which tools to keep, what to build, and who to hire.',
    icon: 'Compass',
    features: [
      'Stack and vendor reviews',
      'Build, buy or hire decisions',
      'Roadmaps sized to your stage',
    ],
  },
  {
    slug: 'training',
    title: 'Training',
    tagline: 'Your team on AI tools, on real work',
    description:
      'We teach your team to use AI tools on their own real tasks while we build, so they move faster from day one.',
    icon: 'BarChart3',
    features: [
      'Small groups, real tasks from their own jobs',
      'Starts while the build happens',
    ],
  },
]

/** Where each offer is told in full: its Services section or its own page. */
const OFFER_LINKS: Record<
  string,
  { label: string; href: `/${string}`; name?: string }
> = {
  'run-your-business': { label: 'See the system', href: '/services#run' },
  'sell-online': { label: 'See stores', href: '/services#sell' },
  // Short here: the full name is its section's title further down.
  'senior-help': {
    name: 'Senior engineers',
    label: 'See how we join',
    href: '/services#senior-help',
  },
  'managed-services': {
    label: 'See managed services',
    href: '/services/managed-services',
  },
}

/** The four offers at the top of Services (Dec 21), so every offer is in
 *  one place: the same names and taglines as this list, each linking on. */
export const PLATFORM_OFFERS = services
  .filter(s => s.slug in OFFER_LINKS)
  .map(s => ({
    name: OFFER_LINKS[s.slug].name ?? s.title,
    body: `${s.tagline}.`,
    link: OFFER_LINKS[s.slug],
  }))
