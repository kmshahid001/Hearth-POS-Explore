import { useState } from 'react'
import { CakeSlice, ChefHat, ShoppingCart, Check } from 'lucide-react'
import { SectionHeading } from './ui.jsx'

const industries = [
  {
    id: 'bakery',
    label: 'Bakery',
    icon: CakeSlice,
    title: 'Bake the right amount. Sell every last loaf.',
    blurb:
      'Plan production from real sales and pre-orders, cost every recipe, and take custom-cake orders with deposits — all from the counter.',
    points: [
      'Recipes & live food costing',
      'Production suggestions from sales history',
      'Custom-cake advance orders with deposits & reminders',
      'Daily limits, sold-out flags & end-of-day markdowns',
      'Waste, spoilage & sample tracking',
      'Batch, lot & expiry (FEFO) stock',
      'Prep lists & ingredient-picking lists',
      'Order calendar, reminders & hand-over',
      'Product labels with ingredients & dates',
      'Record production: stock in, ingredients out',
    ],
    stat: { value: '−30%', label: 'less end-of-day waste with production planning' },
  },
  {
    id: 'restaurant',
    label: 'Restaurant',
    icon: ChefHat,
    title: 'From table to kitchen in one tap.',
    blurb:
      'Floor plans, KOTs routed to the right station, a live kitchen display and split bills — so your team spends time on guests, not paperwork.',
    points: [
      'Visual floor plan & reservations',
      'Dine-in, takeaway & delivery',
      'Kitchen display with timers & station routing',
      'Courses with hold & fire',
      'Split, merge & transfer checks',
      'Tips, service charge & recipe deduction',
      'Modifiers & allergy notes on every KOT',
      'Reopen closed orders with manager approval',
      'Kitchen times & table turnover reports',
      'Menu engineering: stars, puzzles & dogs',
    ],
    stat: { value: '2×', label: 'faster table turns with kitchen display routing' },
  },
  {
    id: 'supermarket',
    label: 'Supermarket',
    icon: ShoppingCart,
    title: 'Scan fast. Keep queues short.',
    blurb:
      'Barcode and weighing-scale checkout, every kind of offer, and loyalty that brings customers back — across every lane and branch.',
    points: [
      'Fast scan checkout & keyboard shortcuts',
      'Weighing scale & variable-weight barcodes',
      'Multi-buy, BOGO, bundles & member pricing',
      'Coupons, loyalty points & gift cards',
      'Shelf, price & barcode labels',
      'Online orders with picking & substitutions',
      'Packs & cases sold or received as units',
      'Age-restriction prompts at checkout',
      'Receipt lookup for quick returns',
      'Multiple lanes with per-lane reports',
    ],
    stat: { value: '<1s', label: 'per scanned item, even on a slow connection' },
  },
]

export default function Industries() {
  const [active, setActive] = useState('bakery')
  const current = industries.find((i) => i.id === active)

  return (
    <section id="industries" className="border-y border-oat bg-cream py-20 lg:py-28">
      <div className="mx-auto max-w-6xl px-5">
        <SectionHeading eyebrow="One system, three trades" title="Built for the way you actually work">
          Switch on the tools your business needs. Run a bakery café with a supermarket aisle? Hearth handles both.
        </SectionHeading>

        <div role="tablist" aria-label="Industries" className="mx-auto mt-12 flex w-fit gap-1 rounded-2xl border border-oat bg-milk p-1.5">
          {industries.map(({ id, label, icon: Icon }) => (
            <button
              key={id}
              role="tab"
              id={`tab-${id}`}
              aria-selected={active === id}
              aria-controls={`panel-${id}`}
              onClick={() => setActive(id)}
              className={`flex min-h-11 items-center gap-2 rounded-xl px-4 text-sm font-semibold transition-colors sm:px-6 ${
                active === id ? 'bg-espresso text-cream shadow' : 'text-taupe hover:bg-latte hover:text-cocoa'
              }`}
            >
              <Icon className="h-4 w-4" /> {label}
            </button>
          ))}
        </div>

        <div
          role="tabpanel"
          id={`panel-${current.id}`}
          aria-labelledby={`tab-${current.id}`}
          className="mt-10 grid gap-10 rounded-3xl border border-oat bg-milk p-8 lg:grid-cols-5 lg:p-12"
        >
          <div className="lg:col-span-3">
            <h3 className="font-display text-2xl font-bold text-cocoa sm:text-3xl">{current.title}</h3>
            <p className="mt-4 text-taupe">{current.blurb}</p>
            <ul className="mt-6 grid gap-3 sm:grid-cols-2">
              {current.points.map((p) => (
                <li key={p} className="flex items-start gap-2.5 text-sm text-cocoa">
                  <span className="mt-0.5 grid h-5 w-5 shrink-0 place-items-center rounded-full bg-leaf-bg text-leaf">
                    <Check className="h-3 w-3" strokeWidth={3} />
                  </span>
                  {p}
                </li>
              ))}
            </ul>
          </div>
          <div className="flex flex-col justify-center rounded-2xl bg-espresso p-8 text-cream lg:col-span-2">
            <current.icon className="h-10 w-10 text-caramel" />
            <p className="mt-6 font-display text-6xl font-bold">{current.stat.value}</p>
            <p className="mt-2 text-cream/80">{current.stat.label}</p>
            <p className="mt-6 text-xs text-cream/50">Illustrative target based on typical outlet workflows.</p>
          </div>
        </div>
      </div>
    </section>
  )
}
