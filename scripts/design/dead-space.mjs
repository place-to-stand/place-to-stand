/**
 * Dead space: no stretch of a page taller than the limit with nothing in it,
 * and no column left empty beside a much taller one.
 *
 * The limit is one section gap (192 / 120 / 96px, docs/design-system.md) plus
 * the leading around it. A column counts as empty when it is wide (40% of its
 * row or more), its content fills under 40% of the row's height, and more than
 * 300px stays blank. Narrow columns pass on purpose: a heading in the left
 * third beside its list is the site's index layout, not a hole.
 */
export const name = 'dead-space'

export async function run(page, { width }) {
  const limit = width >= 1024 ? 240 : width >= 768 ? 180 : 150
  return page.evaluate(limit => {
    const { shows, content, name } = window.__design
    const out = []
    const main = document.querySelector('main')
    const footer = document.querySelector('body footer')
    const spans = [...content(main), ...(footer ? content(footer) : [])].sort(
      (a, b) => a.top - b.top
    )
    let end = main.getBoundingClientRect().top + scrollY + 72 // under the nav
    for (const s of spans) {
      if (s.top - end > limit)
        out.push({
          el: `${Math.round(end)}px down`,
          why: `${Math.round(s.top - end)}px with nothing in it (${limit}px at most)`,
        })
      end = Math.max(end, s.bottom)
    }

    for (const row of main.querySelectorAll('*')) {
      const d = getComputedStyle(row)
      if (!/grid|flex/.test(d.display) || !shows(row)) continue
      const box = row.getBoundingClientRect()
      if (box.width < innerWidth * 0.6 || box.height < 400) continue
      const kids = [...row.children].filter(shows).map(el => {
        const b = el.getBoundingClientRect()
        const c = content(el)
        return {
          el,
          b,
          used: c.length
            ? Math.max(...c.map(x => x.bottom)) - Math.min(...c.map(x => x.top))
            : 0,
        }
      })
      for (const k of kids) {
        const beside = kids.filter(
          o =>
            o !== k &&
            o.b.top < k.b.top + 40 &&
            o.b.bottom > k.b.top &&
            (o.b.left >= k.b.right - 1 || o.b.right <= k.b.left + 1)
        )
        // Whatever stacks under k in its own column fills it too.
        const column = kids
          .filter(o => Math.abs(o.b.left - k.b.left) < 2)
          .reduce((sum, o) => sum + o.used, 0)
        const tall = Math.max(0, ...beside.map(o => o.used))
        if (
          k.b.width >= box.width * 0.4 &&
          column < tall * 0.4 &&
          tall - column > 300
        )
          out.push({
            el: name(k.el),
            why: `column is empty for ${Math.round(tall - column)}px beside a ${Math.round(tall)}px one`,
          })
      }
    }
    return out
  }, limit)
}
