/* oxlint-disable design/no-raw-aspect -- the stage is drawn in the clients' own colors on its own shape, like Home's proof panel */
import { ClientFontsScope } from '@/src/components/patterns/client-widgets/client-fonts-scope'
import { HotOnesCard } from '@/src/components/patterns/client-widgets/hot-ones-card'
import {
  BundleCard,
  HeatFilter,
} from '@/src/components/patterns/client-widgets/heatonist-widgets'

/**
 * Real pieces of the Heatonist and Hot Ones stores for the Clients page and
 * the case study, built from the same HTML rebuilds as Home's proof panel.
 * They replaced outline drawings of bottles (Dec 26): a buyer expects the
 * real work beside a case study.
 */
const HO_BLACK = '#0d0d0d'
// Hot Ones red, as on the hotones.com lineup.
const HO_RED = '#d92a1c'

const HOUSE_SAUCE = {
  number: 2,
  name: 'House Sauce',
  notes: ['Tangy', 'Peppery', 'Packed with flavor'],
  level: 2,
  bottle: '/work/hotones-bottle-house-sauce.webp',
}
const LOS_CALIENTES_ROJO = {
  number: 5,
  name: 'Los Calientes Rojo',
  notes: ['Red jalapeño & habanero', 'Sweet apricot', 'Vibrant citrus'],
  level: 5,
  bottle: '/work/hotones-bottle-los-calientes-rojo.webp',
}

function Stage({
  label,
  className,
  ground = HO_BLACK,
  children,
}: {
  label: string
  className?: string
  /** The stage's fill. On a dark band the stores' black would vanish into
   *  the page, so that stage takes the brand red. */
  ground?: string
  children: React.ReactNode
}) {
  return (
    <ClientFontsScope className={className}>
      <figure
        aria-label={label}
        className='relative aspect-[4/3] overflow-hidden md:aspect-[8/5]'
        style={{ backgroundColor: ground }}
      >
        {children}
      </figure>
    </ClientFontsScope>
  )
}

/** hotones.com: two of the lineup's flip cards. They flip on click, tap,
 *  Enter or Space, as on the live site. */
export function HotOnesCardsPiece({ className }: { className?: string }) {
  return (
    <Stage
      label='Two flip cards from hotones.com: House Sauce and Los Calientes Rojo. Each turns over to show its flavor notes and heat level.'
      className={className}
    >
      <HotOnesCard
        {...LOS_CALIENTES_ROJO}
        // Phones show the one big card, as Home does, so its type stays large.
        className='absolute top-[18%] left-[14%] z-10 w-[30%] -rotate-[9deg] brightness-[0.94] max-md:hidden'
      />
      <HotOnesCard
        {...HOUSE_SAUCE}
        className='absolute top-[4%] left-[27%] z-20 w-[46%] rotate-[6deg] md:top-[8%] md:left-[50%] md:w-[36%]'
      />
    </Stage>
  )
}

/** heatonist.com: the 10 Pack bundle card with the heat filter from search
 *  over it. */
export function HeatonistSearchPiece({ className }: { className?: string }) {
  return (
    <Stage
      label='From heatonist.com: the Hot Ones 10 Pack bundle card, with the search filter for heat level over it.'
      className={className}
    >
      <BundleCard
        className='absolute'
        style={{ left: '20%', width: '28%', top: '7%' }}
      />
      <HeatFilter
        className='absolute z-10'
        style={{ left: '43%', width: '36%', top: '28%' }}
      />
    </Stage>
  )
}

/** Services > Sell online: both stores in one filled frame. The bundle card
 *  and its heat filter from heatonist.com on the left, a hotones.com flip
 *  card on the right, large enough that the frame is full (Dec 30: the
 *  search piece alone sat small on a black stage on a dark band and read as
 *  floating). */
export function SellOnlinePiece({ className }: { className?: string }) {
  return (
    <Stage
      label='From heatonist.com, the Hot Ones 10 Pack bundle card with the search filter for heat level; from hotones.com, the House Sauce flip card.'
      className={className}
      ground={HO_RED}
    >
      <BundleCard className='absolute top-[6%] left-[14%] w-[36%] md:left-[5%] md:w-[29%]' />
      <HeatFilter className='absolute top-[12%] left-[44%] z-10 w-[42%] md:top-[9%] md:left-[29%] md:w-[33%]' />
      <HotOnesCard
        {...HOUSE_SAUCE}
        className='absolute top-[6%] left-[63%] z-20 w-[33%] rotate-[5deg] max-md:hidden'
      />
    </Stage>
  )
}
