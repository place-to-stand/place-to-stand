/* oxlint-disable design/no-raw-border -- the strip's own bottom line, inside its card */
import type { ReactNode } from 'react'
import {
  Contact,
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

/** One concrete thing and the fact about it that proves the card's point. */
function Example({
  icon,
  name,
  fact,
}: {
  icon: LucideIcon
  name: string
  fact: string
}) {
  return (
    <>
      <span className='flex min-w-0 items-center gap-2 text-text'>
        <Icon icon={icon} size={16} className='text-text-muted' />
        <span className='truncate'>{name}</span>
      </span>
      <span className='shrink-0 text-text-muted'>{fact}</span>
    </>
  )
}

/** What each ownership point looks like in practice, keyed by its title in
 *  OWNERSHIP (src/lib/offers.ts). Six different examples, so no fact shows
 *  twice (Dec 20). Sample names only. */
const ARTIFACTS: Record<string, ReactNode> = {
  'Your code.': (
    <Example icon={GitBranch} name='your-company/app' fact='Owner: you' />
  ),
  'Your data.': (
    <Example icon={Database} name='your-company-db' fact='AI training: off' />
  ),
  'Your infrastructure.': (
    <Example icon={ServerCog} name='Hosting' fact='Billed to you' />
  ),
  'No seat fees.': (
    <>
      <span className='flex gap-1'>
        {BLOCK_AVATAR_NAMES.slice(0, 5).map(name => (
          <BlockAvatar key={name} name={name} className='size-7' />
        ))}
      </span>
      <span className='shrink-0 text-text-muted'>Seats: unlimited</span>
    </>
  ),
  'No paying twice.': (
    <Example icon={Contact} name='CRM' fact='Already built' />
  ),
  'No lock-in.': (
    <Example icon={Terminal} name='Export' fact='Everything, any time' />
  ),
}

/**
 * The strip across the top of an ownership card: one concrete thing the
 * client ends up holding and the fact that proves it.
 * Decoration for the words under it, so hidden from screen readers. Nothing
 * for a title it doesn't know.
 */
export function OwnershipArtifact({ title }: { title: string }) {
  const artifact = ARTIFACTS[title]
  if (!artifact) return null
  return (
    <div
      aria-hidden
      className='flex h-grid-2 items-center justify-between gap-grid-half overflow-hidden border-b border-border bg-bg-elevated px-grid-1 font-mono text-xs sm:text-sm md:h-grid-3 xl:px-card'
    >
      {artifact}
    </div>
  )
}
