import type { Metadata } from 'next'
import Link from 'next/link'
import { pageMetadata } from '@/src/lib/page-metadata'
import { Band, Section } from '@/src/components/patterns/section'
import { CtaBand } from '@/src/components/sections/cta-band'
import { RuledList, RuledRow } from '@/src/components/boxes'
import {
  formatPostDate,
  getAllPosts,
  postSummary,
  readingMinutes,
} from '@/src/lib/blog'

export const metadata: Metadata = pageMetadata({
  title: 'Blog',
  description:
    'Notes on AI, software and how technology changes the way we work, from the Place To Stand team.',
  path: '/blog',
})

export default function BlogPage() {
  const posts = getAllPosts()

  return (
    <main id='main' className='flex-1 pt-page-start'>
      <Section priority className='pb-grid-2'>
        {/* What the blog covers on the left, why it exists on the right */}
        <div className='dots-hero grid gap-grid-1 lg:grid-cols-12 lg:gap-x-grid-1'>
          <div className='flex flex-col gap-intro lg:col-span-7'>
            <div className='flex flex-col gap-eyebrow'>
              <span className='bp-label font-mono'>Blog</span>
              <h1 className='max-w-4xl type-page-title text-balance'>
                Thinking out loud
              </h1>
            </div>
            <p className='max-w-2xl type-intro text-balance'>
              Notes on AI, software and how technology changes the way we work.
            </p>
          </div>
          <p className='type-lead text-pretty lg:col-span-4 lg:col-start-9 lg:self-end'>
            AI can produce an answer to anything now. What it can’t give you is
            a point of view. These are ours.
          </p>
        </div>
      </Section>
      <Band tone='light'>
        <Section>
          {/* One ruled row per post: title on the left, date and reading time
            on the right. The footer right below takes new-post signups */}
          <RuledList className='flex flex-col'>
            {posts.map(post => (
              <RuledRow key={post.slug}>
                <Link
                  href={`/blog/${post.slug}`}
                  className='group grid gap-grid-half py-grid-1 no-underline lg:grid-cols-12 lg:gap-x-grid-1'
                >
                  <div className='flex flex-col gap-grid-half lg:col-span-8'>
                    <h2 className='pb-grid-half type-item-title text-balance transition-colors group-hover:text-text-muted'>
                      {post.title}
                    </h2>
                    <p className='type-intro'>{postSummary(post)}</p>
                  </div>
                  <div className='flex gap-grid-half font-mono text-xs tracking-wider text-text-muted uppercase lg:col-span-3 lg:col-start-10 lg:flex-col lg:items-end lg:gap-1 lg:text-right'>
                    <time dateTime={post.date}>
                      {formatPostDate(post.date)}
                    </time>
                    <span aria-hidden className='lg:hidden'>
                      ·
                    </span>
                    <span>{readingMinutes(post)} min read</span>
                  </div>
                </Link>
              </RuledRow>
            ))}
          </RuledList>
        </Section>
      </Band>
      <CtaBand location='blog-cta-block' />
    </main>
  )
}
