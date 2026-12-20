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
 * Footer, in two parts on the 12-column grid, all in body text with only the
 * small group names in mono caps (Dec 20):
 * - who we are and where to go: the name, what we do and the newsletter in
 *   columns 1-5, the page links in columns 7-12;
 * - the fine print under a hairline: phone and address on the left, the
 *   company's profiles, legal links and copyright on the right.
 *
 * Tablets: brand beside the newsletter, the links in one row under them.
 * Phones: one column, the links in two.
 */
export async function Footer() {
  const year = await currentYear()
  return (
    <footer className='bg-bg-card text-text-muted'>
      <div className='mx-auto grid w-full max-w-content gap-grid-3 px-grid-1 py-grid-3 lg:grid-cols-12 lg:gap-x-grid-1 lg:px-grid-2 lg:py-grid-4'>
        <div className='grid gap-grid-2 md:max-lg:grid-cols-2 md:max-lg:gap-x-grid-1 lg:col-span-5 lg:content-between'>
          <div className='flex flex-col gap-grid-1'>
            <LogoLockup className='w-fit' />
            <p className='max-w-sm type-lead text-pretty'>
              Your engineering team, by the hour. Senior engineers who build
              software you own.
            </p>
          </div>
          <FooterSubscribe />
        </div>

        <div className='grid grid-cols-2 content-start gap-x-grid-1 gap-y-grid-2 md:grid-cols-3 lg:col-span-6 lg:col-start-7'>
          {FOOTER_GROUPS.map(group => (
            <nav
              key={group.label}
              aria-label={group.label}
              className='flex flex-col gap-grid-1 first-of-type:row-span-2 md:first-of-type:row-span-1'
            >
              <span className='type-fine'>{group.label}</span>
              <ul className='flex flex-col items-start gap-grid-half'>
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
        </div>
      </div>

      <div className='border-t border-border'>
        <div className='mx-auto grid w-full max-w-content gap-grid-2 px-grid-1 py-grid-2 md:grid-cols-2 md:items-end md:gap-x-grid-1 lg:grid-cols-12 lg:px-grid-2'>
          <div className='flex flex-col gap-grid-half text-base lg:col-span-5'>
            <ContactDetails stacked />
            <span>Austin, TX &middot; Brooklyn, NY</span>
          </div>
          <div className='flex flex-col gap-grid-1 lg:col-span-6 lg:col-start-7'>
            <ul className='-ml-1 flex items-center gap-grid-half'>
              {PROFILES.map(profile => (
                <li key={profile.name}>
                  <SocialIcon
                    network={profile.network}
                    href={profile.href}
                    label={`Place To Stand on ${profile.name}`}
                  />
                </li>
              ))}
            </ul>
            <div className='flex flex-wrap items-baseline gap-x-grid-1 gap-y-grid-half text-sm'>
              <p>
                &copy; {FOUNDING_YEAR}&ndash;{year} Place To Stand Agency LLC
              </p>
              <ul className='flex gap-grid-1'>
                {LEGAL.map(link => (
                  <li key={link.label}>
                    <Link href={link.href} className={cn(LINK, 'text-sm')}>
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </div>
    </footer>
  )
}
