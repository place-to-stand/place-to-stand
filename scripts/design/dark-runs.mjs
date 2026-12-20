/**
 * Dark runs: at most two dark sections in a row, so a page never reads as one
 * long dark stretch, and no more than one right before the (dark) footer. A section is a block with its own heading; the footer is
 * the frame around every page and doesn't count. Headings inside one article
 * (the legal pages) are one section.
 */
export const name = 'dark-runs'
const MAX = 2

export async function run(page) {
  return page.evaluate(max => {
    const { shows, tone, name } = window.__design
    const sections = []
    for (const h of document.querySelectorAll('main h1, main h2')) {
      if (!shows(h)) continue
      const home = h.closest('article, [data-animated-section]') ?? h
      const last = sections.at(-1)
      const t = tone(h)
      const prose = home.querySelectorAll('h2').length > 4
      if (prose && last?.home === home) continue
      sections.push({ home, tone: t, name: name(h) })
    }
    const out = []
    let run = []
    for (const s of [...sections, { tone: 'end' }]) {
      if (s.tone === 'dark') run.push(s)
      else {
        if (s.tone === 'end' && run.length > 1)
          out.push({
            el: run[0].name,
            why: `runs dark into the closing section and the footer; make it light: ${run.map(r => r.name).join(' / ')}`,
          })
        else if (run.length > max)
          out.push({
            el: run[0].name,
            why: `starts ${run.length} dark sections in a row (${max} at most): ${run.map(r => r.name).join(' / ')}`,
          })
        run = []
      }
    }
    return out
  }, MAX)
}
