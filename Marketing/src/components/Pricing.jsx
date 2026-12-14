import { useState } from 'react'
import { Check } from 'lucide-react'
import { SectionHeading, Button } from './ui.jsx'

// Placeholder prices – adjust before launch.
const plans = [
  {
    name: 'Starter',
    monthly: 999,
    desc: 'For a single counter getting off paper bills.',
    features: ['1 branch, 1 counter', 'Unlimited bills & products', 'GST invoices & receipts', 'Offline checkout', '10 core reports'],
  },
  {
    name: 'Growth',
    monthly: 2499,
    desc: 'For busy outlets with a team and a kitchen or bakery.',
    popular: true,
    features: [
      'Up to 3 counters',
      'Bakery, restaurant or supermarket tools',
      'Inventory, suppliers & purchase orders',
      'Loyalty, gift cards & promotions',
      'All 26 reports',
      'Manager PIN approvals',
    ],
  },
  {
    name: 'Multi-store',
    monthly: 5999,
    desc: 'For chains that need every branch in one view.',
    features: ['Unlimited branches & counters', 'Stock transfers between branches', 'Online ordering page', 'Central menu & pricing', 'Priority phone support'],
  },
]

const inr = (n) => '₹' + n.toLocaleString('en-IN')

export default function Pricing() {
  const [yearly, setYearly] = useState(true)

  return (
    <section id="pricing" className="py-20 lg:py-28">
      <div className="mx-auto max-w-6xl px-5">
        <SectionHeading eyebrow="Simple pricing" title="Plans that grow with your counter">
          No setup fee. No per-bill charges. Cancel anytime.
        </SectionHeading>

        <div className="mt-10 flex items-center justify-center gap-3 text-sm font-medium">
          <span className={yearly ? 'text-taupe' : 'text-cocoa'}>Monthly</span>
          <button
            type="button"
            role="switch"
            aria-checked={yearly}
            aria-label="Bill yearly"
            onClick={() => setYearly((y) => !y)}
            className={`relative h-7 w-12 rounded-full transition-colors ${yearly ? 'bg-espresso' : 'bg-oat'}`}
          >
            <span className={`absolute top-1 h-5 w-5 rounded-full bg-cream shadow transition-all ${yearly ? 'left-6' : 'left-1'}`} />
          </button>
          <span className={yearly ? 'text-cocoa' : 'text-taupe'}>
            Yearly <span className="ml-1 rounded-full bg-leaf-bg px-2 py-0.5 text-xs font-semibold text-leaf">2 months free</span>
          </span>
        </div>

        <div className="mt-12 grid gap-6 lg:grid-cols-3">
          {plans.map((p) => {
            const price = yearly ? Math.round((p.monthly * 10) / 12) : p.monthly
            return (
              <div
                key={p.name}
                className={`relative flex flex-col rounded-3xl border p-8 ${
                  p.popular ? 'border-espresso bg-cream shadow-xl shadow-cocoa/10 lg:-translate-y-3' : 'border-oat bg-cream'
                }`}
              >
                {p.popular && (
                  <span className="absolute -top-3 left-8 rounded-full bg-caramel px-3 py-1 text-xs font-semibold text-cream">
                    Most popular
                  </span>
                )}
                <h3 className="text-lg font-semibold text-cocoa">{p.name}</h3>
                <p className="mt-2 text-sm text-taupe">{p.desc}</p>
                <p className="mt-6 flex items-baseline gap-1">
                  <span className="font-display text-4xl font-bold text-cocoa">{inr(price)}</span>
                  <span className="text-sm text-taupe">/ month</span>
                </p>
                <p className="mt-1 text-xs text-taupe">{yearly ? `Billed ${inr(p.monthly * 10)} yearly` : 'Billed monthly'} · + GST</p>
                <Button href="#cta" variant={p.popular ? 'primary' : 'secondary'} className="mt-6 w-full">
                  Start free trial
                </Button>
                <ul className="mt-8 space-y-3 text-sm">
                  {p.features.map((f) => (
                    <li key={f} className="flex items-start gap-2.5 text-cocoa">
                      <Check className="mt-0.5 h-4 w-4 shrink-0 text-leaf" strokeWidth={3} /> {f}
                    </li>
                  ))}
                </ul>
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
