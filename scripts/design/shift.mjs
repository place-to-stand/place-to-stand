/**
 * Nothing moves: hovering or focusing a link or button changes neither its
 * own layout size nor the place of anything beside it. Each distinct style of
 * control is measured once per width, on the first page that has it.
 */
export const name = 'shift'
const SEEN = new Set()

export async function run(page, { width }) {
  if (width !== 390 && width !== 1440) return []
  const controls = await page.$$('body a, body button')
  const found = []
  for (const el of controls) {
    const key = await el.evaluate(
      (n, width) =>
        window.__design.shows(n) && !n.disabled
          ? `${width} ${n.tagName} ${n.className} ${n.parentElement.className}`
          : null,
      width
    )
    if (!key || SEEN.has(key)) continue
    SEEN.add(key)
    const measure = () =>
      el.evaluate(n => {
        const spots = [n.parentElement, ...n.parentElement.children]
          .filter(s => s !== n)
          .map(s => {
            const b = s.getBoundingClientRect()
            return [b.left + scrollX, b.top + scrollY, b.width, b.height]
          })
        return [n.offsetWidth, n.offsetHeight, ...spots.flat()].map(
          v => Math.round(v * 2) / 2
        )
      })
    await el.evaluate(n =>
      n.scrollIntoView({ block: 'center', behavior: 'instant' })
    )
    const still = await measure()
    const again = await measure()
    if (String(still) !== String(again)) continue // moves by itself
    for (const [state, on, off] of [
      ['hover', () => el.hover(), () => page.mouse.move(0, 0)],
      [
        'focus',
        () =>
          el.evaluate(n =>
            n.focus({ preventScroll: true, focusVisible: true })
          ),
        () => el.evaluate(n => n.blur()),
      ],
    ]) {
      await on().catch(() => {})
      await new Promise(r => setTimeout(r, 180))
      const after = await measure()
      await off()
      if (String(after) !== String(still))
        found.push({
          el: await el.evaluate(n =>
            (
              n.textContent.trim() ||
              n.getAttribute('aria-label') ||
              n.className
            ).slice(0, 40)
          ),
          why: `${state} moves the layout (${still
            .map((v, i) => after[i] - v)
            .filter(Boolean)
            .slice(0, 3)
            .join(', ')}px)`,
        })
      await new Promise(r => setTimeout(r, 60))
    }
  }
  return found
}
