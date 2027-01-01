import type { ReactNode } from 'react'
import { Reveal } from '@/src/components/primitives/animated-section'
import { Section } from '@/src/components/patterns/section'
import { RuledList, RuledRow } from '@/src/components/boxes'
import { BulletRows, ItemGrid } from '@/src/components/patterns/item-grid'
import { PortalManagedWorkShot } from '@/src/components/patterns/pieces/portal-shots'
import { cn } from '@/src/lib/utils'
import {
  MANAGED_COVERS,
  MANAGED_FIT,
  MANAGED_GET,
  MANAGED_KNOW,
  MANAGED_PLANS,
  MANAGED_PLANS_NOTE,
  MANAGED_START,
} from '@/src/lib/managed-services'

/**
 * The sections of /services/managed-services, in page order. Titles stand
 * alone, with no label, as on Services and Clients: the page's label is the
 * hero's. Tone: whatever band the page puts each one in.
 */

function Title({ children }: { children: ReactNode }) {
  return <h2 className='type-section-title text-balance'>{children}</h2>
}

/** What you get: two real screens, each beside the two things it shows.
 *  Scans and reporting sit by a weekly report; triage and fixes by a finding. */
export function ManagedGetSection() {
  const [scans, triage, fixes, reporting] = MANAGED_GET.items
  const rows = [
    { shot: 'run' as const, items: [scans, reporting] },
    { shot: 'finding' as const, items: [triage, fixes] },
  ]
  return (
    <Section className='flex flex-col gap-stack'>
      <Reveal index={0}>
        <Title>{MANAGED_GET.title}</Title>
      </Reveal>
      {rows.map((row, i) => (
        <Reveal
          key={row.shot}
          index={i + 1}
          className='grid grid-cols-1 gap-grid-2 lg:grid-cols-12 lg:items-center'
        >
          <div className={cn('lg:col-span-7', i % 2 === 1 && 'lg:order-2')}>
            <PortalManagedWorkShot id={row.shot} />
          </div>
          <RuledList as='div' className='lg:col-span-5'>
            {row.items.map(item => (
              <RuledRow
                as='div'
                key={item.name}
                className='flex flex-col gap-grid-half py-grid-1'
              >
                <h3 className='type-card-title'>{item.name}</h3>
                <p className='text-base text-pretty text-text-muted'>
                  {item.body}
                </p>
              </RuledRow>
            ))}
          </RuledList>
        </Reveal>
      ))}
    </Section>
  )
}

const usd = (amount: number) => `$${amount.toLocaleString('en-US')}`

/** The two plans as a real table: a row per fact, a column per plan. */
export function ManagedPlansSection() {
  return (
    <Section id='plans' className='flex scroll-mt-24 flex-col gap-stack'>
      <Reveal index={0}>
        <Title>Plans</Title>
      </Reveal>
      <Reveal index={1} className='flex flex-col gap-grid-1'>
        <ManagedPlansTable />
        <RuledRow as='div' className='pt-grid-1'>
          <p className='max-w-3xl text-base text-text-muted'>
            {MANAGED_PLANS_NOTE}
          </p>
        </RuledRow>
      </Reveal>
    </Section>
  )
}

