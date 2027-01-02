/**
 * Walls of text: a paragraph outside an article stays short enough to scan.
 * Intros (type-intro) 60 words, text in a card or list item 50, anything
 * else 60.
 *
 * The goal is 45 and 25; these sit higher because approved copy (Nov 13 to
 * Dec 20) runs to 57 and 48 words and rewrites need Jason's OK. Lower them as
 * the long ones are cut, never raise them.
 */
export const name = 'word-walls'
/** Paragraphs over the limit for now, each with its reason. */
const ALLOW = [
  // Process, "Humans decide. Agents build. We check.": 67 approved words that
  // say nothing twice. Shorten it when Jason approves a cut.
  'We plan each change in our own portal',
]
const LIMITS = { intro: 60, card: 50, other: 60 }

export async function run(page, { path, width }) {
  if (width !== 1440 || /^\/(blog\/|privacy|terms)/.test(path)) return []
  const found = await page.evaluate(limits => {
    const { shows } = window.__design
    return [...document.querySelectorAll('main p, main dd')]
      .filter(shows)
      .flatMap(p => {
        const kind = p.closest('.type-intro')
          ? 'intro'
          : p.closest('li')
            ? 'card'
            : 'other'
        const words = p.innerText.trim().split(/\s+/).length
        return words > limits[kind]
          ? [
              {
                el: p.innerText.trim().slice(0, 50),
                why: `${words} words (${kind}: ${limits[kind]} at most)`,
              },
            ]
          : []
      })
  }, LIMITS)
  return found.filter(f => !ALLOW.some(start => f.el.startsWith(start)))
}
