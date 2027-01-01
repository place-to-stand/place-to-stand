/**
 * Design checks (docs/design-system.md > Site principles): every page at 390,
 * 834, 1024 and 1440 on a production build, in the Chrome already on the
 * machine, with reduced motion on so every reveal sits at its end state. Each
 * check is one small file in this folder; a failure prints the check, page,
 * element, a one-line reason and the widths.
 *
 *   npm run build && npm start
 *   npm run test:layout
 *   npm run test:layout -- /about            # just some pages
 *   npm run test:layout -- --only=hit-areas  # just one check
 */
import { install } from './helpers.mjs'
import { overPages } from './open.mjs'
import { PAGES } from './pages.mjs'
import * as darkRuns from './dark-runs.mjs'
import * as deadSpace from './dead-space.mjs'
import * as hitAreas from './hit-areas.mjs'
import * as lime from './lime.mjs'
import * as overflow from './overflow.mjs'
import * as repeats from './repeats.mjs'
import * as shift from './shift.mjs'
import * as wordWalls from './word-walls.mjs'

const CHECKS = [
  overflow,
  darkRuns,
  deadSpace,
  repeats,
  wordWalls,
  lime,
  hitAreas,
  shift,
]
// `WIDTHS=320,360,1920 npm run test:layout` checks other screens.
const WIDTHS = process.env.WIDTHS?.split(',').map(Number) ?? [
  390, 834, 1024, 1440,
]

const args = process.argv.slice(2)
const paths = args.filter(a => a.startsWith('/'))
const only = args.find(a => a.startsWith('--only='))?.slice(7)
const checks = CHECKS.filter(c => !only || c.name === only)
if (!checks.length) {
  console.log(
    `No check "${only}". Checks: ${CHECKS.map(c => c.name).join(', ')}`
  )
  process.exit(1)
}

const jobs = (paths.length ? paths : PAGES).flatMap(path =>
  WIDTHS.map(width => ({ path, width }))
)
const failures = []
await overPages(jobs, async (page, { path, width }) => {
  await install(page)
  for (const check of checks)
    for (const f of await check.run(page, { path, width }))
      failures.push({ check: check.name, path, width, ...f })
})

if (failures.length) {
  // The same problem at several widths is one line.
  const lines = new Map()
  for (const f of failures) {
    const key = `${f.check}  ${f.path}  "${f.el}"  ${f.why}`
    lines.set(key, [...(lines.get(key) ?? []), f.width])
  }
  for (const [line, widths] of lines)
    console.log(
      `FAIL ${line}  @${[...new Set(widths)].sort((a, b) => a - b).join(',')}`
    )
  console.log(`\n${lines.size} problem(s).`)
  process.exit(1)
}
console.log(
  `Design: ${jobs.length} page views, ${checks.map(c => c.name).join(', ')} all pass.`
)
