/**
 * Design checks (docs/design-system.md > Site principles): every page at 390,
 * 834, 1024 and 1440 on a production build, in the Chrome already on the
 * machine, with reduced motion on so every reveal sits at its end state. Each
 * check is one small file in this folder; a failure prints the check, page,
 * width, element and a one-line reason.
 *
 *   npm run build && npm start
 *   npm run test:layout
 *   npm run test:layout -- /about            # just some pages
 *   npm run test:layout -- --only=hit-areas  # just one check
 */
import { launch } from 'chrome-launcher'
import puppeteer from 'puppeteer-core'
import { PAGES } from './pages.mjs'
import * as hitAreas from './hit-areas.mjs'

const CHECKS = [hitAreas]
const WIDTHS = [390, 834, 1024, 1440]
const BASE = process.env.DESIGN_URL ?? 'http://localhost:3000'
const TABS = 4

const args = process.argv.slice(2)
const paths = args.filter(a => a.startsWith('/'))
const only = args.find(a => a.startsWith('--only='))?.slice(7)
const checks = CHECKS.filter(c => !only || c.name === only)

const chrome = await launch({
  chromeFlags: ['--headless=new', '--hide-scrollbars'],
})
const browser = await puppeteer.connect({
  browserURL: `http://127.0.0.1:${chrome.port}`,
  defaultViewport: null,
})

const jobs = (paths.length ? paths : PAGES).flatMap(path =>
  WIDTHS.map(width => ({ path, width }))
)
const total = jobs.length
const failures = []

async function tab() {
  const page = await browser.newPage()
  await page.emulateMediaFeatures([
    { name: 'prefers-reduced-motion', value: 'reduce' },
  ])
  for (let job = jobs.shift(); job; job = jobs.shift()) {
    const { path, width } = job
    await page.setViewport({ width, height: 900 })
    await page.goto(BASE + path, { waitUntil: 'load', timeout: 60000 })
    // Pass every section once so lazy parts load, then settle at the top.
    await page.evaluate(async () => {
      for (let y = 0; y < document.body.scrollHeight; y += 600) {
        window.scrollTo(0, y)
        await new Promise(r => setTimeout(r, 30))
      }
      window.scrollTo(0, 0)
      await document.fonts.ready
    })
    for (const check of checks)
      for (const f of await check.run(page, { path, width }))
        failures.push({ check: check.name, path, width, ...f })
  }
  await page.close()
}
await Promise.all(Array.from({ length: TABS }, tab))
await browser.disconnect()
await chrome.kill()

if (failures.length) {
  // The same problem at several widths is one line.
  const lines = new Map()
  for (const f of failures) {
    const key = `${f.check}  ${f.path}  "${f.el}"  ${f.why}`
    lines.set(key, [...(lines.get(key) ?? []), f.width])
  }
  for (const [line, widths] of lines)
    console.log(`FAIL ${line}  @${[...new Set(widths)].join(',')}`)
  console.log(`\n${lines.size} problem(s).`)
  process.exit(1)
}
console.log(
  `Design: ${total} page views, ${checks.map(c => c.name).join(', ')} all pass.`
)
