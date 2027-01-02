/**
 * Every move between pages cross-fades (PageTransition in app/template.tsx).
 * Walks the site by clicking real links, so each move is a client-side
 * navigation, and fails on any move that starts no view transition. Covers
 * every page in pages.mjs, with moves inside a folder (Services to Portal,
 * Blog to a post) and moves between folders.
 *
 *   node scripts/design/transitions.mjs
 */
import { launch } from 'chrome-launcher'
import puppeteer from 'puppeteer-core'
import { BASE } from './open.mjs'
import { PAGES } from './pages.mjs'

/** The walk. Each page links to the next (the footer is on every page). */
const WALK = [
  '/',
  '/services',
  '/services/portal',
  '/services/managed-services',
  '/services',
  '/process',
  '/clients',
  '/clients/heatonist',
  '/about',
  '/blog',
  '/blog/to-build-or-not-to-build',
  '/blog',
  '/contact',
  '/referral',
  '/audit',
  '/privacy',
  '/terms',
  '/',
]

export async function checkTransitions() {
  const failures = []
  const unvisited = PAGES.filter(
    path => !WALK.includes(path) && !path.startsWith('/nope')
  )
  for (const path of unvisited)
    failures.push(`${path} is not in the walk: add it to WALK`)

  const chrome = await launch({ chromeFlags: ['--headless=new'] })
  const browser = await puppeteer.connect({
    browserURL: `http://127.0.0.1:${chrome.port}`,
    defaultViewport: { width: 1440, height: 900 },
  })
  try {
    const page = await browser.newPage()
    // The fade is off under reduced motion, so ask for motion.
    await page.emulateMediaFeatures([
      { name: 'prefers-reduced-motion', value: 'no-preference' },
    ])
    await page.evaluateOnNewDocument(() => {
      window.__fades = 0
      const start = document.startViewTransition
      document.startViewTransition = function (...args) {
        window.__fades++
        return start.apply(this, args)
      }
    })
    await page.goto(BASE + WALK[0], { waitUntil: 'networkidle2' })
    for (let i = 1; i < WALK.length; i++) {
      const from = WALK[i - 1]
      const to = WALK[i]
      const before = await page.evaluate(() => window.__fades)
      const clicked = await page.evaluate(href => {
        const link = document.querySelector(`a[href="${href}"]`)
        link?.click()
        return Boolean(link)
      }, to)
      if (!clicked) {
        failures.push(`no link from ${from} to ${to}: change the walk`)
        await page.goto(BASE + to, { waitUntil: 'networkidle2' })
        continue
      }
      await page.waitForFunction(
        path => location.pathname === path,
        { timeout: 15000 },
        to
      )
      await new Promise(r => setTimeout(r, 700))
      const after = await page.evaluate(() => window.__fades)
      // Undefined means the page loaded whole: not a client-side move.
      if (after === before || after === undefined)
        failures.push(`no page transition: ${from} → ${to}`)
    }
  } finally {
    await browser.close()
    chrome.kill()
  }
  return { moves: WALK.length - 1, failures }
}

if (import.meta.url === `file://${process.argv[1]}`) {
  const { moves, failures } = await checkTransitions()
  for (const failure of failures) console.log(`FAIL ${failure}`)
  if (failures.length) process.exit(1)
  console.log(`Transitions: ${moves} moves between pages, all cross-fade.`)
}
