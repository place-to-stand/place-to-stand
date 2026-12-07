/**
 * Tells IndexNow (Bing, Yandex, Seznam, Naver) that the site changed, after a
 * production build on Vercel. Bing's index feeds ChatGPT search and Copilot, so
 * new pages and edits reach AI answers sooner than waiting for a crawl.
 *
 * The key file lives at public/<key>.txt; IndexNow fetches it to prove we own
 * the host. The key is public by design.
 *
 * The URL list comes from the sitemap this build just rendered. Where Next
 * writes it differs between a local build and Vercel's (Vercel's build left no
 * .next/server/app/sitemap.xml.body, so every ping was skipped), so this looks
 * in each known place, then searches the build output, and only then falls
 * back to the live sitemap (the previous deploy: every page but brand-new
 * ones). The log says which source it used.
 *
 * Runs as `postbuild`. Skips everything except Vercel production builds, and
 * never fails the build: a missed ping only means Bing crawls on its own time.
 */
import { existsSync, readdirSync, readFileSync, statSync } from 'node:fs'
import { join } from 'node:path'

const HOST = 'placetostandagency.com'

/** Places a static sitemap.xml has been written to by Next builds. */
const KNOWN = [
  '.next/server/app/sitemap.xml.body',
  '.next/server/app/sitemap.xml',
  '.vercel/output/static/sitemap.xml',
  '.next/standalone/.next/server/app/sitemap.xml.body',
]

/** Build-output folders to search when no known path has it. */
const ROOTS = ['.next', '.vercel/output']

const urlsIn = xml =>
  [...xml.matchAll(/<loc>([^<]+)<\/loc>/g)].map(m => m[1].trim())

/** First file under `dir` named sitemap.xml(.body) that holds a urlset. */
function search(dir, depth = 0) {
  if (depth > 8 || !existsSync(dir)) return null
  for (const name of readdirSync(dir)) {
    if (name === 'node_modules' || name === 'cache') continue
    const path = join(dir, name)
    const stat = statSync(path)
    if (stat.isDirectory()) {
      const found = search(path, depth + 1)
      if (found) return found
    } else if (/^sitemap\.xml(\.body)?$/.test(name)) {
      const xml = readFileSync(path, 'utf8')
      if (xml.includes('<urlset')) return { path, xml }
    }
  }
  return null
}

async function sitemapUrls() {
  for (const path of KNOWN) {
    if (existsSync(path)) {
      const urls = urlsIn(readFileSync(path, 'utf8'))
      if (urls.length) return { source: path, urls }
    }
  }
  for (const root of ROOTS) {
    const found = search(root)
    if (found) {
      const urls = urlsIn(found.xml)
      if (urls.length) return { source: found.path, urls }
    }
  }
  const res = await fetch(`https://${HOST}/sitemap.xml`, {
    signal: AbortSignal.timeout(10_000),
  })
  if (!res.ok) throw new Error(`live sitemap returned ${res.status}`)
  return { source: 'live sitemap', urls: urlsIn(await res.text()) }
}

if (process.env.VERCEL_ENV !== 'production') {
  process.exit(0)
}

try {
  const keyFile = readdirSync('public').find(f => /^[0-9a-f]{32}\.txt$/.test(f))
  if (!keyFile) throw new Error('no IndexNow key file in public/')
  const key = readFileSync(join('public', keyFile), 'utf8').trim()

  const { source, urls: urlList } = await sitemapUrls()
  if (urlList.length === 0) throw new Error(`no URLs in ${source}`)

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
  console.log(
    `IndexNow: ${res.status} for ${urlList.length} URLs (from ${source})`
  )
} catch (error) {
  console.warn(
    'IndexNow ping skipped:',
    error instanceof Error ? error.message : error
  )
}
