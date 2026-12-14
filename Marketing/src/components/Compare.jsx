import { Check, X, Minus } from 'lucide-react'
import { SectionHeading } from './ui.jsx'

// yes / no / partial
const rows = [
  ['Fast barcode & keyboard checkout', 'no', 'yes', 'yes'],
  ['GST invoices & tax reports', 'partial', 'yes', 'yes'],
  ['Keeps billing when internet drops', 'yes', 'partial', 'yes'],
  ['Split payments (cash + UPI + card…)', 'no', 'partial', 'yes'],
  ['Stock, suppliers & purchase orders', 'no', 'partial', 'yes'],
  ['Recipes, production & food cost', 'no', 'no', 'yes'],
  ['Kitchen display & table management', 'no', 'no', 'yes'],
  ['Offers, loyalty & gift cards', 'no', 'partial', 'yes'],
  ['Manager PIN approvals & activity log', 'no', 'no', 'yes'],
  ['Multiple branches in one view', 'no', 'partial', 'yes'],
  ['Online ordering tied to stock', 'no', 'no', 'yes'],
]

const cols = ['Paper bill book', 'Basic billing software', 'Hearth POS']

function Cell({ v, highlight }) {
  if (v === 'yes')
    return <Check className={`mx-auto h-5 w-5 ${highlight ? 'text-cream' : 'text-leaf'}`} strokeWidth={3} aria-label="Yes" />
  if (v === 'partial') return <Minus className="mx-auto h-5 w-5 text-caramel" strokeWidth={3} aria-label="Partly" />
  return <X className="mx-auto h-5 w-5 text-taupe/50" strokeWidth={3} aria-label="No" />
}

export default function Compare() {
  return (
    <section id="compare" className="border-y border-oat bg-cream py-20 lg:py-28">
      <div className="mx-auto max-w-5xl px-5">
        <SectionHeading eyebrow="Why switch" title="More than a billing machine">
          Most shops start with a bill book or a simple billing app. Here's what changes with Hearth.
        </SectionHeading>
        <div className="mt-12 overflow-x-auto rounded-2xl border border-oat">
          <table className="w-full min-w-[620px] border-collapse bg-milk text-sm">
            <thead>
              <tr>
                <th scope="col" className="px-5 py-4 text-left font-semibold text-taupe">Feature</th>
                {cols.map((c, i) => (
                  <th
                    key={c}
                    scope="col"
                    className={`px-4 py-4 text-center font-semibold ${i === 2 ? 'bg-espresso text-cream' : 'text-cocoa'}`}
                  >
                    {c}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {rows.map(([label, ...vals]) => (
                <tr key={label} className="border-t border-oat">
                  <th scope="row" className="px-5 py-3.5 text-left font-medium text-cocoa">{label}</th>
                  {vals.map((v, i) => (
                    <td key={i} className={`px-4 py-3.5 ${i === 2 ? 'bg-espresso' : ''}`}>
                      <Cell v={v} highlight={i === 2} />
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p className="mt-4 flex flex-wrap items-center justify-center gap-x-5 gap-y-1 text-xs text-taupe">
          <span className="flex items-center gap-1"><Check className="h-3.5 w-3.5 text-leaf" strokeWidth={3} /> Included</span>
          <span className="flex items-center gap-1"><Minus className="h-3.5 w-3.5 text-caramel" strokeWidth={3} /> Partly / depends on product</span>
          <span className="flex items-center gap-1"><X className="h-3.5 w-3.5 text-taupe/50" strokeWidth={3} /> Not available</span>
        </p>
      </div>
    </section>
  )
}
