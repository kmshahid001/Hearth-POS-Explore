import { WifiOff, RefreshCw, KeyRound, CloudOff, CheckCircle2 } from 'lucide-react'
import { photos, Photo } from '../images.jsx'

const queue = [
  ['#4821', '₹1,240', 'UPI'],
  ['#4822', '₹385', 'Cash'],
  ['#4823', '₹2,910', 'Card'],
]

export default function Offline() {
  return (
    <section id="offline" className="bg-espresso py-20 text-cream lg:py-28">
      <div className="mx-auto grid max-w-6xl items-center gap-14 px-5 lg:grid-cols-2">
        <div>
          <p className="text-sm font-semibold uppercase tracking-widest text-caramel">Offline-first checkout</p>
          <h2 className="mt-3 font-display text-3xl font-bold tracking-tight sm:text-4xl">
            The internet went down. Your queue didn't notice.
          </h2>
          <p className="mt-5 text-lg leading-relaxed text-cream/75">
            Hearth keeps billing when your connection drops. Sales are queued safely on the device and sync the moment
            you're back online — with no duplicates, ever.
          </p>
          <ul className="mt-8 space-y-5">
            {[
              { icon: WifiOff, t: 'Bill without internet', d: 'Checkout, receipts and the cash drawer keep working.' },
              { icon: RefreshCw, t: 'Automatic, safe sync', d: 'Every sale carries a unique key, so it is recorded exactly once.' },
              { icon: KeyRound, t: 'Secure by default', d: 'Role-based access, PIN approvals and a full activity log.' },
            ].map(({ icon: Icon, t, d }) => (
              <li key={t} className="flex gap-4">
                <span className="grid h-10 w-10 shrink-0 place-items-center rounded-xl bg-cream/10 text-caramel">
                  <Icon className="h-5 w-5" />
                </span>
                <div>
                  <p className="font-semibold">{t}</p>
                  <p className="text-sm text-cream/70">{d}</p>
                </div>
              </li>
            ))}
          </ul>
        </div>
        <div className="relative">
          <div className="aspect-[4/3] overflow-hidden rounded-3xl ring-1 ring-cream/10">
            <Photo photo={photos.cashierCounter} sizes="(min-width:1024px) 45vw, 100vw" />
          </div>
          <div className="relative -mt-16 ml-auto mr-4 w-[min(20rem,90%)] rounded-2xl bg-cream p-4 text-cocoa shadow-2xl sm:absolute sm:-bottom-8 sm:-left-6 sm:m-0">
            <div className="flex items-center justify-between text-xs">
              <span className="flex items-center gap-1.5 font-semibold text-[#8A5A12]">
                <CloudOff className="h-4 w-4" /> Offline · 3 bills queued
              </span>
              <span className="text-taupe">Counter 2</span>
            </div>
            <ul className="mt-3 divide-y divide-oat text-sm">
              {queue.map(([no, amt, pay]) => (
                <li key={no} className="flex items-center justify-between py-2">
                  <span className="font-medium">{no}</span>
                  <span className="text-xs text-taupe">{pay}</span>
                  <span className="font-semibold tabular-nums">{amt}</span>
                </li>
              ))}
            </ul>
            <p className="mt-2 flex items-center gap-1.5 rounded-lg bg-leaf-bg px-2.5 py-1.5 text-xs font-medium text-leaf">
              <CheckCircle2 className="h-3.5 w-3.5" /> Will sync once, automatically, when back online
            </p>
          </div>
        </div>
      </div>
    </section>
  )
}
