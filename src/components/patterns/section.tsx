import type { ComponentProps, ReactNode } from 'react'
import { cn } from '@/src/lib/utils'
import { AnimatedSection } from '@/src/components/primitives/animated-section'

/**
 * A page section with no outer padding. The page decides the space between
 * sections (gap-section, py-edge, …), so two sections never stack their own
 * padding and every gap comes from one spacing role.
 */
export function Section({
  className,
  ...props
}: ComponentProps<typeof AnimatedSection>) {
  return <AnimatedSection className={cn('py-0', className)} {...props} />
}

/**
 * The label + title + intro block at the top of an inner page, with the
 * blueprint dots behind it. Spacing: label to title is the eyebrow role, title to intro
 * is the intro role; the space below it is the page's job (gap-header).
 */
export function PageHeader({
  label,
  title,
  intro,
  meta,
  action,
  media,
  align = 'left',
  dots = true,
  className,
  titleClassName,
}: {
  label: ReactNode
  title: ReactNode
  intro?: ReactNode
  /** A small line under the intro, e.g. "Last updated: …". */
  meta?: ReactNode
  /** The header's button or links, under the intro. */
  action?: ReactNode
  /** A picture beside the block from wide screens, under it below: the
   *  page's product screen, so an inner page does not open on type alone. */
  media?: ReactNode
  align?: 'left' | 'center'
  /** The blueprint dots behind the block. Off when the hero around it draws
   *  them. */
  dots?: boolean
  className?: string
  titleClassName?: string
}) {
  const centered = align === 'center'
  const side = Boolean(intro || meta || action)
  if (media && !centered)
    return (
      <div
        className={cn(
          'flex flex-col gap-grid-2 xl:grid xl:grid-cols-12 xl:items-center xl:gap-x-grid-2',
          dots && 'dots-hero',
          className
        )}
      >
        <div className='flex flex-col gap-eyebrow xl:col-span-6'>
          <span className='bp-label font-mono'>{label}</span>
          <div className='flex flex-col gap-intro md:max-lg:gap-label'>
            <h1 className={cn('type-page-title text-balance', titleClassName)}>
              {title}
            </h1>
            {intro && (
              <p className='max-w-2xl type-intro text-pretty'>{intro}</p>
            )}
            {meta && (
              <p className='font-mono text-sm text-text-muted'>{meta}</p>
            )}
            {action && (
              <div className='flex flex-col pt-grid-half'>{action}</div>
            )}
          </div>
        </div>
        <div className='min-w-0 xl:col-span-6'>{media}</div>
      </div>
    )
  return (
    <div
      className={cn(
        'flex flex-col gap-eyebrow',
        dots && 'dots-hero',
        centered && 'items-center text-center',
        className
      )}
    >
      <span className='bp-label font-mono'>{label}</span>
      <div
        className={cn(
          // Tablets: half a cell more, clear of the big title's tails.
          'flex flex-col gap-intro md:max-lg:gap-label',
          // From wide screens a left-set header fills its width. With no
          // button: the title on the left, the intro on the right, its last
          // line level with the title's last line, so it leads into what
          // comes next (Dec 30; it hung from the top before). With a button: the title across the top, then
          // the intro and the button side by side, so neither column runs
          // on under a hole (Dec 26: both one-sided versions left one).
          !centered &&
            side &&
            'xl:grid xl:grid-cols-12 xl:gap-x-grid-2 xl:gap-y-grid-2',
          !centered &&
            side &&
            (action ? 'xl:items-start' : 'xl:items-baseline-last'),
          centered && 'items-center'
        )}
      >
        <h1
          className={cn(
            'max-w-4xl type-page-title text-balance',
            !centered && (action ? 'xl:col-span-12' : 'xl:col-span-7'),
            titleClassName
          )}
        >
          {title}
        </h1>
        {side && (
          <div
            className={cn(
              'flex flex-col gap-stack',
              centered ? 'items-center' : 'xl:contents'
            )}
          >
            {(intro || meta) && (
              <div
                className={cn(
                  'flex flex-col gap-intro',
                  !centered && (action ? 'xl:col-span-7' : 'xl:col-span-5')
                )}
              >
                {intro && (
                  <p
                    className={cn(
                      'max-w-2xl type-intro',
                      centered ? 'text-balance' : 'text-pretty'
                    )}
                  >
                    {intro}
                  </p>
                )}
                {meta && (
                  <p className='font-mono text-sm text-text-muted'>{meta}</p>
                )}
              </div>
            )}
            {action && (
              <div
                className={cn(
                  'flex flex-col',
                  centered && 'items-center',
                  !centered &&
                    'xl:col-span-5 xl:col-start-8 xl:justify-self-start'
                )}
              >
                {action}
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  )
}

/**
 * A full-width band of sections in one tone. Light bands hold the reading
 * sections; dark bands hold proof and set pieces. A band pads itself by half
 * the section role (band-pad) at top and bottom, so two bands meeting put
 * exactly one section gap between their content, the same as two sections
 * inside one band, with the tone change halfway. `size` breaks the even
 * rhythm on purpose: 'short' for a strip, 'tall' for a set piece.
 */
const BAND_SIZE = {
  short: 'py-grid-2',
  regular: 'py-band-pad',
  tall: 'py-section',
} as const
export function Band({
  tone,
  size = 'regular',
  className,
  children,
}: {
  tone: 'light' | 'dark' | 'lime'
  size?: keyof typeof BAND_SIZE
  className?: string
  children: ReactNode
}) {
  return (
    <div
      className={cn(
        'flex flex-col gap-section',
        BAND_SIZE[size],
        tone !== 'dark' && 'theme-light',
        tone === 'lime' && 'theme-lime',
        className
      )}
    >
      {children}
    </div>
  )
}

/**
 * A section's heading group: label, h2 and an optional intro, with the
 * eyebrow and intro roles between them. The space below is the section's
 * job (usually gap-stack).
 *
 * One rule decides where the intro sits, by the room the heading has, not
 * by a switch each section flips (Dec 30): in a wide slot (56rem and up,
 * which is a heading that runs the width of its section on a laptop) the
 * intro sits in the right half, its last line level with the title's, so
 * no half is left empty. In a narrower slot, such as a column beside a
 * picture, it sits under the title.
 */
export function SectionHeading({
  label,
  title,
  intro,
  className,
}: {
  /** Leave out when it would only say the title again. */
  label?: ReactNode
  title: ReactNode
  intro?: ReactNode
  className?: string
}) {
  return (
    <div className={cn('@container w-full', className)}>
      <div
        className={cn(
          'flex flex-col gap-intro',
          intro && '@4xl:grid @4xl:grid-cols-2 @4xl:items-baseline-last'
        )}
      >
        <div className='flex flex-col items-start gap-eyebrow'>
          {label && <span className='bp-label font-mono'>{label}</span>}
          <h2 className='max-w-3xl type-section-title text-balance'>{title}</h2>
        </div>
        {intro && <p className='max-w-xl type-intro text-pretty'>{intro}</p>}
      </div>
    </div>
  )
}
