import * as React from 'react'

/**
 * Blueprint corner marks: corner brackets around the home hero's headline,
 * and nowhere else (Dec 20), so they stay a signature. The 2px emphasis stroke, solid, in
 * accent-line (lime on dark bands, ink on light ones),
 * hanging 1px outside the box.
 */
export function BlueprintCorners({
  size = 12,
  all = false,
}: {
  size?: number
  all?: boolean
}) {
  const style = { width: size, height: size }
  return (
    <>
      <span
        className={`pointer-events-none absolute -top-px -left-px z-(--z-raised) border-t-(length:--stroke-emphasis) border-l-(length:--stroke-emphasis) border-accent-line`}
        style={style}
        aria-hidden
      />
      <span
        className={`pointer-events-none absolute -right-px -bottom-px z-(--z-raised) border-r-(length:--stroke-emphasis) border-b-(length:--stroke-emphasis) border-accent-line`}
        style={style}
        aria-hidden
      />
      {all && (
        <>
          <span
            className={`pointer-events-none absolute -top-px -right-px z-(--z-raised) border-t-(length:--stroke-emphasis) border-r-(length:--stroke-emphasis) border-accent-line`}
            style={style}
            aria-hidden
          />
          <span
            className={`pointer-events-none absolute -bottom-px -left-px z-(--z-raised) border-b-(length:--stroke-emphasis) border-l-(length:--stroke-emphasis) border-accent-line`}
            style={style}
            aria-hidden
          />
        </>
      )}
    </>
  )
}
