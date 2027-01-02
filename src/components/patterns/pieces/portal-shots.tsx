import Image from 'next/image'
import { UiPiece } from '@/src/components/patterns/ui-piece'
import { cn } from '@/src/lib/utils'
import type { PortalModuleId } from '@/src/lib/portal'

/**
 * Portal pictures, cropped from the portal redesign artboard in dark mode
 * (Jason, Dec 21): made-up data, every dollar amount scrubbed. Each p-* file
 * is one whole screen or panel, drawn at a narrow window so its text reads at
 * card size: no card, column or row is cut by the picture's edge (Dec 28).
 */
/** `width` and `height` are the file's own, for a picture that is not
 *  16:10 (a dialog or a strip cut close, with no empty backdrop). */
type Shot = { src: string; alt: string; width?: number; height?: number }

const MODULE_SHOTS: Record<PortalModuleId, Shot> = {
  crm: {
    src: '/portal/p-crm.webp',
    alt: 'The leads board: cards for Copperline Bikes and Quarry Bakery in their stages, with the next step, days in stage and an overdue follow-up in red.',
  },
  tasks: {
    src: '/portal/p-tasks.webp',
    alt: 'A project’s task board filtered to one person: tasks On deck and In progress, with due dates, comments and hours logged.',
  },
  time: {
    src: '/portal/p-time.webp',
    alt: 'The time log: hours logged and billable this week at the top, then today’s entries by person, client and project.',
  },
  invoices: {
    src: '/portal/p-invoices.webp',
    alt: 'A client’s invoices in the client portal: one sent, two paid, each with the date it was issued and paid.',
  },
  reports: {
    src: '/portal/p-reports.webp',
    alt: 'The week’s numbers: tasks due and hours logged, then what needs you today.',
  },
  client: {
    src: '/portal/p-client.webp',
    alt: 'The client portal dashboard for Harbor & Pine Coffee: 62 of 100 prepaid hours left, one unpaid invoice and open tasks.',
  },
  forms: {
    src: '/portal/p-forms.webp',
    alt: 'Website form submissions: each visitor, the form they used and their message, with one flagged as possible spam.',
  },
  ai: {
    src: '/portal/p-ai-tight.webp',
    width: 1317,
    height: 1021,
    alt: 'A person’s integrations: Google Workspace and GitHub connected, and Claude approved as a connected app.',
  },
  roles: {
    src: '/portal/p-roles.webp',
    alt: 'Roles and permissions: what each role can see, from leads to hours and invoices.',
  },
  activity: {
    src: '/portal/p-activity-tight.webp',
    width: 1168,
    height: 357,
    alt: 'The activity log: one line per change, naming who moved, updated, turned or archived which lead, and when.',
  },
  search: {
    src: '/portal/p-search-tight.webp',
    width: 1206,
    height: 1026,
    alt: 'Search with “harbor” typed in, finding a company, a project, a person and invoices.',
  },
  undo: {
    src: '/portal/p-undo.webp',
    alt: 'A task with two unsaved changes marked, and Undo, Redo, Save and Save and close at the bottom.',
  },
}

/** The portal's screens, in carousel order. */
export const PORTAL_SCREEN_SHOTS = [
  {
    caption: 'Home',
    src: '/portal/s-home.webp',
    alt: 'The portal home page: what needs you today across billing, tasks and leads, this week’s plan, your hours and a summary of yesterday.',
  },
  {
    caption: 'Leads board',
    src: '/portal/s-leads.webp',
    alt: 'The leads board, with every lead in its stage from new opportunity to on ice.',
  },
  {
    caption: 'Lead',
    src: '/portal/s-lead.webp',
    alt: 'One lead open: the deal, its contacts and source on the left; tasks, updates and email on the right.',
  },
  {
    caption: 'Project board',
    src: '/portal/s-board.webp',
    alt: 'A project’s task board, from on deck to done.',
  },
  {
    caption: 'Time logs',
    src: '/portal/s-time.webp',
    alt: 'The week’s time logs, grouped by day, with hours logged, billable and not yet invoiced at the top.',
  },
  {
    caption: 'Managed services',
    src: '/portal/s-managed.webp',
    alt: 'Managed services: each client’s contract with its last report, next run and findings to review.',
  },
  {
    caption: 'Keyboard shortcuts',
    src: '/portal/s-keys.webp',
    alt: 'The keyboard shortcuts: search and go anywhere, save, undo, move between rows, cards and projects, and format text, all from the keyboard.',
  },
  {
    caption: 'On a phone',
    src: '/portal/s-phone.webp',
    alt: 'The portal on three phones: the companies list, a company with its hours and billing, and a lead with its follow-up and contacts.',
  },
] as const

