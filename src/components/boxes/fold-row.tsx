'use client'

import { useId, useState, type ReactNode } from 'react'
import { cn } from '@/src/lib/utils'

/** The opening part of a FoldRow. The body stays in the page (search can
 *  read it) and its height eases open and shut: a grid row going from 0fr to
 *  1fr, which every browser animates. Closed, it is inert, so nothing inside
 *  takes focus. */
export function Fold({
  title,
  children,
}: {
  title: ReactNode
  children: ReactNode
}) {
  const [open, setOpen] = useState(false)
  const id = useId()
  return (
    <>
      <h3>
        <button
          type='button'
          aria-expanded={open}
          aria-controls={id}
          onClick={() => setOpen(o => !o)}
          className='group flex w-full cursor-pointer items-center justify-between gap-grid-1 py-grid-1 text-left type-card-title transition-colors duration-200'
        >
          <span>{title}</span>
          <span
            aria-hidden
            className='relative size-4 shrink-0 text-text-muted transition-colors duration-200 group-hover:text-text'
          >
            <span className='absolute top-1/2 left-0 h-px w-full bg-current' />
            <span
              className={cn(
                'absolute top-0 left-1/2 h-full w-px bg-current transition-transform duration-300 ease-out',
                open && 'scale-y-0'
              )}
            />
          </span>
        </button>
      </h3>
      <div
        id={id}
        inert={!open}
        className={cn(
          'grid transition-[grid-template-rows,opacity] duration-300 ease-out motion-reduce:transition-none',
          open ? 'grid-rows-[1fr] opacity-100' : 'grid-rows-[0fr] opacity-0'
        )}
      >
        <div className='overflow-hidden'>
          <div className='max-w-2xl pb-grid-1 text-base text-pretty text-text'>
            {children}
          </div>
        </div>
      </div>
    </>
  )
}
