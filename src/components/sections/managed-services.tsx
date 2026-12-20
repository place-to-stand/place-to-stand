import type { ReactNode } from 'react'
import { Reveal } from '@/src/components/primitives/animated-section'
import { Section } from '@/src/components/patterns/section'
import { Card, RuledList, RuledRow } from '@/src/components/boxes'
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
 * The sections of /platform/managed-services, in page order. Titles stand
 * alone, with no label, as on Platform and Clients: the page's label is the
 * hero's. Tone: whatever band the page puts each one in.
 */

function Title({ children }: { children: ReactNode }) {
  return <h2 className='type-section-title text-balance'>{children}</h2>
}

/** One ruled line per item, with the small square bullet Process uses. */
function BulletRows({ items }: { items: string[] }) {
  return (
    <RuledList>
      {items.map(item => (
        <RuledRow
          key={item}
          className='flex gap-grid-half py-grid-half text-base text-text'
        >
          <span
            aria-hidden
            className='mt-2 h-1.5 w-1.5 shrink-0 bg-accent-line'
          />
          {item}
        </RuledRow>
      ))}
    </RuledList>
  )
}

/** What you get: four ruled rows, the name beside its line from tablets up. */
export function ManagedGetSection() {
  return (
    <Section className='flex flex-col gap-stack'>
      <Reveal index={0}>
        <Title>{MANAGED_GET.title}</Title>
      </Reveal>
      <Reveal index={1}>
        <RuledList>
          {MANAGED_GET.items.map(item => (
            <RuledRow
              key={item.title}
              className='grid gap-grid-1 py-grid-1 md:grid-cols-12 md:gap-x-grid-1'
            >
              <h3 className='type-card-title md:col-span-4'>{item.title}</h3>
              <p className='max-w-2xl text-base text-text-muted md:col-span-8'>
                {item.body}
              </p>
            </RuledRow>
          ))}
        </RuledList>
      </Reveal>
    </Section>
  )
}

const usd = (amount: number) => `$${amount.toLocaleString('en-US')}`

/** The two plans as a real table: a row per fact, a column per plan. */
export function ManagedPlansSection() {
  const rows = [
    { name: 'Scans', cell: (p: Plan) => p.scans },
    { name: 'Included hours a month', cell: (p: Plan) => p.hours },
    { name: 'Response time', cell: (p: Plan) => p.response },
    { name: 'Setup (one time)', cell: (p: Plan) => usd(p.setup) },
  ]
  return (
    <Section id='plans' className='flex scroll-mt-24 flex-col gap-stack'>
      <Reveal index={0}>
        <Title>Plans</Title>
      </Reveal>
      <Reveal index={1} className='flex flex-col gap-grid-1'>
        <table className='w-full table-fixed border-collapse text-left text-base'>
          <caption className='sr-only'>
            What the Essentials and Standard plans include
          </caption>
          <thead>
            <tr className='align-bottom'>
              <td className='w-[38%] pb-grid-half' />
              {MANAGED_PLANS.map(plan => (
                <th
                  key={plan.name}
                  scope='col'
                  className='pb-grid-half pl-grid-half type-card-title md:pl-grid-1'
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
        <RuledRow as='div' className='pt-grid-1'>
          <p className='max-w-3xl text-base text-text-muted'>
            {MANAGED_PLANS_NOTE}
          </p>
        </RuledRow>
      </Reveal>
    </Section>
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

/** What the fee covers, beside what we quote first. Stacked on phones. */
export function ManagedCoversSection() {
  return (
    <Section className='flex flex-col gap-stack'>
      <Reveal index={0}>
        <Title>{MANAGED_COVERS.title}</Title>
      </Reveal>
      <Reveal
        index={1}
        className='grid gap-stack md:grid-cols-2 md:gap-x-grid-2'
      >
        {MANAGED_COVERS.lists.map(list => (
          <div key={list.title} className='flex flex-col gap-grid-1'>
            <h3 className='type-card-title text-balance'>{list.title}</h3>
            <BulletRows items={list.items} />
          </div>
        ))}
      </Reveal>
    </Section>
  )
}

/** Good to know, in the ownership block's 2px ruled rows. */
export function ManagedKnowSection() {
  return (
    <Section className='flex flex-col gap-stack'>
      <Reveal index={0}>
        <Title>{MANAGED_KNOW.title}</Title>
      </Reveal>
      <Reveal index={1}>
        <ul className='grid gap-x-grid-2 gap-y-grid-1 sm:grid-cols-2 sm:gap-y-grid-2 xl:grid-cols-4'>
          {MANAGED_KNOW.items.map(item => (
            <RuledRow
              key={item.title}
              accent
              className='pt-grid-1 text-base text-text-muted'
            >
              <strong className='block pb-grid-half type-card-title'>
                {item.title}
              </strong>
              {item.body}
            </RuledRow>
          ))}
        </ul>
      </Reveal>
    </Section>
  )
}

/** How it starts: the step cards of Home's How it works, without times. */
export function ManagedStartSection() {
  return (
    <Section className='flex flex-col gap-stack'>
      <Reveal index={0}>
        <Title>{MANAGED_START.title}</Title>
      </Reveal>
      <Reveal index={1}>
        <ol className='grid gap-grid-1 sm:grid-cols-2 xl:grid-cols-4'>
          {MANAGED_START.steps.map((step, i) => (
            <Card as='li' key={step.title} className='flex flex-col gap-grid-1'>
              <span className='font-mono text-sm text-text-muted'>
                {String(i + 1).padStart(2, '0')}
              </span>
              <h3 className='type-card-title'>{step.title}</h3>
              <p className='text-base text-balance text-text-muted'>
                {step.body}
              </p>
            </Card>
          ))}
        </ol>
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
