import Image from 'next/image'
import { UiPiece } from '@/src/components/patterns/ui-piece'
import type { PortalModuleId } from '@/src/lib/portal'

/**
 * Portal pictures, cropped from the portal redesign artboard in dark mode
 * (Jason, Dec 21): made-up data, every dollar amount scrubbed. All files in
 * public/portal are 16:10.
 */
type Shot = { src: string; alt: string }

const MODULE_SHOTS: Record<PortalModuleId, Shot> = {
  crm: {
    src: '/portal/crm.webp',
    alt: 'The leads board: cards for Copperline Bikes, Quarry Bakery and Meridian Fitness in their stages, with the next step, days in stage and an overdue follow-up in red.',
  },
  tasks: {
    src: '/portal/tasks.webp',
    alt: 'A project’s task board filtered to one person: tasks On deck, In progress and Blocked, with due dates, comments and hours logged.',
  },
  time: {
    src: '/portal/time.webp',
    alt: 'The time log: hours logged and billable this week at the top, then today’s entries by person, client and project.',
  },
  invoices: {
    src: '/portal/invoices.webp',
    alt: 'A client’s invoices in the client portal: one sent, two paid, each with the date it was issued and paid.',
  },
  reports: {
    src: '/portal/reports.webp',
    alt: 'The week’s numbers: tasks due, hours logged and managed services to review, then what needs you today.',
  },
  client: {
    src: '/portal/client.webp',
    alt: 'The client portal dashboard for Harbor & Pine Coffee: 62 of 100 prepaid hours left, open tasks and their projects.',
  },
  forms: {
    src: '/portal/forms.webp',
    alt: 'Website form submissions: each visitor, the form they used and their message, with one flagged as possible spam.',
  },
  ai: {
    src: '/portal/ai.webp',
    alt: 'A person’s integrations: Google Workspace and GitHub connected, and Claude approved as a connected app.',
  },
  roles: {
    src: '/portal/roles.webp',
    alt: 'Roles and permissions: what Admin, Sales and Client can each see, from leads to hours and invoices.',
  },
  activity: {
    src: '/portal/activity.webp',
    alt: 'The activity log: one line per change, naming who moved, updated, turned or archived which lead, and when.',
  },
  search: {
    src: '/portal/search.webp',
    alt: 'Search with “harbor” typed in, finding a company, a project, a person, two invoices and a task.',
  },
  undo: {
    src: '/portal/undo.webp',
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

/** The stage carries the description, so the image itself is decorative. */
function Picture({ src, sizes }: { src: string; sizes: string }) {
  return <Image src={src} alt='' width={1600} height={1000} sizes={sizes} />
}

/** One module's picture on the Portal page (and Platform's CRM). */
export function PortalModuleShot({
  id,
  className,
}: {
  id: PortalModuleId
  className?: string
}) {
  const shot = MODULE_SHOTS[id]
  return (
    <UiPiece alt={shot.alt} width='full' screenshot tight className={className}>
      <Picture src={shot.src} sizes='(min-width: 1024px) 640px, 100vw' />
    </UiPiece>
  )
}

/** One full screen for the carousel, by position. */
export function PortalScreenShot({ index }: { index: number }) {
  const shot = PORTAL_SCREEN_SHOTS[index]
  return (
    <UiPiece alt={shot.alt} width='full' screenshot tight>
      <Picture src={shot.src} sizes='(min-width: 1440px) 1344px, 100vw' />
    </UiPiece>
  )
}
