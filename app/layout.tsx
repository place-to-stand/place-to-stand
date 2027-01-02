import type { Metadata, Viewport } from 'next'
import { LogoFilters } from '@/src/components/primitives/logo-filters'
import { Suspense, type ReactNode } from 'react'
import { GoogleTagManager } from '@next/third-parties/google'
import { Space_Grotesk, IBM_Plex_Sans, IBM_Plex_Mono } from 'next/font/google'
import './globals.css'
import { Analytics } from '@vercel/analytics/react'
import { SITE_DESCRIPTION, SITE_TITLE } from '@/src/lib/site'
import { cn } from '@/src/lib/utils'
import { Toaster } from '@/src/components/primitives/use-toast'
import { Header } from '@/src/components/sections/header'
import { SkipLink } from '@/src/components/primitives/skip-link'
import { Footer } from '@/src/components/sections/footer'
import { PostHogProvider } from '@/src/components/posthog-provider'
import { ScrollDepthTracker } from '@/src/components/scroll-depth-tracker'
import { AttributionCapture } from '@/src/components/attribution-capture'
import { JsonLd } from '@/src/components/seo/json-ld'
import { organizationJsonLd, webSiteJsonLd } from '@/src/lib/structured-data'

const GTM_ID = 'GTM-MS2BB27R'

const spaceGrotesk = Space_Grotesk({
  subsets: ['latin'],
  variable: '--font-space-grotesk',
})

// Body text.
const plexSans = IBM_Plex_Sans({
  subsets: ['latin'],
  variable: '--font-plex-sans',
})

// Labels, buttons and footnotes. Not a variable font, so list the weights used.
const plexMono = IBM_Plex_Mono({
  weight: ['400', '500', '600', '700'],
  subsets: ['latin'],
  variable: '--font-plex-mono',
})

export const metadata: Metadata = {
  metadataBase: new URL('https://placetostandagency.com/'),
  title: {
    default: SITE_TITLE,
    template: '%s | Place To Stand Agency',
  },
  description: SITE_DESCRIPTION,
  openGraph: {
    title: SITE_TITLE,
    description: SITE_DESCRIPTION,
    url: 'https://placetostandagency.com/',
    siteName: 'Place To Stand Agency',
    locale: 'en_US',
    type: 'website',
  },
  // iOS WebViews (e.g. the TikTok in-app browser) auto-link phone numbers,
  // dates and addresses by rewriting the DOM before React hydrates, which
  // surfaces as React error #418. Opt out so the server HTML stays untouched.
  formatDetection: {
    telephone: false,
    date: false,
    address: false,
    email: false,
  },
  twitter: {
    card: 'summary_large_image',
    title: SITE_TITLE,
    description: SITE_DESCRIPTION,
  },
}

// Every page on the site is static. Fail the build if a change would make
// any of them render per request.
export const ensureStatic = 'navigation'

// Matches --color-bg so mobile browser chrome blends into the page.
export const viewport: Viewport = {
  themeColor: '#0e0f11',
  colorScheme: 'dark',
}

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html
      lang='en'
      className='scroll-smooth'
      data-scroll-behavior='smooth'
      suppressHydrationWarning
    >
      <GoogleTagManager gtmId={GTM_ID} />
      <body
        className={cn(
          'min-h-screen overflow-x-clip bg-bg text-text',
          spaceGrotesk.variable,
          plexSans.variable,
          plexMono.variable
        )}
      >
        <SkipLink />
        <LogoFilters />
        <JsonLd data={organizationJsonLd} />
        <JsonLd data={webSiteJsonLd} />
        {/* Without JavaScript nothing reveals the sections: show them. */}
        <noscript>
          <style>
            {
              '[data-animated-section],[data-reveal]{opacity:1!important;transform:none!important}'
            }
          </style>
        </noscript>
        <noscript>
          <iframe
            src={`https://www.googletagmanager.com/ns.html?id=${GTM_ID}`}
            height='0'
            width='0'
            style={{ display: 'none', visibility: 'hidden' }}
          />
        </noscript>
        {/*
          A sibling of PostHogProvider, not a child: that provider returns its
          children untouched when NEXT_PUBLIC_POSTHOG_KEY is unset, so nesting
          this inside it would stop attribution capture running in local dev.
        */}
        <Suspense fallback={null}>
          <AttributionCapture />
        </Suspense>
        <PostHogProvider>
          <div className='relative flex min-h-screen flex-col overflow-x-clip'>
            <Header />
            {children}
            <Footer />
          </div>
          <Toaster />
          <ScrollDepthTracker />
          {/* The analytics script is served only by Vercel's hosting
              (/_vercel/insights); anywhere else it 404s in the console. */}
          {process.env.VERCEL ? <Analytics /> : null}
        </PostHogProvider>
      </body>
    </html>
  )
}
