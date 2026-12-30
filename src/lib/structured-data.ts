import { services } from '@/src/lib/services'
import {
  MANAGED_HEADER,
  MANAGED_PLANS,
  MANAGED_SERVICES_PATH,
} from '@/src/lib/managed-services'
import { founders, team, type TeamMember } from '@/src/lib/team'
import {
  CONTACT_EMAIL,
  FOUNDING_YEAR,
  LEGAL_NAME,
  LOCATIONS,
  PHONE,
  STREET_ADDRESS,
  SAME_AS,
  SITE_DESCRIPTION,
  SITE_NAME,
  SITE_URL,
  absoluteUrl,
} from '@/src/lib/site'

/**
 * JSON-LD for the site. One Organization with a stable @id, referenced by the
 * WebSite, the founders and every Service, so search engines and AI assistants
 * see one company with one set of facts on every page.
 */

export const ORGANIZATION_ID = `${SITE_URL}/#organization`

function personId(member: TeamMember): string {
  return `${SITE_URL}/about#${member.name.toLowerCase().replace(/\s+/g, '-')}`
}

function personJsonLd(member: TeamMember) {
  return {
    '@type': 'Person',
    '@id': personId(member),
    name: member.name,
    jobTitle: member.title,
    ...(member.city && {
      workLocation: {
        '@type': 'Place',
        address: {
          '@type': 'PostalAddress',
          addressLocality: member.city.name,
          addressRegion: member.city.region,
          addressCountry: 'US',
        },
      },
    }),
    ...(member.bio && { description: member.bio }),
    image: absoluteUrl(member.image),
    url: absoluteUrl('/about'),
    worksFor: { '@id': ORGANIZATION_ID },
    sameAs: Object.values(member.socials).filter(Boolean),
  }
}

export const organizationJsonLd = {
  '@context': 'https://schema.org',
  '@type': 'Organization',
  '@id': ORGANIZATION_ID,
  name: SITE_NAME,
  legalName: LEGAL_NAME,
  alternateName: ['Place To Stand', 'PTS', 'placetostandagency.com'],
  url: `${SITE_URL}/`,
  logo: absoluteUrl('/icon.png'),
  image: absoluteUrl('/opengraph-image'),
  description: SITE_DESCRIPTION,
  email: CONTACT_EMAIL,
  foundingDate: String(FOUNDING_YEAR),
  knowsAbout: [
    'Custom software development',
    'Workflow automation',
    'AI agents',
    'Internal tools',
    'Customer portals',
    'Shopify development',
    'Systems integration',
  ],
  areaServed: { '@type': 'Country', name: 'United States' },
  telephone: PHONE.intl,
  // Austin is the street address on the Google Business Profile; Brooklyn
  // stays city level.
  address: LOCATIONS.map(location =>
    location.locality === STREET_ADDRESS.locality
      ? {
          '@type': 'PostalAddress',
          streetAddress: STREET_ADDRESS.street,
          addressLocality: STREET_ADDRESS.locality,
          addressRegion: STREET_ADDRESS.region,
          postalCode: STREET_ADDRESS.postalCode,
          addressCountry: STREET_ADDRESS.country,
        }
      : {
          '@type': 'PostalAddress',
          addressLocality: location.locality,
          addressRegion: location.region,
          addressCountry: location.country,
        }
  ),
  contactPoint: {
    '@type': 'ContactPoint',
    contactType: 'sales',
    email: CONTACT_EMAIL,
    telephone: PHONE.intl,
    url: absoluteUrl('/contact'),
    availableLanguage: 'English',
    areaServed: 'US',
  },
  founder: founders.map(member => ({ '@id': personId(member) })),
  sameAs: SAME_AS,
}

export const webSiteJsonLd = {
  '@context': 'https://schema.org',
  '@type': 'WebSite',
  '@id': `${SITE_URL}/#website`,
  name: SITE_NAME,
  alternateName: ['Place To Stand', 'PTS'],
  url: `${SITE_URL}/`,
  description: SITE_DESCRIPTION,
  inLanguage: 'en-US',
  publisher: { '@id': ORGANIZATION_ID },
}

/** Everyone on the About page as Person entries. */
export const teamJsonLd = {
  '@context': 'https://schema.org',
  '@graph': team.map(personJsonLd),
}

/** The services list as Service entries offered by the company. */
export const servicesJsonLd = {
  '@context': 'https://schema.org',
  '@type': 'ItemList',
  itemListElement: services.map((service, index) => ({
    '@type': 'ListItem',
    position: index + 1,
    item: {
      '@type': 'Service',
      name: service.title,
      description: service.description,
      provider: { '@id': ORGANIZATION_ID },
      areaServed: { '@type': 'Country', name: 'United States' },
    },
  })),
}

/** Managed services, with its two monthly plans as offers. */
export const managedServicesJsonLd = {
  '@context': 'https://schema.org',
  '@type': 'Service',
  '@id': `${absoluteUrl(MANAGED_SERVICES_PATH)}#service`,
  name: 'Managed services for web apps',
  serviceType: 'Web application monitoring and maintenance',
  description: MANAGED_HEADER.intro,
  url: absoluteUrl(MANAGED_SERVICES_PATH),
  provider: { '@id': ORGANIZATION_ID },
  areaServed: { '@type': 'Country', name: 'United States' },
  offers: MANAGED_PLANS.map(plan => ({
    '@type': 'Offer',
    name: plan.name,
    url: absoluteUrl(`${MANAGED_SERVICES_PATH}#plans`),
    price: plan.price,
    priceCurrency: 'USD',
    priceSpecification: {
      '@type': 'UnitPriceSpecification',
      price: plan.price,
      priceCurrency: 'USD',
      unitCode: 'MON',
      unitText: 'month',
    },
  })),
}

/** A case study as an Article about a client's project, published by us. */
export function caseStudyJsonLd(study: {
  path: string
  headline: string
  description: string
  company: string
}) {
  return {
    '@context': 'https://schema.org',
    '@type': 'Article',
    '@id': `${absoluteUrl(study.path)}#article`,
    headline: study.headline,
    description: study.description,
    url: absoluteUrl(study.path),
    image: absoluteUrl('/opengraph-image'),
    inLanguage: 'en-US',
    author: { '@id': ORGANIZATION_ID },
    publisher: { '@id': ORGANIZATION_ID },
    about: { '@type': 'Organization', name: study.company },
  }
}

/** Serialize for a `<script type="application/ld+json">` without letting a
 * `</script>` in content end the tag early. */
export function jsonLdString(data: unknown): string {
  return JSON.stringify(data).replace(/</g, '\\u003c')
}