/**
 * A portal picture's frame: the dark crop sits straight on the band with a
 * 1px edge, over the dashed outline of the layer it was lifted from. No card
 * around it: a dark screen in a white mat read as a raw screenshot (Dec 26).
 */
function PortalFrame({
  shot,
  sizes,
  className,
  width = 1280,
  height = 800,
  priority,
}: {
  shot: Shot
  sizes: string
  className?: string
  width?: number
  height?: number
  /** At the top of a page: load it at once. */
  priority?: boolean
}) {
  return (
    <figure
      className={cn('relative mr-grid-half mb-grid-half min-w-0', className)}
    >
      <div
        aria-hidden
        className='absolute inset-0 translate-x-grid-half translate-y-grid-half border border-dashed border-line'
      />
      <Image
        src={shot.src}
        alt={shot.alt}
        width={shot.width ?? width}
        height={shot.height ?? height}
        sizes={sizes}
        priority={priority}
        className='relative block h-auto w-full border border-border'
      />
    </figure>
  )
}

/** One module's picture on the Portal page (and Services' CRM). */
export function PortalModuleShot({
  id,
  className,
}: {
  id: PortalModuleId
  className?: string
}) {
  return (
    <PortalFrame
      shot={MODULE_SHOTS[id]}
      sizes='(min-width: 1024px) 640px, 100vw'
      className={className}
    />
  )
}

/** The Managed services screen: one card per contract. */
export function PortalManagedShot({ className }: { className?: string }) {
  return (
    <PortalFrame
      shot={{
        src: '/portal/p-managed.webp',
        alt: 'Managed services in the portal: one card per client with its last report, next run and findings to review.',
      }}
      sizes='(min-width: 1280px) 800px, 100vw'
      className={className}
    />
  )
}

/** Home's set piece: the project board, full width, two cards to a lane. */
export function PortalBoardWide({ className }: { className?: string }) {
  return (
    <PortalFrame
      shot={{
        src: '/portal/p-board-wide.webp',
        alt: PORTAL_SCREEN_SHOTS[3].alt,
      }}
      width={1600}
      height={662}
      sizes='(min-width: 1440px) 1344px, 100vw'
      className={className}
    />
  )
}

/** One full screen for the carousel, by position. */
export function PortalScreenShot({ index }: { index: number }) {
  const shot = PORTAL_SCREEN_SHOTS[index]
  return (
    <UiPiece alt={shot.alt} width='full' screenshot tight>
      <Image
        src={shot.src}
        alt=''
        width={1600}
        height={1000}
        sizes='(min-width: 1440px) 1344px, 100vw'
      />
    </UiPiece>
  )
}

const HERO_SHOTS = {
  'Managed services': '/portal/p-managed.webp',
  'Project board': '/portal/p-tasks.webp',
  Home: '/portal/p-home.webp',
} as const

/** One whole portal screen, for the top of an inner page. */
export function PortalHeroShot({
  caption,
  className,
}: {
  caption: keyof typeof HERO_SHOTS
  className?: string
}) {
  const found = PORTAL_SCREEN_SHOTS.find(s => s.caption === caption)!
  return (
    <PortalFrame
      shot={{ src: HERO_SHOTS[caption], alt: found.alt }}
      width={1600}
      height={1000}
      priority
      sizes='(min-width: 1280px) 660px, 100vw'
      className={className}
    />
  )
}

const MANAGED_SHOTS = {
  run: {
    src: '/portal/p-run.webp',
    alt: 'A weekly report in the portal: 11 findings, three new ones to review by severity, two resolved, and which services were checked.',
  },
  finding: {
    src: '/portal/p-finding.webp',
    alt: 'One finding open: what is wrong, the line of code as evidence, a suggested fix, and the decision to record.',
  },
  task: {
    src: '/portal/p-task.webp',
    alt: 'One task open in the portal: what to fix, who has it, the hours logged, and two engineers agreeing to check the fix on staging.',
  },
} as const

/** One record open: a scan's report, a finding, or a task. */
export function PortalManagedWorkShot({
  id,
  className,
}: {
  id: keyof typeof MANAGED_SHOTS
  className?: string
}) {
  return (
    <PortalFrame
      shot={MANAGED_SHOTS[id]}
      width={1600}
      height={1000}
      sizes='(min-width: 1024px) 780px, 100vw'
      className={className}
    />
  )
}
