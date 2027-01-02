'use client'

import { usePathname } from 'next/navigation'
import { ViewTransition, type ReactNode } from 'react'

/**
 * Cross-fades page content on every client-side navigation.
 *
 * Keyed by the full path: the root template only remounts when the first part
 * of the address changes, so without the key a move inside a folder (Services
 * to Managed services, Blog to a post) swapped with no fade. A new key
 * unmounts the old page (`exit`) and mounts the new one (`enter`) on every
 * route. Query and hash changes keep the path, so they never fade.
 *
 * `default="none"` limits this to those enter/exit events. Without it, any
 * transition inside a page (the audit wizard's steps, form submissions) would
 * cross-fade the whole page. The first load is not a transition, so it never
 * animates either, which keeps every page's headline eligible for LCP (see
 * `AnimatedSection`'s `priority`).
 *
 * The animations live in globals.css under "Page transitions".
 */
export function PageTransition({ children }: { children: ReactNode }) {
  const pathname = usePathname()
  return (
    <ViewTransition
      key={pathname}
      enter='page-enter'
      exit='page-exit'
      default='none'
    >
      {children}
    </ViewTransition>
  )
}
