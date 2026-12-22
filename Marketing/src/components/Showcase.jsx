import { Check, Clock, AlertTriangle, ArrowDownToLine, ArrowUpFromLine, Truck } from 'lucide-react'
import { SectionHeading } from './ui.jsx'
import { photos, Photo } from '../images.jsx'

/** A real photo with the product mock overlapping its lower edge. */
function OverPhoto({ photo, children }) {
  return (
    <div className="relative">
      <div className="aspect-[16/10] overflow-hidden rounded-3xl shadow-xl shadow-cocoa/10">
        <Photo photo={photo} sizes="(min-width:1024px) 45vw, 100vw" />
      </div>
      <div className="relative -mt-20 px-4 sm:-mt-28 sm:px-10">{children}</div>
    </div>
  )
}

/* ---------- small visual mocks for each row ---------- */

function ShortcutsMock() {
  const keys = [
    ['F2', 'Search product'],
    ['F3', 'Find customer'],
    ['F4', 'Take payment'],
    ['F7', 'Apply discount'],
    ['F8', 'Hold bill'],
    ['F9', 'Recall held bill'],
    ['+ / −', 'Change quantity'],
    ['Del', 'Remove line'],
  ]
  return (
    <div className="rounded-2xl border border-oat bg-cream p-6 shadow-lg shadow-cocoa/5">
      <p className="text-sm font-semibold text-cocoa">Keyboard shortcuts</p>
      <ul className="mt-4 grid grid-cols-2 gap-3">
        {keys.map(([k, l]) => (
          <li key={k} className="flex items-center gap-3 text-sm text-taupe">
            <kbd className="min-w-12 whitespace-nowrap rounded-lg border border-b-4 border-oat bg-white px-2 py-1 text-center font-mono text-xs font-semibold text-cocoa">
              {k}
            </kbd>
            {l}
          </li>
        ))}
      </ul>
    </div>
  )
}

