import type { ReactNode } from 'react'
import { PageTransition } from '@/src/components/patterns/page-transition'

/** Every page sits in the cross-fade; see PageTransition for how it fires. */
export default function Template({ children }: { children: ReactNode }) {
  return <PageTransition>{children}</PageTransition>
}
