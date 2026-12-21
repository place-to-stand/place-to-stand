/**
 * Facts about the business that several machine-readable surfaces share:
 * JSON-LD, page metadata, and llms.txt. Edit here and they update together.
 */
export const SITE_URL = 'https://placetostandagency.com'
export const SITE_NAME = 'Place To Stand Agency'
export const LEGAL_NAME = 'Place To Stand Agency'
export const CONTACT_EMAIL = 'hello@placetostandagency.com'

// Phone and street address, written exactly as on the Google Business
// Profile so search engines see one consistent name, address and phone.
export const PHONE = {
  display: '(512) 710-9592',
  href: 'tel:+15127109592',
  /** For JSON-LD. */
  intl: '+1-512-710-9592',
}
export const STREET_ADDRESS = {
  street: '1800 W Koenig Ln',
  locality: 'Austin',
  region: 'TX',
  postalCode: '78756',
  country: 'US',
  /** One line, for the page. */
  line: '1800 W Koenig Ln, Austin, TX 78756',
}

// The year the agency started working with clients. The Texas LLC came later
// (February 2026); this is the brand's start, not the legal entity's.
export const FOUNDING_YEAR = 2023

export const SITE_TITLE =
  'Custom Software & AI Development | Place To Stand Agency'

/** Who builds it, at the end of a page's search description. */
export const BUILT_BY =
  'Built by senior engineers, including a former Squarespace group engineering manager.'

export const SITE_DESCRIPTION =
  'Custom software, automation and online stores, shaped to how your business runs. Built by the engineers you talk to, and yours to keep.'

export const LOCATIONS = [
  { locality: 'Austin', region: 'TX', country: 'US' },
  { locality: 'Brooklyn', region: 'NY', country: 'US' },
] as const

/**
 * Public profiles that belong to the company itself, not to individuals.
 * Search engines and AI assistants use these to tell this Place To Stand apart
 * from other businesses with the same name, so add the LinkedIn page, Google
 * Business Profile, Bing Places, Apple Business Connect and Clutch URLs here.
 */
export const SAME_AS: string[] = [
  'https://www.linkedin.com/company/placetostandagency/',
  'https://www.google.com/search?kgmid=/g/11zd70_knp',
  'https://github.com/place-to-stand',
  'https://www.npmjs.com/org/placetostand',
  'https://clutch.co/profile/place-stand-agency',
  'https://www.bing.com/maps?ss=id.ypid%3AYN338295112E3C2B49',
]

/** Build an absolute URL from a site path. */
export function absoluteUrl(path: string): string {
  return new URL(path, `${SITE_URL}/`).toString()
}
