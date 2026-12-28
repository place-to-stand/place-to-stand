/**
 * Tells IndexNow (Bing, Yandex, Seznam, Naver) that the site changed, after a
 * production build on Vercel. Bing's index feeds ChatGPT search and Copilot, so
 * new pages and edits reach AI answers sooner than waiting for a crawl.
 *
 * The key file lives at public/<key>.txt; IndexNow fetches it to prove we own
 * the host. The key is public by design.
 *
 * Runs as `postbuild`. Skips everything except Vercel production builds, and
 * never fails the build: a missed ping only means Bing crawls on its own time.
 * A missed ping is reported to PostHog Error Tracking, so it can't fail
 * silently again (it did from Next.js 16 on, when Vercel's build adapter moved
 * the prerendered sitemap out of .next/server/app).
 */
import { existsSync, readdirSync, readFileSync, statSync } from 'node:fs'
import { join } from 'node:path'

const HOST = 'placetostandagency.com'
const LIVE_SITEMAP = `https://${HOST}/sitemap.xml`

/** Places a prerendered sitemap can land, newest build layouts first. */
const SEARCH_ROOTS = ['.next', '.vercel/output', '../output']

if (process.env.VERCEL_ENV !== 'production') {
  process.exit(0)
}

try {
  const keyFile = readdirSync('public').find(f => /^[0-9a-f]{32}\.txt$/.test(f))
  if (!keyFile) throw new Error('no IndexNow key file in public/')
  const key = readFileSync(join('public', keyFile), 'utf8').trim()

  const { urlList, source } = await readSitemapUrls()

  const res = await fetch('https://api.indexnow.org/indexnow', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json; charset=utf-8' },
    body: JSON.stringify({
      host: HOST,
      key,
      keyLocation: `https://${HOST}/${keyFile}`,
      urlList,
    }),
    signal: AbortSignal.timeout(10_000),
  })
  // 200 and 202 both mean accepted; anything else is a rejection.
  if (res.status !== 200 && res.status !== 202) {
    const body = (await res.text()).slice(0, 300)
    throw new Error(`IndexNow answered ${res.status}: ${body}`)
  }
  console.log(
    `IndexNow: ${res.status} for ${urlList.length} URLs (sitemap from ${source})`
  )
} catch (error) {
  console.error(
    'IndexNow ping failed:',
    error instanceof Error ? error.message : error
  )
  await reportToPostHog(error)
}

/**
 * Reads the URLs from the sitemap this build produced. Falls back to the live
 * sitemap (the previous deploy's) so a layout change still pings every page
 * that already exists; that fallback is reported, since new pages would wait
 * for the next deploy.
 */
async function readSitemapUrls() {
  const file = findSitemapFile()
  if (file) {
    const urlList = extractLocs(readFileSync(file, 'utf8'))
    if (urlList.length > 0) return { urlList, source: file }
  }

  const res = await fetch(LIVE_SITEMAP, { signal: AbortSignal.timeout(10_000) })
  if (!res.ok) {
    throw new Error(
      `no sitemap in the build output, and ${LIVE_SITEMAP} answered ${res.status}`
    )
  }
  const urlList = extractLocs(await res.text())
  if (urlList.length === 0) throw new Error('sitemap has no URLs')
  await reportToPostHog(
    new Error(
      'IndexNow used the live sitemap: none found in the build output, so new pages wait for the next deploy'
    )
  )
  return { urlList, source: LIVE_SITEMAP }
}

/** Finds the prerendered sitemap.xml (or its .body) under the build output. */
function findSitemapFile() {
  for (const root of SEARCH_ROOTS) {
    if (!existsSync(root)) continue
    const found = walk(root, 6)
    if (found) return found
  }
  return null
}

function walk(dir, depth) {
  if (depth < 0) return null
  let entries
  try {
    entries = readdirSync(dir)
  } catch {
    return null
  }
  for (const name of entries) {
    if (name === 'node_modules' || name === 'cache') continue
    const path = join(dir, name)
    let stat
    try {
      stat = statSync(path)
    } catch {
      continue
    }
    if (stat.isFile() && /^sitemap\.xml(\.body)?$/.test(name)) {
      if (readFileSync(path, 'utf8').includes('<urlset')) return path
    } else if (stat.isDirectory()) {
      const found = walk(path, depth - 1)
      if (found) return found
    }
  }
  return null
}

function extractLocs(xml) {
  return [...xml.matchAll(/<loc>([^<]+)<\/loc>/g)].map(m => m[1].trim())
}

/** Sends the failure to PostHog Error Tracking. Never throws. */
async function reportToPostHog(error) {
  const apiKey = process.env.NEXT_PUBLIC_POSTHOG_KEY
  if (!apiKey) {
    console.error('IndexNow: NEXT_PUBLIC_POSTHOG_KEY is unset; not reported')
    return
  }
  try {
    const { PostHog } = await import('posthog-node')
    const client = new PostHog(apiKey, {
      // Same first-party proxy the site uses (instrumentation.ts).
      host:
        process.env.NEXT_PUBLIC_POSTHOG_HOST ||
        'https://t.placetostandagency.com',
      flushAt: 1,
      flushInterval: 0,
    })
    client.captureException(
      error instanceof Error ? error : new Error(String(error)),
      {
        distinctId: 'indexnow-build',
        properties: {
          source: 'indexnow',
          deploymentUrl: process.env.VERCEL_URL,
          commit: process.env.VERCEL_GIT_COMMIT_SHA,
        },
        options: { process_person_profile: false },
      }
    )
    await client.shutdown()
  } catch (reportingError) {
    console.error('IndexNow: PostHog report failed', reportingError)
  }
}
