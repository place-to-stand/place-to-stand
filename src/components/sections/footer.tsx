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
 * Footer, on four even columns from top to bottom (Dec 20), so every edge
 * lines up:
 * - who we are, at intro size (smaller since Dec 21), with phone and
 *   address; the newsletter takes the right half;
 * - the page links, the long list split in two so none runs long;
 * - one line of fine print: copyright, legal links, profiles.
 *
 * Only the group names are in mono caps. Phones: one column, the links in
 * two.
 */
export async function Footer() {
  const year = await currentYear()
  return (
    <footer className='bg-bg-card text-text-muted'>
      <div className='mx-auto flex w-full max-w-content flex-col gap-grid-3 px-grid-1 pt-grid-3 pb-grid-2 lg:px-grid-2'>
        <div className='grid gap-x-grid-1 gap-y-grid-2 md:grid-cols-2'>
          <div className='flex flex-col gap-grid-1'>
            <LogoLockup className='w-fit' />
            <p className='max-w-md type-intro text-balance text-text'>
              A founder-led software agency in Austin and Brooklyn. Senior
              engineers who build software you own.
            </p>
            <ContactDetails stacked />
          </div>
          <FooterSubscribe />
        </div>

        <div className='grid grid-cols-2 gap-x-grid-1 gap-y-grid-2 max-[22.5rem]:gap-x-grid-half md:grid-cols-4'>
          {FOOTER_GROUPS.map(group => (
            <nav
              key={group.label}
              aria-label={group.label}
              className='flex flex-col gap-grid-1 first-of-type:row-span-2 md:first-of-type:col-span-2 md:first-of-type:row-span-1'
            >
              <span className='type-fine'>{group.label}</span>
              <ul
                className={cn(
                  'grid justify-items-start gap-x-grid-1 gap-y-grid-half',
                  group.links.length > 4 &&
                    'md:grid-flow-col md:grid-cols-2 md:grid-rows-4'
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
        </div>

        <div className='grid gap-x-grid-1 gap-y-grid-half border-t border-border pt-grid-1 text-sm md:grid-cols-[1fr_auto_1fr] md:items-center'>
          <p>
            &copy; {FOUNDING_YEAR}&ndash;{year} Place To Stand Agency LLC
          </p>
          <ul className='flex gap-grid-1 md:justify-center'>
            {LEGAL.map(link => (
              <li key={link.label}>
                <Link href={link.href} className={cn(LINK, 'text-sm')}>
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
          <ul className='flex items-center gap-grid-half max-md:order-first max-md:-ml-1 md:-mr-1 md:justify-end'>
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
        </div>
      </div>
    </footer>
  )
}
