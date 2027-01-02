/* oxlint-disable design/no-raw-border -- the reaction chips are the UI being shown, as on a real message */
'use client'

import { useState } from 'react'
import { Card } from '@/src/components/boxes'
import { BlockAvatar } from '@/src/components/patterns/block-avatars'
import { cn } from '@/src/lib/utils'

export type Message = {
  name: string
  role: string
  text: string
  reactions?: readonly (readonly [emoji: string, count: number])[]
}

/**
 * One message, on its own: a block portrait, who said it, and what they said,
 * in our own plain message style (not any real product's). Its reactions sit
 * on the card's bottom edge. It belongs to no conversation: no window, no
 * times, no order, so give each card its own person and leave at least
 * grid-1 between cards.
 *
 * Set cards side by side, never in a stack: a column of them reads as a thread.
 */
export function MessageCard({
  message: { name, role, text, reactions },
  className,
}: {
  message: Message
  className?: string
}) {
  return (
    <Card
      as='li'
      className={cn(
        'relative grid grid-cols-[auto_minmax(0,1fr)] content-start items-center gap-x-grid-half gap-y-grid-1 p-grid-1',
        className
      )}
    >
      <BlockAvatar name={name} className='size-9' />
      <div className='flex flex-col gap-2'>
        <span className='text-base leading-none font-semibold text-text'>
          {name}
        </span>
        <span className='text-sm leading-none text-text-muted'>{role}</span>
      </div>
      <p
        className={cn(
          'col-span-2 text-base text-pretty text-text',
          reactions && 'pb-grid-half'
        )}
      >
        {text}
      </p>
      {reactions && (
        <div className='absolute -bottom-grid-half left-grid-1 flex gap-2'>
          {reactions.map(([emoji, n]) => (
            <Reaction key={emoji} emoji={emoji} count={n} />
          ))}
        </div>
      )}
    </Card>
  )
}

/** A reaction chip you can add to, as on a real message: a click adds yours
 *  (+1, lime edge and tint), a second click takes it back. Local state
 *  only; nothing is stored. */
function Reaction({ emoji, count }: { emoji: string; count: number }) {
  const [mine, setMine] = useState(false)
  const [bumps, setBumps] = useState(0)
  const total = count + (mine ? 1 : 0)
  return (
    <button
      type='button'
      aria-pressed={mine}
      aria-label={`React with ${emoji}, ${total} ${total === 1 ? 'reaction' : 'reactions'}`}
      onClick={() => {
        setMine(v => !v)
        setBumps(b => b + 1)
      }}
      className={cn(
        'inline-flex h-grid-1 cursor-pointer touch-manipulation items-center gap-1.5 border bg-bg-elevated px-2 text-sm leading-none text-text transition-colors duration-(--motion-fast) ease-(--ease-standard)',
        mine ? 'border-accent' : 'border-border-light hover:border-text-muted'
      )}
    >
      <span aria-hidden>{emoji}</span>
      {/* 12px mono figures (the smallest size the type rules allow). Remounts
          on each click so the count bumps; not on first view. */}
      <span
        key={bumps}
        aria-hidden
        className={cn(
          'inline-block min-w-[1ch] font-mono text-xs leading-none tabular-nums',
          bumps > 0 && 'chip-bump'
        )}
      >
        {total}
      </span>
    </button>
  )
}
