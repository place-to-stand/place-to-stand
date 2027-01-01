import type { Route } from 'next'
import Image from 'next/image'
import { Reveal } from '@/src/components/primitives/animated-section'
import { ArrowLink } from '@/src/components/patterns/arrow-link'
import { RuledList, RuledRow } from '@/src/components/boxes'
import { MediaFrame } from '@/src/components/patterns/media-frame'
import { LogoMark } from '@/src/components/primitives/logo-mark'
import {
  CLIENT_GROUPS,
  clients,
  getClientHostname,
  logoToneClass,
  type ClientRow,
} from '@/src/lib/clients'

/** The client rows on /clients, in three titled groups (Sell online, Run
 * your business, Websites and products). On large screens each group's
 * title sits in the left third and stays in view while its rows run down the
 * rest; below that the title sits on top. Each row is one ruled line: the name, who they
 * are, what we built, and their site, beside a picture: a photo from their
 * own site, or their logo on a dark tile when we have no photo. `limit` shows only the first groups
 * (/design). Tone: light. */
export function ClientsSection({ limit }: { limit?: number } = {}) {
  return (
    <div className='flex flex-col gap-section'>
      {CLIENT_GROUPS.slice(0, limit).map(group => (
        <section
          key={group.title}
          aria-labelledby={groupId(group.title)}
          className='grid gap-stack lg:grid-cols-12 lg:gap-x-grid-1'
        >
          <Reveal index={0} className='lg:col-span-4'>
            <h2
              id={groupId(group.title)}
              className='type-section-title text-balance lg:sticky lg:top-grid-4'
            >
              {group.title}
            </h2>
          </Reveal>
          <Reveal index={1} className='lg:col-span-8'>
            <RuledList>
              {group.rows.map(row => (
                <Row key={row.name} row={row} />
              ))}
            </RuledList>
          </Reveal>
        </section>
      ))}
    </div>
  )
}

function Row({ row }: { row: ClientRow }) {
  return (
    <RuledRow className='grid gap-grid-1 py-grid-1 md:grid-cols-8 md:gap-x-grid-1'>
      <RowPicture row={row} />
      <div className='flex flex-col gap-grid-1 md:col-span-5'>
        <div className='flex flex-col gap-grid-half'>
          <h3 className='pb-grid-half type-card-title text-balance'>
            {row.name}
          </h3>
          <p className='text-base text-text-muted'>{row.who}</p>
          <p className='text-base'>{row.built}</p>
        </div>
        <div className='flex flex-wrap gap-x-grid-1 gap-y-grid-half'>
          {row.page && (
            <ArrowLink href={row.page.href as Route}>
              {row.page.label}
            </ArrowLink>
          )}
          {row.sites?.map(href => (
            <a
              key={href}
              href={href}
              target='_blank'
              rel='noreferrer noopener'
              className='link-action'
            >
              <span className='link-label'>{getClientHostname(href)}</span>{' '}
              <span aria-hidden className='link-out'>
                ↗
              </span>
              <span className='sr-only'> (opens in a new tab)</span>
            </a>
          ))}
        </div>
      </div>
    </RuledRow>
  )
}

/** The row's picture, in the 16:10 work frame: their photo, else their
 * logos in white on the dark tile, else (our own row) our mark. */
function RowPicture({ row }: { row: ClientRow }) {
  const frame = 'md:col-span-3 md:self-start'
  if (row.photo) {
    return (
      <MediaFrame shape='work' className={frame}>
        <Image
          src={row.photo.src}
          alt={row.photo.alt}
          fill
          sizes='(min-width: 1440px) 300px, (min-width: 768px) 30vw, 100vw'
          className='object-cover'
        />
      </MediaFrame>
    )
  }
  if (row.photos) {
    return (
      <MediaFrame shape='work' className={`${frame} flex gap-px`}>
        {row.photos.map(photo => (
          <div key={photo.src} className='relative min-w-0 flex-1'>
            <Image
              src={photo.src}
              alt={photo.alt}
              fill
              sizes='(min-width: 768px) 300px, 90vw'
              className='object-cover'
            />
          </div>
        ))}
      </MediaFrame>
    )
  }
  const marks = clients.filter(c => row.logos?.includes(c.title))
  return (
    <MediaFrame
      shape='work'
      className={`${frame} flex items-center justify-center gap-grid-1 bg-ink px-grid-1`}
    >
      {marks.length === 0 ? (
        <span aria-hidden className='scale-150'>
          <LogoMark />
        </span>
      ) : (
        marks.map(client => (
          // oxlint-disable-next-line next-js/no-img-element
          <img
            key={client.title}
            src={client.logo}
            alt={`${client.title} logo`}
            loading='lazy'
            decoding='async'
            style={{ maxHeight: `${(client.logoScale ?? 1) * 40}%` }}
            className={`w-auto min-w-0 object-contain ${logoToneClass(client)}`}
          />
        ))
      )}
    </MediaFrame>
  )
}

function groupId(title: string): string {
  return `clients-${title.toLowerCase().replace(/[^a-z]+/g, '-')}`
}
