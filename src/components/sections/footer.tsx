import Link from 'next/link'
import { cacheLife } from 'next/cache'
import { TrackedLink } from '@/src/components/primitives/tracked-link'
import {
  CLIENT_PORTAL_URL,
  FOOTER_GROUPS,
} from '@/src/components/sections/nav-links'
import { SocialIcon } from '@/src/components/primitives/social-icon'
import { ContactDetails } from '@/src/components/patterns/contact-details'
import { LogoLockup } from '@/src/components/primitives/logo-mark'
import { FooterSubscribe } from '@/src/components/sections/footer-subscribe'
import { FOUNDING_YEAR } from '@/src/lib/site'
import { cn } from '@/src/lib/utils'

// Cached rather than read per render so every page can stay static; a daily
// refresh rolls the copyright year over without needing a redeploy.
async function currentYear() {
  'use cache'
  cacheLife('days')
  return new Date().getFullYear()
}

const LINK = 'link-nav'
const FINE_LINK = 'link-nav'

const LEGAL = [
  { href: '/privacy' as const, label: 'Privacy' },
  { href: '/terms' as const, label: 'Terms' },
]
// The company's own public profiles (see SAME_AS in src/lib/site.ts).
const PROFILES = [
  {
    network: 'linkedin' as const,
    href: 'https://www.linkedin.com/company/placetostandagency/',
    name: 'LinkedIn',
  },
  {
    network: 'github' as const,
    href: 'https://github.com/place-to-stand',
    name: 'GitHub',
  },
  {
    network: 'npm' as const,
    href: 'https://www.npmjs.com/org/placetostand',
    name: 'npm',
  },
  {
    network: 'clutch' as const,
    href: 'https://clutch.co/profile/place-stand-agency',
    name: 'Clutch',
  },
]

/**
 * Footer on the 12-column grid, every column left-aligned and built the same
 * way: a lime label, then links or a short form. The phone and street address
 * sit with the brand, so the bar at the bottom holds only the copyright, the
 * legal links and the company's profiles (Dec 20).
 *
 * From 1280px: brand (3 columns), three link columns (2 each), newsletter
 * (3). Tablets and small laptops: brand beside the newsletter, then the link
 * columns in one row, Explore in two. Phones: Explore in one column, Get
 * started over Company in the other, newsletter full width.
 */
export async function Footer() {
  const year = await currentYear()
  return (
    <footer className='bg-bg-card text-text-muted'>
      <div className='mx-auto grid w-full max-w-content grid-cols-2 gap-x-grid-1 gap-y-stack px-grid-1 py-band md:grid-cols-12 lg:px-grid-2'>
        {/* Brand */}
        <div className='col-span-2 flex flex-col gap-grid-1 md:order-first md:col-span-6 md:pr-grid-1 xl:col-span-3'>
          <LogoLockup className='w-fit' />
          <p className='max-w-sm text-base text-text-muted'>
            Your engineering team, by the hour. Senior engineers who build
            software you own.
          </p>
          <p className='type-fine'>Austin, TX &middot; Brooklyn, NY</p>
          <ContactDetails stacked className='gap-grid-half pt-grid-half' />
        </div>

        {/* Link columns */}
        {FOOTER_GROUPS.map(group => (
          <nav
            key={group.label}
            aria-label={group.label}
            className='flex flex-col gap-grid-1 first-of-type:row-span-2 md:col-span-3 md:first-of-type:col-span-6 md:first-of-type:row-span-1 xl:col-span-2 xl:first-of-type:col-span-2'
          >
            <span className='bp-label font-mono'>{group.label}</span>
            <ul
              className={cn(
                'flex flex-col gap-grid-1 xl:gap-grid-half',
                // Tablets: the long list runs in two columns.
                group.links.length > 4 &&
                  'md:max-xl:grid md:max-xl:grid-flow-col md:max-xl:grid-rows-4'
              )}
            >
              {group.links.map(link => (
                <li key={link.label}>
                  <Link href={link.href} className={LINK}>
                    {link.label}
                  </Link>
                </li>
              ))}
              {group.label === 'Company' && (
                <li>
                  <TrackedLink
                    href={CLIENT_PORTAL_URL}
                    rel='nofollow'
                    location='footer-portal'
                    className={LINK}
                  >
                    Login
                  </TrackedLink>
                </li>
              )}
            </ul>
          </nav>
        ))}

        {/* Newsletter */}
        <div className='col-span-2 md:order-first md:col-span-6 xl:order-none xl:col-span-3'>
          <FooterSubscribe />
        </div>
      </div>

      {/* Fine print: copyright, legal and company profiles on one line */}
      <div className='border-t border-border'>
        <div className='mx-auto flex w-full max-w-content flex-col-reverse gap-grid-1 px-grid-1 py-grid-1 md:flex-row md:items-center md:justify-between lg:px-grid-2'>
          <p className='type-fine'>
            &copy; {FOUNDING_YEAR}&ndash;{year} Place To Stand Agency LLC
          </p>
          <ul className='flex flex-wrap items-center gap-x-grid-1 gap-y-grid-half'>
            {LEGAL.map(link => (
              <li key={link.label}>
                <Link href={link.href} className={FINE_LINK}>
                  {link.label}
                </Link>
              </li>
            ))}
            {PROFILES.map(profile => (
              <li key={profile.name} className='self-center'>
                <SocialIcon
                  network={profile.network}
                  href={profile.href}
                  label={`Place To Stand on ${profile.name}`}
                />
              </li>
            ))}
          </ul>
        </div>
      </div>
    </footer>
  )
}
