/* oxlint-disable design/no-raw-border -- small pieces of UI being shown (an owner tag, feature tags), not boxes on the page */
import type { ReactNode } from 'react'
import {
  Check,
  Database,
  GitBranch,
  Icon,
  type LucideIcon,
  ServerCog,
  Terminal,
} from '@/src/components/primitives/icon'
import {
  BLOCK_AVATAR_NAMES,
  BlockAvatar,
} from '@/src/components/patterns/block-avatars'

/** An account and who owns it: always the client. */
function Owned({ icon, name }: { icon: LucideIcon; name: string }) {
  return (
    <>
      <span className='flex min-w-0 items-center gap-2 text-text'>
        <Icon icon={icon} size={16} className='text-text-muted' />
        <span className='truncate'>{name}</span>
      </span>
      <span className='shrink-0 bg-accent px-2 py-1 text-sm leading-none font-medium text-ink'>
        Owner: you
      </span>
    </>
  )
}

/** What each ownership point looks like in practice, keyed by its title in
 *  OWNERSHIP (src/lib/offers.ts). Sample names only. */
const ARTIFACTS: Record<string, ReactNode> = {
  'Your code.': <Owned icon={GitBranch} name='your-company/app' />,
  'Your data.': <Owned icon={Database} name='your-company-db' />,
  'Your infrastructure.': <Owned icon={ServerCog} name='your-company.com' />,
  'No seat fees.': (
    <span className='flex gap-1'>
      {BLOCK_AVATAR_NAMES.slice(0, 7).map(name => (
        <BlockAvatar key={name} name={name} className='size-7' />
      ))}
      <span className='flex size-7 items-center justify-center border border-dashed border-line text-text'>
        +
      </span>
    </span>
  ),
  'No paying twice.': (
    <span className='flex gap-2 text-text'>
      {['CRM', 'Invoices', 'Reports'].map(name => (
        <span
          key={name}
          className='flex items-center gap-1 border border-border-light bg-bg-card px-2 py-1 text-sm leading-none'
        >
          <Icon icon={Check} size={16} />
          {name}
        </span>
      ))}
    </span>
  ),
  'No lock-in.': (
    <span className='flex min-w-0 items-center gap-2 text-text'>
      <Icon icon={Terminal} size={16} className='text-text-muted' />
      <span className='truncate'>git clone your-company/app</span>
    </span>
  ),
}

/**
 * The strip across the top of an ownership card: one concrete thing the
 * client ends up holding (a repository, a database, the servers, seats).
 * Decoration for the words under it, so hidden from screen readers. Nothing
 * for a title it doesn't know.
 */
export function OwnershipArtifact({ title }: { title: string }) {
  const artifact = ARTIFACTS[title]
  if (!artifact) return null
  return (
    <div
      aria-hidden
      className='flex h-grid-2 items-center justify-between gap-grid-half overflow-hidden border-b border-border bg-bg-elevated px-grid-1 font-mono text-sm md:h-grid-3 xl:px-card'
    >
      {artifact}
    </div>
  )
}
