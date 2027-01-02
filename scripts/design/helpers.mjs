/**
 * What the checks share inside the page, as window.__design: which elements
 * show, the tone behind one, and where a block's visible content sits.
 */
export async function install(page) {
  await page.evaluate(() => {
    // A display: contents wrapper has no box of its own (checkVisibility
    // says false), but its children still show.
    const shows = el =>
      getComputedStyle(el).display === 'contents' ||
      (el.checkVisibility({
        opacityProperty: true,
        visibilityProperty: true,
      }) &&
        // Screen-reader-only text is clipped to a pixel.
        !(el.offsetWidth <= 1 && el.offsetHeight <= 1))

    const rgba = value => (value.match(/[\d.]+/g) ?? []).map(Number)
    const isDark = ([r, g, b]) => 0.3 * r + 0.6 * g + 0.1 * b < 128

    /** 'light' or 'dark': the first solid background at or above el. */
    const tone = el => {
      for (let n = el; n; n = n.parentElement) {
        const c = rgba(getComputedStyle(n).backgroundColor)
        if (c.length === 3 || c[3] > 0.5) return isDark(c) ? 'dark' : 'light'
      }
      return 'dark'
    }

    /** Boxes of everything a visitor sees in root: lines of text, media,
     *  controls, and cards (a background or border of their own, narrower
     *  than the window). Bands and the dot pattern don't count. */
    const content = root => {
      const boxes = []
      const add = b =>
        b.width > 1 &&
        b.height > 1 &&
        boxes.push({
          left: b.left,
          right: b.right,
          top: b.top + scrollY,
          bottom: b.bottom + scrollY,
        })
      const walk = el => {
        if (!shows(el)) return
        const s = getComputedStyle(el)
        const media =
          /^(img|svg|video|canvas|input|textarea|select|button)$/i.test(
            el.tagName
          )
        const b = el.getBoundingClientRect()
        const c = rgba(s.backgroundColor)
        const filled = (c.length === 3 || c[3] > 0) && b.width < innerWidth - 1
        const ruled = ['Top', 'Bottom'].some(
          side =>
            parseFloat(s[`border${side}Width`]) > 0 && b.width < innerWidth - 1
        )
        if (media || filled) return add(b)
        if (ruled) add({ ...b.toJSON(), height: 2, bottom: b.top + 2 })
        for (const n of el.childNodes) {
          if (n.nodeType === 1) walk(n)
          else if (n.nodeType === 3 && n.data.trim()) {
            const range = document.createRange()
            range.selectNodeContents(n)
            for (const line of range.getClientRects()) add(line)
          }
        }
      }
      walk(root)
      return boxes
    }

    const name = el =>
      (
        el.querySelector?.('h1,h2,h3')?.textContent ||
        el.textContent ||
        el.tagName
      )
        .trim()
        .replace(/\s+/g, ' ')
        .slice(0, 50)

    window.__design = { shows, rgba, tone, content, name }
  })
}
