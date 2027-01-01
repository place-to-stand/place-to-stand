import { cn } from '@/src/lib/utils'
import Image from 'next/image'
import {
  MediaFrame,
  type MediaShape,
} from '@/src/components/patterns/media-frame'

/**
 * A documentary photo in the site's one photo treatment: black and white,
 * a touch more contrast, square corners, cropped to a MediaFrame shape. Lime stays the only color on the page.
 */
export function StockPhoto({
  src,
  alt,
  sizes,
  shape = 'work',
  priority,
}: {
  src: string
  alt: string
  sizes: string
  shape?: MediaShape
  priority?: boolean
}) {
  return (
    <MediaFrame shape={shape}>
      <Image
        src={src}
        alt={alt}
        fill
        sizes={sizes}
        priority={priority}
        className='object-cover contrast-110 grayscale'
      />
    </MediaFrame>
  )
}

/**
 * A dark band with a photo behind it, under one flat ink tint so text on it
 * always reads (no gradient). Same spacing as Band.
 */
export function PhotoBand({
  src,
  tall = false,
  children,
}: {
  src: string
  /** A set piece: a full section gap above and below, not half. */
  tall?: boolean
  children: React.ReactNode
}) {
  return (
    <div
      className={cn(
        'relative isolate flex flex-col gap-section overflow-hidden',
        tall ? 'py-section' : 'py-band-pad'
      )}
    >
      <Image
        src={src}
        alt=''
        fill
        // The band is short and wide, so on phones the picture is drawn far
        // wider than the screen to cover it.
        sizes='(max-width: 48rem) 300vw, 100vw'
        className='-z-20 object-cover contrast-110 grayscale'
      />
      <div aria-hidden className='absolute inset-0 -z-10 bg-bg/75' />
      {children}
    </div>
  )
}
