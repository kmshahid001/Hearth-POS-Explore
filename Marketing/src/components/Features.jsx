import { Zap, Package, ChartColumn, Users, ShieldCheck, Store, CreditCard, Printer, Globe } from 'lucide-react'
import { SectionHeading } from './ui.jsx'

const features = [
  { icon: Zap, title: 'Lightning checkout', text: 'Barcode, SKU, PLU and keyboard shortcuts (F2 search, F4 pay, F8 hold) built for rush hour.' },
  { icon: CreditCard, title: 'Split any payment', text: 'Cash, card, UPI wallets, gift cards, store credit, loyalty points and customer accounts — on one bill.' },
  { icon: Package, title: 'Inventory that adds up', text: 'Stock per branch, purchase orders, deliveries, transfers, stocktakes and smart reorder suggestions.' },
  { icon: ChartColumn, title: '26 ready-made reports', text: 'Sales, GST, margins, waste, food cost, basket analysis and cash variance. Export to CSV or print.' },
  { icon: ShieldCheck, title: 'Manager PIN approvals', text: 'Voids, refunds, big discounts and price overrides need a manager PIN. Every action is logged.' },
  { icon: Users, title: 'Customers & loyalty', text: 'Groups, tiers, points, credit limits and account ledgers that keep regulars coming back.' },
  { icon: Store, title: 'Multi-branch ready', text: 'Run multiple outlets, counters and lanes with shifts, cash floats, X/Z reports and drawer control.' },
  { icon: Printer, title: 'Receipts your way', text: 'Thermal print, SMS or email receipts — plus shelf, price and product labels.' },
  { icon: Globe, title: 'Online ordering', text: 'A built-in ordering page tied to live stock, with notifications and customer feedback.' },
]

export default function Features() {
  return (
    <section id="features" className="py-20 lg:py-28">
      <div className="mx-auto max-w-6xl px-5">
        <SectionHeading eyebrow="Everything in one place" title="Stop juggling five apps to run one shop">
          Hearth replaces your billing software, stock register, kitchen tickets and spreadsheet reports.
        </SectionHeading>
        <ul className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {features.map(({ icon: Icon, title, text }) => (
            <li
              key={title}
              className="group rounded-2xl border border-oat bg-cream p-6 transition-all hover:-translate-y-0.5 hover:border-caramel/50 hover:shadow-lg hover:shadow-cocoa/5"
            >
              <span className="grid h-11 w-11 place-items-center rounded-xl bg-latte text-espresso transition-colors group-hover:bg-espresso group-hover:text-cream">
                <Icon className="h-5 w-5" />
              </span>
              <h3 className="mt-5 text-lg font-semibold text-cocoa">{title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-taupe">{text}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
