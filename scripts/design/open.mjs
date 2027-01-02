/**
 * Chrome for the design scripts, and a page ready to look at: every section
 * revealed, every picture loaded, scrolled to the top, reduced motion on.
 */
import { launch } from 'chrome-launcher'
import puppeteer from 'puppeteer-core'

export const BASE = process.env.DESIGN_URL ?? 'http://localhost:3000'

/** Runs `work(page, job)` over the jobs in a few windows at once. */
export async function overPages(jobs, work, workers = 4) {
  // The flags, and a window of its own for each worker (a browser context),
  // keep every page at full speed: Chrome slows pages behind the front one.
  const chrome = await launch({
    chromeFlags: [
      '--headless=new',
      '--hide-scrollbars',
      '--disable-background-timer-throttling',
      '--disable-renderer-backgrounding',
      '--disable-backgrounding-occluded-windows',
    ],
  })
  const browser = await puppeteer.connect({
    browserURL: `http://127.0.0.1:${chrome.port}`,
    defaultViewport: null,
  })
  const queue = [...jobs]
  try {
    await Promise.all(
      Array.from({ length: workers }, async () => {
        const context = await browser.createBrowserContext()
        const page = await context.newPage()
        await page.emulateMediaFeatures([
          { name: 'prefers-reduced-motion', value: 'reduce' },
        ])
        for (let job = queue.shift(); job; job = queue.shift()) {
          await settle(page, job)
          await work(page, job)
        }
        await context.close()
      })
    )
  } finally {
    await browser.disconnect()
    await chrome.kill()
  }
}

async function settle(page, { path, width, height = 900 }) {
  await page.setViewport({ width, height })
  await page.goto(BASE + path, { waitUntil: 'load', timeout: 60000 })
  await page.evaluate(async () => {
    for (let y = 0; y < document.body.scrollHeight; y += 600) {
      window.scrollTo(0, y)
      await new Promise(r => setTimeout(r, 30))
    }
    window.scrollTo(0, 0)
    await Promise.all([
      document.fonts.ready,
      ...[...document.images].map(img => {
        img.loading = 'eager'
        return img.decode().catch(() => {})
      }),
    ])
  })
  // Each section reveals from the page's own script.
  await page.waitForFunction(
    () =>
      [...document.querySelectorAll('[data-animated-section]')].every(
        s => getComputedStyle(s).opacity === '1'
      ),
    { timeout: 15000 }
  )
  // Anything those reveals brought in (the logo strip's pictures, the client
  // panel's fonts) has loaded,
  // and whatever was moving has arrived.
  await page.waitForFunction(
    () =>
      document.fonts.status === 'loaded' &&
      [...document.images].every(i => i.complete || !i.checkVisibility()) &&
      document
        .getAnimations()
        .every(
          a =>
            a.playState !== 'running' ||
            a.effect?.getComputedTiming().iterations === Infinity
        ),
    { timeout: 15000 }
  )
}
