/**
 * Repeats: each fact once per page. Fails on a sentence shown twice in a
 * page's content and on a claim from the list below made in two places. The
 * header, footer and closing band are the same on every page and don't count.
 */
export const name = 'repeats'

const CLAIMS = [
  ['hours never expire', /never expire/gi],
  ['hours don’t carry over', /carry over/gi],
  ['no seat fees', /\b(no|without) seat fees|per[- ]seat fees/gi],
  ['walk away any time', /walk away any ?time|leave any ?time/gi],
  ['no contract', /\bno contract/gi],
  ['up to 5x faster', /\b5x\b/gi],
  ['1,400+ changes', /1,400/g],
  ['never trains AI', /trains? AI\b/gi],
  ['no account managers', /no account managers/gi],
  ['no middlemen', /no middlemen/gi],
  ['five-hour minimum', /five-hour minimum|blocks of five/gi],
]
/** Repeats that stay, each with its reason. */
const ALLOW = [
  {
    path: '/',
    what: 'no seat fees',
    why: 'the hero promises it, "You own all of it" proves it; the hero is parked',
  },
  {
    path: '/blog/*',
    what: '*',
    why: 'a post argues in its own words',
  },
  { path: '/terms', what: '*', why: 'legal text repeats terms on purpose' },
  { path: '/privacy', what: '*', why: 'legal text repeats terms on purpose' },
]
const allowed = (path, what) =>
  ALLOW.some(
    a =>
      (a.what === '*' || a.what === what) &&
      (a.path.endsWith('*')
        ? path.startsWith(a.path.slice(0, -1))
        : a.path === path)
  )

export async function run(page, { path, width }) {
  if (width !== 1440) return [] // same words at every width
  const blocks = await page.evaluate(() => {
    const { shows } = window.__design
    const out = []
    const walk = el => {
      if (el.matches('.dots-band, [aria-hidden="true"], svg') || !shows(el))
        return
      const text = [...el.childNodes].some(
        n => n.nodeType === 3 && n.data.trim()
      )
      if (text) out.push(el.innerText.replace(/\s+/g, ' ').trim())
      else for (const c of el.children) walk(c)
    }
    walk(document.querySelector('main'))
    return out
  })
  const found = []
  const seen = new Map()
  for (const block of blocks)
    for (const raw of block.split(/(?<=[.!?])\s+(?=[\p{Lu}“])/u)) {
      const key = raw.toLowerCase().replace(/[^\p{L}\p{N} ]/gu, '')
      if (key.split(' ').length < 5) continue
      if (seen.has(key) && !allowed(path, raw))
        found.push({ el: raw.slice(0, 60), why: 'is on the page twice' })
      seen.set(key, true)
    }
  for (const [what, re] of CLAIMS) {
    const hits = blocks.filter(b => b.match(re))
    if (hits.length > 1 && !allowed(path, what))
      found.push({
        el: what,
        why: `said ${hits.length} times: ${hits.map(h => `"${h.slice(Math.max(0, h.search(re) - 25), h.search(re) + 25)}"`).join(', ')}`,
      })
  }
  return found
}
