/**
 * Hit areas: the center and the four corners of every link and button in the
 * header, the footer and the closing band land on that control, at the top of
 * the page and scrolled. Catches an invisible layer lying over a control.
 */
export const name = 'hit-areas'

export async function run(page) {
  const found = []
  for (const at of ['top', 'scrolled', 'end']) {
    await page.evaluate(at => {
      const end = document.documentElement.scrollHeight
      window.scrollTo({
        top: at === 'top' ? 0 : at === 'scrolled' ? 900 : end,
        behavior: 'instant',
      })
    }, at)
    await new Promise(r => setTimeout(r, 120))
    found.push(
      ...(await page.evaluate(at => {
        const roots = 'body > header, header.fixed, body footer, .dots-band'
        const controls = new Set(
          [...document.querySelectorAll(roots)].flatMap(root => [
            ...root.querySelectorAll('a, button'),
          ])
        )
        const label = el =>
          el
            ? `<${el.tagName.toLowerCase()} class="${(el.getAttribute('class') ?? '').slice(0, 60)}">`
            : 'nothing'
        const out = []
        for (const el of controls) {
          const b = el.getBoundingClientRect()
          if (!b.width || b.top < 0 || b.bottom > innerHeight) continue
          const i = 2 // just inside the edge
          const points = {
            center: [b.left + b.width / 2, b.top + b.height / 2],
            'top left': [b.left + i, b.top + i],
            'top right': [b.right - i, b.top + i],
            'bottom left': [b.left + i, b.bottom - i],
            'bottom right': [b.right - i, b.bottom - i],
          }
          for (const [where, [x, y]] of Object.entries(points)) {
            const hit = document.elementFromPoint(x, y)
            if (hit && (hit === el || el.contains(hit))) continue
            // The fixed header covers whatever scrolls under it.
            if (hit?.closest('header.fixed') && !el.closest('header.fixed'))
              continue
            out.push({
              el: el.textContent.trim().slice(0, 40) || label(el),
              why: `${where} is covered by ${label(hit)} (${at})`,
            })
            break
          }
        }
        return out
      }, at))
    )
  }
  return found
}
