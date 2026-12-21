/** Overflow: no page scrolls sideways, and no line of text (a long email
 *  address, say) runs out of its own box. */
export const name = 'overflow'

export async function run(page) {
  return page.evaluate(() => {
    const extra = document.documentElement.scrollWidth - innerWidth
    const out =
      extra > 0
        ? [{ el: 'page', why: `is ${extra}px wider than the window` }]
        : []
    const { shows, name } = window.__design
    for (const el of document.querySelectorAll(
      'main :is(p, h1, h2, h3, h4, dt, dd, li), footer :is(p, li, address)'
    )) {
      const spill = el.scrollWidth - el.clientWidth
      if (
        spill > 1 &&
        el.clientWidth > 0 &&
        getComputedStyle(el).overflowX === 'visible' &&
        shows(el) &&
        [...el.childNodes].some(n => n.nodeType === 3 && n.data.trim()) &&
        !el.closest('figure, [aria-hidden="true"]')
      )
        out.push({ el: name(el), why: `runs ${spill}px out of its box` })
    }
    return out
  })
}