function KitchenMock() {
  const tickets = [
    { table: 'T4', mins: 3, items: ['2× Paneer Tikka', '1× Butter Naan', 'No onion'], state: 'new' },
    { table: 'T9', mins: 11, items: ['1× Veg Biryani', '2× Raita'], state: 'cooking' },
    { table: 'Takeaway', mins: 17, items: ['3× Masala Dosa'], state: 'late' },
  ]
  const tone = {
    new: 'border-oat bg-white',
    cooking: 'border-caramel/50 bg-[#FBF1E6]',
    late: 'border-[#A23E2C]/40 bg-[#F6E1DC]',
  }
  return (
    <div className="rounded-2xl border border-oat bg-cocoa p-5 shadow-lg shadow-cocoa/10">
      <p className="mb-4 text-sm font-semibold text-cream">Kitchen display · Hot station</p>
      <div className="grid gap-3 sm:grid-cols-3">
        {tickets.map((t) => (
          <div key={t.table} className={`rounded-xl border p-3 text-xs ${tone[t.state]}`}>
            <div className="flex flex-wrap items-center justify-between gap-1 font-semibold text-cocoa">
              {t.table}
              <span className="flex items-center gap-1 text-taupe">
                {t.state === 'late' ? <AlertTriangle className="h-3 w-3 text-[#A23E2C]" /> : <Clock className="h-3 w-3" />}
                {t.mins}m
              </span>
            </div>
            <ul className="mt-2 space-y-1 text-cocoa">
              {t.items.map((i) => (
                <li key={i} className={i.startsWith('No') ? 'font-semibold text-[#9B3524]' : ''}>{i}</li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </div>
  )
}

function StockMock() {
  const rows = [
    { icon: ArrowDownToLine, label: 'Delivery from Sharma Flour Mills', qty: '+50 kg', tone: 'text-leaf' },
    { icon: ArrowUpFromLine, label: 'Used in production (240 croissants)', qty: '−18 kg', tone: 'text-[#9B3524]' },
    { icon: Truck, label: 'Transfer to MG Road branch', qty: '−10 kg', tone: 'text-taupe' },
  ]
  return (
    <div className="rounded-2xl border border-oat bg-cream p-6 shadow-lg shadow-cocoa/5">
      <div className="flex items-start justify-between">
        <div>
          <p className="text-sm font-semibold text-cocoa">Maida (refined flour)</p>
          <p className="text-xs text-taupe">Ingredient · Batch #F-2291 · Expires 12 Feb</p>
        </div>
        <span className="rounded-full bg-[#F7ECD9] px-2.5 py-1 text-xs font-semibold text-[#8A5A12]">Reorder soon</span>
      </div>
      <div className="mt-4 h-2 overflow-hidden rounded-full bg-latte">
        <div className="h-full w-[28%] rounded-full bg-caramel" />
      </div>
      <p className="mt-1.5 text-xs text-taupe">22 kg in stock · reorder point 25 kg</p>
      <ul className="mt-5 divide-y divide-oat text-sm">
        {rows.map(({ icon: Icon, label, qty, tone }) => (
          <li key={label} className="flex items-center gap-3 py-2.5">
            <Icon className={`h-4 w-4 shrink-0 ${tone}`} />
            <span className="flex-1 text-cocoa">{label}</span>
            <span className={`font-semibold tabular-nums ${tone}`}>{qty}</span>
          </li>
        ))}
      </ul>
    </div>
  )
}

function ApprovalMock() {
  return (
    <div className="mx-auto max-w-sm rounded-2xl border border-oat bg-cream p-6 text-center shadow-lg shadow-cocoa/5">
      <p className="text-sm font-semibold text-cocoa">Manager approval needed</p>
      <p className="mt-1 text-xs text-taupe">Discount of 25% on bill #4821 exceeds the cashier limit (10%).</p>
      <div className="mt-5 flex justify-center gap-3" aria-hidden="true">
        {[1, 2, 3, 4].map((d) => (
          <span key={d} className={`grid h-12 w-10 place-items-center rounded-lg border-2 text-xl ${d < 3 ? 'border-espresso text-cocoa' : 'border-oat text-transparent'}`}>
            •
          </span>
        ))}
      </div>
      <div className="mt-5 grid grid-cols-3 gap-2 text-sm font-semibold text-cocoa" aria-hidden="true">
        {['1', '2', '3', '4', '5', '6', '7', '8', '9', '', '0', '⌫'].map((k, i) => (
          <span key={i} className={`rounded-lg py-2.5 ${k ? 'bg-latte' : ''}`}>{k}</span>
        ))}
      </div>
      <p className="mt-4 text-xs text-taupe">Logged to activity: cashier, manager, time, reason.</p>
    </div>
  )
}

/* ---------- rows ---------- */

const rows = [
  {
    eyebrow: 'Checkout',
    title: 'A counter that never makes customers wait',
    text: 'Scan barcodes, type a SKU or PLU, or tap a picture. Prices come live from the server with every offer already applied, so your cashier never does maths.',
    points: [
      'Barcode, SKU, PLU and variable-weight barcode scanning',
      'Hold a bill, serve the next customer, recall it later',
      'Receipts by print, SMS or email; reprint any old bill',
      'Shifts with opening float, cash drops, payouts and X/Z reports',
    ],
    visual: <OverPhoto photo={photos.cardAtCounter}><ShortcutsMock /></OverPhoto>,
  },
  {
    eyebrow: 'Kitchen',
    title: 'Every order reaches the right station, on time',
    text: 'Orders go straight from the waiter’s screen to the kitchen display, split by station — tandoor, hot line, bar, desserts. Timers turn red before a table starts waiting too long.',
    points: [
      'Station routing with live timers',
      'Courses with hold & fire',
      'Modifiers and allergy notes highlighted for the chef',
      'Ingredients deducted from stock by recipe',
    ],
    visual: <OverPhoto photo={photos.kitchenLine}><KitchenMock /></OverPhoto>,
  },
  {
    eyebrow: 'Inventory',
    title: 'Know exactly what you have, in every branch',
    text: 'Every sale, delivery, production run, transfer and waste entry moves stock automatically. Batches and expiry dates are tracked, and the oldest stock is sold first.',
    points: [
      'Suppliers, purchase orders, deliveries and supplier invoices',
      'Weighted-average cost so margins stay accurate',
      'Cycle counts, stocktakes and adjustments with reasons',
      'Reorder suggestions based on what actually sells',
    ],
    visual: <OverPhoto photo={photos.spiceShelf}><StockMock /></OverPhoto>,
  },
  {
    eyebrow: 'Control',
    title: 'Stop leakage without slowing your team down',
    text: 'Set what each role can do. Risky actions — voids, refunds, big discounts, price changes — need a manager PIN on the spot, and every one is written to the activity log.',
    points: [
      'Roles and permissions per staff member',
      'Manager PIN approvals at the counter',
      'Cash variance report per shift and cashier',
      'Full activity log of who did what, and when',
    ],
    visual: <ApprovalMock />,
  },
]

export default function Showcase() {
  return (
    <section id="tour" className="border-t border-oat bg-cream py-20 lg:py-28">
      <div className="mx-auto max-w-6xl px-5">
        <SectionHeading eyebrow="Product tour" title="A closer look at the everyday work">
          Here's what Hearth does at the counter, in the kitchen, in the stockroom and in the back office.
        </SectionHeading>
        <div className="mt-16 space-y-20 lg:space-y-28">
          {rows.map((r, i) => (
            <div key={r.title} className="grid items-center gap-10 lg:grid-cols-2 lg:gap-16">
              <div className={i % 2 ? 'lg:order-2' : ''}>
                <p className="text-sm font-semibold uppercase tracking-widest text-caramel">{r.eyebrow}</p>
                <h3 className="mt-3 font-display text-2xl font-bold text-cocoa sm:text-3xl">{r.title}</h3>
                <p className="mt-4 leading-relaxed text-taupe">{r.text}</p>
                <ul className="mt-6 space-y-3">
                  {r.points.map((p) => (
                    <li key={p} className="flex items-start gap-2.5 text-sm text-cocoa">
                      <Check className="mt-0.5 h-4 w-4 shrink-0 text-leaf" strokeWidth={3} /> {p}
                    </li>
                  ))}
                </ul>
              </div>
              <div className={i % 2 ? 'lg:order-1' : ''}>{r.visual}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
