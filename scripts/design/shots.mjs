/**
 * Review shots: every page, full length, at 390, 834 and 1440, into
 * review/<date>/ with a REVIEW.md checklist of the site principles. Look at
 * every picture before a push that changes layout (AGENTS.md).
 *
 *   npm run build && npm start
 *   npm run review:shots
 *   npm run review:shots -- / /about
 */
import { mkdirSync, writeFileSync } from 'node:fs'
import { join } from 'node:path'
import { overPages } from './open.mjs'
import { PAGES } from './pages.mjs'

const WIDTHS = [390, 834, 1440]
const PRINCIPLES = [
  'Each fact appears once on the page.',
  'The section leads with the answer: the number, the name, the result.',
  'Type makes the hierarchy, not boxes.',
  'Lime is one strong anchor per screen plus the main action.',
  'No dead space, dead columns, filler labels or helper text.',
  'Nothing moves on hover, focus or reveal except the thing itself.',
  'One way per job: one label, one card, three link styles.',
  'What already works is unchanged: the marker on light, the hero, the Heatonist panel.',
  'No more than two dark sections in a row; no colored left border; on the 24px grid.',
]

const paths = process.argv.slice(2).filter(a => a.startsWith('/'))
const pages = paths.length ? paths : PAGES
const day = new Date().toLocaleDateString('en-CA')
const dir = join('review', day)
mkdirSync(dir, { recursive: true })
const file = (path, width) =>
  `${path === '/' ? 'home' : path.slice(1).replaceAll('/', '-')}-${width}.png`

await overPages(
  pages.flatMap(path => WIDTHS.map(width => ({ path, width }))),
  (page, { path, width }) =>
    page.screenshot({ path: join(dir, file(path, width)), fullPage: true }),
  3
)

writeFileSync(
  join(dir, 'REVIEW.md'),
  `# Review, ${day}

Open each picture and check it against every line. Write what you found and
fixed under the page, or "ok".

${PRINCIPLES.map((p, i) => `${i + 1}. ${p}`).join('\n')}

${pages
  .map(
    path =>
      `## ${path}\n\n${WIDTHS.map(w => `- [ ] [${w}](${file(path, w)}):`).join('\n')}\n`
  )
  .join('\n')}`
)
console.log(`${pages.length * WIDTHS.length} shots and REVIEW.md in ${dir}/`)
