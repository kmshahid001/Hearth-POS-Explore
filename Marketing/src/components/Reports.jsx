import { Download, Printer } from 'lucide-react'
import { SectionHeading } from './ui.jsx'

// The 26 reports that ship with Hearth POS, grouped for reading.
const groups = [
  {
    title: 'Sales & money',
    items: ['Sales (by day, item, category, branch, staff)', 'Payments by method', 'Taxes / GST', 'Discounts', 'Refunds & voids', 'Cash variance', 'Credit sales', 'Customer balances', 'Accounting journal'],
  },
  {
    title: 'Stock & purchasing',
    items: ['Stock movement', 'Product movement', 'Expiry', 'Waste', 'Shrinkage', 'Suppliers', 'Margins'],
  },
  {
    title: 'Kitchen & bakery',
    items: ['Production', 'Pre-orders', 'Food cost', 'Menu engineering', 'Kitchen times', 'Tables'],
  },
  {
    title: 'People & marketing',
    items: ['Basket analysis', 'Promotions', 'Cashiers', 'Lanes'],
  },
]

const bars = [42, 58, 51, 66, 72, 61, 88]
const days = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun']

export default function Reports() {
  const total = groups.reduce((n, g) => n + g.items.length, 0)
  return (
    <section id="reports" className="py-20 lg:py-28">
      <div className="mx-auto max-w-6xl px-5">
        <SectionHeading eyebrow="Reports" title={`${total} reports, ready from day one`}>
          No spreadsheets at closing time. Filter by date, branch, counter or staff, then export to CSV or print.
        </SectionHeading>

        <div className="mt-14 grid gap-8 lg:grid-cols-5">
          <div className="rounded-3xl border border-oat bg-cream p-6 lg:col-span-2" role="img" aria-label="Example weekly sales chart">
            <p className="text-sm font-semibold text-cocoa">Sales this week</p>
            <p className="mt-1 font-display text-3xl font-bold text-cocoa">₹3,42,180</p>
            <p className="text-xs text-leaf">▲ 12% vs last week · sample data</p>
            <div className="mt-6 flex h-40 items-end gap-2">
              {bars.map((h, i) => (
                <div key={i} className="flex h-full flex-1 flex-col items-center justify-end gap-2">
                  <div className={`w-full rounded-t-md ${i === 6 ? 'bg-espresso' : 'bg-latte'}`} style={{ height: `${h * 1.3}px` }} />
                  <span className="text-[10px] text-taupe">{days[i]}</span>
                </div>
              ))}
            </div>
            <div className="mt-6 flex gap-2 text-xs font-semibold text-cocoa" aria-hidden="true">
              <span className="flex items-center gap-1.5 rounded-lg border border-oat bg-milk px-3 py-2"><Download className="h-3.5 w-3.5" /> CSV</span>
              <span className="flex items-center gap-1.5 rounded-lg border border-oat bg-milk px-3 py-2"><Printer className="h-3.5 w-3.5" /> Print</span>
            </div>
          </div>

          <div className="grid gap-6 sm:grid-cols-2 lg:col-span-3">
            {groups.map((g) => (
              <div key={g.title}>
                <h3 className="text-sm font-semibold uppercase tracking-wider text-espresso">{g.title}</h3>
                <ul className="mt-3 flex flex-wrap gap-2">
                  {g.items.map((r) => (
                    <li key={r} className="rounded-lg border border-oat bg-cream px-3 py-1.5 text-sm text-cocoa">{r}</li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
