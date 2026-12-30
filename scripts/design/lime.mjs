/**
 * Lime budget: three strong lime anchors and one lime button per section at
 * most (loosened Dec 30; it was one). Sections on a lime band are skipped.
 * Strong means type of 24px or more, or a filled shape of 40px or more both
 * ways. The small section label (bp-label) is part of every section and
 * doesn't count; neither do drawings and the lifted-out pieces of client and
 * portal screens, which keep their own colors.
 */
export const name = 'lime'

export async function run(page) {
  return page.evaluate(() => {
    const { shows, rgba, name } = window.__design
    const lime = value => {
      const [r, g, b, a = 1] = rgba(value)
      return a > 0.5 && g > 200 && r > 120 && r < 220 && b < 120
    }
    const out = []
    const roots = [...document.querySelectorAll('main section')].filter(
      s => !s.querySelector('section')
    )
    for (const section of roots) {
      const strong = []
      const buttons = []
      for (const el of section.querySelectorAll('*')) {
        if (el.closest('svg, figure, [data-drawing], .bp-label') || !shows(el))
          continue
        const s = getComputedStyle(el)
        const b = el.getBoundingClientRect()
        const text = [...el.childNodes].some(
          n => n.nodeType === 3 && n.data.trim()
        )
        if (el.closest('a, button')) {
          if (lime(s.backgroundColor) && b.height >= 40) buttons.push(el)
        } else if (
          (text && lime(s.color) && parseFloat(s.fontSize) >= 24) ||
          (lime(s.backgroundColor) && b.width >= 40 && b.height >= 40)
        )
          strong.push(el)
      }
      if (section.closest('.theme-lime')) continue
      if (strong.length > 3)
        out.push({
          el: name(section),
          why: `${strong.length} strong lime anchors (3 at most): ${strong.map(name).join(' / ')}`,
        })
      if (buttons.length > 1)
        out.push({
          el: name(section),
          why: `${buttons.length} lime buttons (1 at most)`,
        })
    }
    return out
  })
}
