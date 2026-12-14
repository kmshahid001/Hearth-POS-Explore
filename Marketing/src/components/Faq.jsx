import { ChevronDown } from 'lucide-react'
import { SectionHeading } from './ui.jsx'

const faqs = [
  {
    q: 'Does Hearth POS really work without internet?',
    a: 'Yes. Checkout keeps running when your connection drops. Sales are stored safely on the device and sync automatically when you are back online, each recorded exactly once.',
  },
  {
    q: 'Is it GST compliant?',
    a: 'Hearth calculates taxes per product, prints GST-ready invoices and includes tax reports you can export to CSV for your accountant.',
  },
  {
    q: 'What hardware do I need?',
    a: 'Any modern browser on a PC, laptop or tablet. Hearth supports USB barcode scanners, thermal receipt printers, cash drawers and weighing scales.',
  },
  {
    q: 'Can I import my existing products?',
    a: 'Yes — import products, prices and stock from a CSV file. Our team can help you migrate during onboarding.',
  },
  {
    q: 'I run a bakery café. Can I use both bakery and restaurant features?',
    a: 'Absolutely. Features are modular, so you can switch on production planning, table service and retail scanning in the same outlet.',
  },
  {
    q: 'Do I need to install anything?',
    a: 'No. Hearth runs in Chrome or Edge on Windows, Mac, Android tablets and Chromebooks. Open the link, sign in, and you are at the counter.',
  },
  {
    q: 'Can my staff log in quickly during a rush?',
    a: 'Yes. Each staff member gets a short PIN for fast switching at a shared counter, and their role decides what they can see and do.',
  },
  {
    q: 'How do refunds and voids work?',
    a: 'Look up the original receipt, choose the items and refund to the original payment method, store credit or a credit note. Refunds and voids above the limits you set need a manager PIN and appear in the refunds & voids report.',
  },
  {
    q: 'Can I run offers like "Buy 2 Get 1" or happy hours?',
    a: 'Yes — multi-buy, mix & match, bundles, BOGO, member pricing and coupons, limited by product, category, customer group, date, time of day or branch.',
  },
  {
    q: 'Can customers order online?',
    a: 'Every outlet gets an online ordering page linked to live stock, so sold-out items disappear automatically. New orders notify your team and flow into the same reports.',
  },
  {
    q: 'Can I manage more than one branch?',
    a: 'Yes. Each branch has its own stock, counters and staff, and you can transfer stock between branches and compare them side by side in reports.',
  },
  {
    q: 'Is there a contract or setup fee?',
    a: 'No setup fee and no long-term contract. Pay monthly or yearly and cancel anytime. Your data can be exported to CSV whenever you like.',
  },
  {
    q: 'Is my data secure?',
    a: 'Data is stored in a managed PostgreSQL database with row-level security, and all access goes through an authenticated API with role-based permissions and an activity log.',
  },
]

export default function Faq() {
  return (
    <section id="faq" className="border-t border-oat bg-cream py-20 lg:py-28">
      <div className="mx-auto max-w-3xl px-5">
        <SectionHeading eyebrow="FAQ" title="Questions, answered" />
        <div className="mt-12 divide-y divide-oat rounded-2xl border border-oat bg-milk">
          {faqs.map((f) => (
            <details key={f.q} className="group px-6">
              <summary className="flex min-h-14 cursor-pointer list-none items-center justify-between gap-4 py-4 font-semibold text-cocoa [&::-webkit-details-marker]:hidden">
                {f.q}
                <ChevronDown className="h-5 w-5 shrink-0 text-taupe transition-transform group-open:rotate-180" />
              </summary>
              <p className="pb-5 leading-relaxed text-taupe">{f.a}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  )
}
