export type TeamMember = {
  name: string
  title: string
  /** Founders also show on Home, in the audit and as blog authors. */
  founder?: boolean
  /** Where they work from, e.g. 'Austin, TX'. */
  city?: { name: string; region: string }
  /** The About page bio, word for word as approved (Nov 13). */
  bio?: string
  image: string
  socials: {
    linkedin?: string
    x?: string
    github?: string
    instagram?: string
  }
}

export const team: TeamMember[] = [
  {
    name: 'Jason Desiderio',
    founder: true,
    title: 'Co-founder, engineer',
    city: { name: 'Austin', region: 'TX' },
    bio: 'Spent almost six years at Squarespace, rising from senior engineer to group engineering manager, on systems used by millions of people. Outside client work he runs The Good for Nothings Club, a creators club in Austin, and plays and records music.',
    image: '/team-jason-2026b.jpg',
    socials: {
      linkedin: 'https://www.linkedin.com/in/jmdesiderio/',
      x: 'https://x.com/JasonDesiderio',
      instagram: 'https://www.instagram.com/jmdesiderio/',
      github: 'https://github.com/jmdesiderio',
    },
  },
  {
    name: 'Kris Crawford',
    founder: true,
    title: 'Co-founder, engineer',
    city: { name: 'Brooklyn', region: 'NY' },
    bio: 'Designed physical systems meant to last decades before he turned to software. He has also run his own businesses for ten years, so he builds the way an owner thinks.',
    image: '/team-kris-2026b.jpg',
    socials: {
      linkedin: 'https://www.linkedin.com/in/kristopher-crawford-1177439a/',
      x: 'https://x.com/kris_craw',
      instagram: 'https://www.instagram.com/kristopher.____/',
      github: 'https://github.com/krismakesstuff',
    },
  },
  {
    name: 'Dave Pokk',
    title: 'Head of sales',
    city: { name: 'Austin', region: 'TX' },
    // PLACEHOLDER (Dec 30): Jason will send Dave's real bio and links.
    bio: 'Helps new clients work out what to build first and whether we are the right team for it. Full bio to come.',
    image: '/team-dave-2026b.jpg',
    socials: {},
  },
]

/** The two founders: Home, the audit, blog bylines and the company's JSON-LD. */
export const founders = team.filter(member => member.founder)
