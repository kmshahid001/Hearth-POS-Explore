import { useState } from 'react'
import { CakeSlice, ChefHat, ShoppingCart, Check } from 'lucide-react'
import { SectionHeading } from './ui.jsx'
import { photos, Photo } from '../images.jsx'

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
    photo: photos.heroCounter,
    caption: 'Pre-orders, production and the counter in one place',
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
    photo: photos.waiterOrder,
    caption: 'Orders go from the table to the right kitchen station',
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
    photo: photos.checkoutScan,
    caption: 'Scan, weigh and apply every offer automatically',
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
          className="mt-10 grid overflow-hidden rounded-3xl border border-oat bg-milk lg:grid-cols-[1fr_1.2fr]"
        >
          <div className="relative min-h-72 lg:min-h-full">
            <Photo key={current.id} photo={current.photo} sizes="(min-width:1024px) 45vw, 100vw" className="animate-[fade_.5s_ease] object-top" />
            <div className="absolute inset-0 bg-gradient-to-t from-cocoa/75 via-cocoa/10 to-transparent" aria-hidden="true" />
            <div className="absolute inset-x-0 bottom-0 p-6 text-cream">
              <span className="inline-flex items-center gap-2 rounded-full bg-cream/15 px-3 py-1 text-xs font-semibold backdrop-blur">
                <current.icon className="h-3.5 w-3.5" /> {current.label}
              </span>
              <p className="mt-3 max-w-xs font-display text-xl font-semibold leading-snug">{current.caption}</p>
            </div>
          </div>
          <div className="p-7 sm:p-10">
            <h3 className="font-display text-2xl font-bold text-cocoa sm:text-3xl">{current.title}</h3>
            <p className="mt-4 text-taupe">{current.blurb}</p>
            <ul className="mt-6 grid gap-x-6 gap-y-3 sm:grid-cols-2">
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
        </div>
      </div>
    </section>
  )
}
