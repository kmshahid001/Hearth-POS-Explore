import { WifiOff, RefreshCw, KeyRound, Clock } from 'lucide-react'

const stats = [
  { value: '26', label: 'built-in reports' },
  { value: '8', label: 'ways to pay on one bill' },
  { value: '0', label: 'sales lost to Wi-Fi drops' },
  { value: '1 day', label: 'typical setup time' },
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
        <div>
          <dl className="grid grid-cols-2 gap-4">
            {stats.map((s) => (
              <div key={s.label} className="rounded-2xl border border-cream/15 bg-cream/5 p-6">
                <dt className="sr-only">{s.label}</dt>
                <dd>
                  <span className="block font-display text-4xl font-bold text-cream sm:text-5xl">{s.value}</span>
                  <span className="mt-2 block text-sm text-cream/70">{s.label}</span>
                </dd>
              </div>
            ))}
          </dl>
          <div className="mt-4 flex items-center gap-3 rounded-2xl border border-cream/15 bg-cream/5 p-5 text-sm text-cream/80">
            <Clock className="h-5 w-5 shrink-0 text-caramel" />
            Shifts, cash floats, drops, payouts and X/Z reports keep every rupee accounted for.
          </div>
        </div>
      </div>
    </section>
  )
}
