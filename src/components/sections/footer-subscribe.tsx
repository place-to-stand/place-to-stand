'use client'

import Link from 'next/link'
import { useSubscribe } from '@/src/lib/forms/use-subscribe'
import { FieldError } from '@/src/components/primitives/field-error'
import { Button } from '@/src/components/primitives/button'
import { Input } from '@/src/components/primitives/input'

/** The mailing-list signup in the footer, on every page: one field with a
 *  quiet button joined to it. Never lime: the page's closing band, right
 *  above, holds the main action. */
export function FooterSubscribe() {
  const { state, onSubmit, isPending } = useSubscribe('footer')

  return (
    <div className='flex w-full flex-col gap-grid-1'>
      <span className='type-fine'>Newsletter</span>
      {state.status === 'success' ? (
        <p className='text-base text-text' role='status'>
          You’re subscribed. Thanks for reading.
        </p>
      ) : (
        <form onSubmit={onSubmit} className='flex flex-col gap-grid-half'>
          <label htmlFor='footer-subscribe-email' className='sr-only'>
            Email address
          </label>
          <div className='flex'>
            <Input
              id='footer-subscribe-email'
              name='email'
              type='email'
              required
              autoComplete='email'
              placeholder='you@company.com'
              aria-invalid={state.status === 'error'}
              aria-describedby='footer-subscribe-consent'
              className='min-w-0 border-r-0 bg-bg'
            />
            <Button
              type='submit'
              variant='secondary'
              loading={isPending}
              loadingLabel='Subscribing…'
              // oxlint-disable-next-line design/no-raw-border -- one control with the input, so it takes the input's edge
              className='h-12 shrink-0 border-control px-grid-1 tracking-normal normal-case'
            >
              Subscribe
            </Button>
          </div>
          {state.status === 'error' && <FieldError>{state.message}</FieldError>}
          <p
            id='footer-subscribe-consent'
            className='text-sm text-balance text-text-muted'
          >
            New posts and occasional marketing email. Unsubscribe any time.{' '}
            <Link href='/privacy' className='link-inline'>
              Privacy
            </Link>
          </p>
        </form>
      )}
    </div>
  )
}
