import { UserPlus, Upload, Printer, Rocket } from 'lucide-react'
import { SectionHeading } from './ui.jsx'

const steps = [
  {
    icon: UserPlus,
    title: 'Create your outlet',
    text: 'Add your branch, counters, GST rates and staff. Give each person a role and a quick-login PIN.',
  },
  {
    icon: Upload,
    title: 'Load your menu or catalogue',
    text: 'Import products, variants, prices and opening stock from a CSV file, or add them one by one.',
  },
  {
    icon: Printer,
    title: 'Connect your hardware',
    text: 'Plug in a barcode scanner, receipt printer, cash drawer or weighing scale. No special drivers for most devices.',
  },
  {
    icon: Rocket,
    title: 'Open the counter',
    text: 'Start a shift with a cash float and begin billing. Reports fill in by themselves from the first sale.',
  },
]

export default function HowItWorks() {
  return (
    <section id="how" className="py-20 lg:py-28">
      <div className="mx-auto max-w-6xl px-5">
        <SectionHeading eyebrow="Getting started" title="From sign-up to first bill in four steps">
          No installation and no IT team. Hearth runs in the browser on the PC, laptop or tablet you already have.
        </SectionHeading>
        <ol className="relative mt-14 grid gap-6 md:grid-cols-2 lg:grid-cols-4">
          <div className="absolute left-0 right-0 top-7 hidden h-px bg-oat lg:block" aria-hidden="true" />
          {steps.map(({ icon: Icon, title, text }, i) => (
            <li key={title} className="relative rounded-2xl border border-oat bg-cream p-6">
              <div className="flex items-center gap-3">
                <span className="grid h-14 w-14 place-items-center rounded-2xl bg-espresso text-cream ring-8 ring-milk">
                  <Icon className="h-6 w-6" />
                </span>
                <span className="font-display text-3xl font-bold text-oat">0{i + 1}</span>
              </div>
              <h3 className="mt-5 text-lg font-semibold text-cocoa">{title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-taupe">{text}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  )
}
