import {
  Banknote, CreditCard, Smartphone, Gift, Wallet, BookUser, Star, FileMinus,
  ScanBarcode, Printer, Scale, Inbox, Monitor, Tablet,
} from 'lucide-react'

const tenders = [
  { icon: Banknote, label: 'Cash' },
  { icon: CreditCard, label: 'Card' },
  { icon: Smartphone, label: 'UPI & wallets' },
  { icon: Gift, label: 'Gift cards' },
  { icon: Wallet, label: 'Store credit' },
  { icon: BookUser, label: 'Customer account' },
  { icon: Star, label: 'Loyalty points' },
  { icon: FileMinus, label: 'Credit notes' },
]

const hardware = [
  { icon: ScanBarcode, label: 'USB & Bluetooth barcode scanners' },
  { icon: Printer, label: 'Thermal receipt & label printers' },
  { icon: Scale, label: 'Weighing scales (Web Serial)' },
  { icon: Inbox, label: 'Cash drawers' },
  { icon: Monitor, label: 'Kitchen display screens' },
  { icon: Tablet, label: 'Touchscreen PCs & tablets' },
]

export default function Payments() {
  return (
    <section className="border-y border-oat bg-cream py-16">
      <div className="mx-auto grid max-w-6xl gap-12 px-5 lg:grid-cols-2">
        <div>
          <h2 className="font-display text-2xl font-bold text-cocoa">Take every way your customers pay</h2>
          <p className="mt-2 text-taupe">Mix any of these on one bill. Split by amount, by item or by guest.</p>
          <ul className="mt-6 grid grid-cols-2 gap-3 sm:grid-cols-4">
            {tenders.map(({ icon: Icon, label }) => (
              <li key={label} className="flex flex-col items-center gap-2 rounded-xl border border-oat bg-milk px-2 py-4 text-center text-xs font-medium text-cocoa">
                <Icon className="h-5 w-5 text-espresso" /> {label}
              </li>
            ))}
          </ul>
        </div>
        <div>
          <h2 className="font-display text-2xl font-bold text-cocoa">Works with the hardware you have</h2>
          <p className="mt-2 text-taupe">Standard devices plug straight into the browser. No vendor lock-in.</p>
          <ul className="mt-6 grid gap-3 sm:grid-cols-2">
            {hardware.map(({ icon: Icon, label }) => (
              <li key={label} className="flex items-center gap-3 rounded-xl border border-oat bg-milk px-4 py-3 text-sm text-cocoa">
                <span className="grid h-9 w-9 shrink-0 place-items-center rounded-lg bg-latte text-espresso">
                  <Icon className="h-4 w-4" />
                </span>
                {label}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  )
}