/** The plans table on its own, shared by this page and Home. */
export function ManagedPlansTable() {
  const rows = [
    { name: 'Scans', cell: (p: Plan) => p.scans },
    { name: 'Included hours a month', cell: (p: Plan) => p.hours },
    { name: 'Response time', cell: (p: Plan) => p.response },
    { name: 'Setup (one time)', cell: (p: Plan) => usd(p.setup) },
  ]
  return (
    <table className='w-full table-fixed border-collapse text-left text-base'>
      <caption className='sr-only'>
        What the Essentials and Standard plans include
      </caption>
      <thead>
        <tr className='align-bottom'>
          <td className='w-[38%] pb-grid-half max-[22.5rem]:w-[30%]' />
          {MANAGED_PLANS.map(plan => (
            <th
              key={plan.name}
              scope='col'
              className='pb-grid-half pl-grid-half type-card-title max-[22.5rem]:text-base md:pl-grid-1'
            >
              {plan.name}
            </th>
          ))}
        </tr>
      </thead>
      <tbody>
        <RuledRow as='tr'>
          <PlanRowName>Monthly fee</PlanRowName>
          {MANAGED_PLANS.map(plan => (
            <td
              key={plan.name}
              className='py-grid-1 pl-grid-half type-item-title md:pl-grid-1'
            >
              {usd(plan.price)}
            </td>
          ))}
        </RuledRow>
        {rows.map(row => (
          <RuledRow as='tr' key={row.name}>
            <PlanRowName>{row.name}</PlanRowName>
            {MANAGED_PLANS.map(plan => (
              <td
                key={plan.name}
                className='py-grid-half pl-grid-half align-top text-text md:pl-grid-1'
              >
                {row.cell(plan)}
              </td>
            ))}
          </RuledRow>
        ))}
      </tbody>
    </table>
  )
}
type Plan = (typeof MANAGED_PLANS)[number]

function PlanRowName({ children }: { children: ReactNode }) {
  return (
    <th scope='row' className='py-grid-half font-normal text-text-muted'>
      {children}
    </th>
  )
}

/** What the fee covers, beside what we quote first: the one comparison a
 *  buyer needs whole, so it stays open. Plain lists, no lines inside lines. */
export function ManagedCoversSection() {
  return (
    <Section className='flex flex-col gap-stack'>
      <Reveal index={0}>
        <Title>{MANAGED_COVERS.title}</Title>
      </Reveal>
      <Reveal
        index={1}
        className='grid grid-cols-1 gap-grid-2 md:grid-cols-2 md:gap-x-grid-4'
      >
        {MANAGED_COVERS.lists.map(list => (
          <RuledRow as='div' key={list.title} className='pt-grid-1'>
            <h3 className='type-card-title'>{list.title}</h3>
            <ul className='mt-grid-1 flex flex-col gap-grid-half'>
              {list.items.map(item => (
                <li
                  key={item}
                  className='flex gap-grid-half text-base text-pretty text-text-muted'
                >
                  <span
                    aria-hidden
                    className='mt-2 h-1.5 w-1.5 shrink-0 bg-text-muted'
                  />
                  {item}
                </li>
              ))}
            </ul>
          </RuledRow>
        ))}
      </Reveal>
    </Section>
  )
}

/** Good to know: four reassurances, shown, two by two. */
export function ManagedKnowSection() {
  return (
    <Section className='grid gap-stack lg:grid-cols-12 lg:gap-x-grid-2'>
      <Reveal index={0} className='lg:col-span-4'>
        <Title>{MANAGED_KNOW.title}</Title>
      </Reveal>
      <Reveal
        index={1}
        className='grid grid-cols-1 gap-x-grid-2 sm:grid-cols-2 lg:col-span-8'
      >
        {MANAGED_KNOW.items.map(item => (
          <RuledList
            as='div'
            key={item.title}
            top
            className='-mt-px flex flex-col gap-grid-half py-grid-1'
          >
            <h3 className='type-card-title'>{item.title}</h3>
            <p className='text-base text-pretty text-text-muted'>{item.body}</p>
          </RuledList>
        ))}
      </Reveal>
    </Section>
  )
}

/** How it starts: four numbered steps. */
export function ManagedStartSection() {
  return (
    <Section className='flex flex-col gap-stack'>
      <Reveal index={0}>
        <Title>{MANAGED_START.title}</Title>
      </Reveal>
      <Reveal index={1}>
        <ItemGrid items={MANAGED_START.steps} columns={4} numbered />
      </Reveal>
    </Section>
  )
}

/** Best fit: the title on the left, three lines on the right. */
export function ManagedFitSection() {
  return (
    <Section className='grid gap-stack lg:grid-cols-12 lg:gap-x-grid-2'>
      <Reveal index={0} className='lg:col-span-4'>
        <Title>{MANAGED_FIT.title}</Title>
      </Reveal>
      <Reveal index={1} className='lg:col-span-8'>
        <BulletRows items={MANAGED_FIT.items} />
      </Reveal>
    </Section>
  )
}
