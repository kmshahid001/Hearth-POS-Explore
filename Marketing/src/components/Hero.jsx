import { ArrowRight, Check, WifiOff, ScanBarcode, Sparkles } from 'lucide-react'
import { Button, APP_URL } from './ui.jsx'

const cart = [
  { name: 'Butter Croissant', qty: 4, price: 60 },
  { name: 'Black Forest Cake 1kg', qty: 1, price: 850 },
  { name: 'Masala Chai', qty: 2, price: 40 },
  { name: 'Multigrain Loaf', qty: 1, price: 120 },
]

const inr = (n) => '₹' + n.toLocaleString('en-IN')

function PosMockup() {
  const subtotal = cart.reduce((s, i) => s + i.qty * i.price, 0)
  const gst = Math.round(subtotal * 0.05)
  return (
    <div className="relative">
      <div className="absolute -inset-6 -z-10 rounded-[2.5rem] bg-gradient-to-br from-latte via-oat to-caramel/30 blur-2xl" aria-hidden="true" />
      <div className="overflow-hidden rounded-2xl border border-oat bg-cream shadow-2xl shadow-cocoa/15" role="img" aria-label="Preview of the Hearth POS checkout screen">
        {/* window chrome */}
        <div className="flex items-center justify-between border-b border-oat bg-milk px-4 py-2.5">
          <div className="flex gap-1.5" aria-hidden="true">
            <span className="h-2.5 w-2.5 rounded-full bg-oat" />
            <span className="h-2.5 w-2.5 rounded-full bg-oat" />
            <span className="h-2.5 w-2.5 rounded-full bg-oat" />
          </div>
          <span className="text-xs font-medium text-taupe">Counter 1 · Kochi Branch</span>
          <span className="flex items-center gap-1 rounded-full bg-leaf-bg px-2 py-0.5 text-[11px] font-semibold text-leaf">
            <span className="h-1.5 w-1.5 rounded-full bg-leaf" /> Synced
          </span>
        </div>
        <div className="grid grid-cols-5">
          {/* product grid */}
          <div className="col-span-3 border-r border-oat p-4">
            <div className="mb-3 flex items-center gap-2 rounded-lg border border-oat bg-white px-3 py-2 text-xs text-taupe">
              <ScanBarcode className="h-4 w-4" /> Scan or search… <kbd className="ml-auto rounded bg-latte px-1.5 font-mono text-[10px]">F2</kbd>
            </div>
            <div className="grid grid-cols-3 gap-2">
              {['🥐', '🎂', '🍞', '☕', '🍪', '🧁', '🥪', '🍩', '🥧'].map((e, i) => (
                <div key={i} className={`grid aspect-square place-items-center rounded-lg text-2xl ${i === 1 ? 'bg-espresso/10 ring-2 ring-espresso' : 'bg-latte/70'}`}>
                  <span aria-hidden="true">{e}</span>
                </div>
              ))}
            </div>
          </div>
          {/* cart */}
          <div className="col-span-2 flex flex-col p-4 text-xs">
            <p className="mb-2 font-semibold text-cocoa">Current bill</p>
            <ul className="space-y-2">
              {cart.map((i) => (
                <li key={i.name} className="flex justify-between gap-2">
                  <span className="truncate text-cocoa">
                    <span className="text-taupe">{i.qty}×</span> {i.name}
                  </span>
                  <span className="font-medium tabular-nums">{inr(i.qty * i.price)}</span>
                </li>
              ))}
            </ul>
            <div className="mt-auto space-y-1 border-t border-dashed border-oat pt-3">
              <div className="flex justify-between text-taupe"><span>Subtotal</span><span className="tabular-nums">{inr(subtotal)}</span></div>
              <div className="flex justify-between text-taupe"><span>GST 5%</span><span className="tabular-nums">{inr(gst)}</span></div>
              <div className="flex justify-between text-sm font-bold text-cocoa"><span>Total</span><span className="tabular-nums">{inr(subtotal + gst)}</span></div>
            </div>
            <div className="mt-3 rounded-lg bg-espresso py-2 text-center text-sm font-semibold text-cream">Pay · F4</div>
          </div>
        </div>
      </div>
      {/* floating badges */}
      <div className="absolute -bottom-5 -left-4 hidden items-center gap-2 rounded-xl border border-oat bg-cream px-3 py-2 shadow-lg sm:flex">
        <span className="grid h-8 w-8 place-items-center rounded-lg bg-latte text-espresso"><WifiOff className="h-4 w-4" /></span>
        <div className="text-xs">
          <p className="font-semibold text-cocoa">Internet down?</p>
          <p className="text-taupe">Keep billing. We sync later.</p>
        </div>
      </div>
    </div>
  )
}

export default function Hero() {
  return (
    <section id="top" className="relative overflow-hidden">
      <div className="mx-auto grid max-w-6xl items-center gap-14 px-5 pb-20 pt-12 lg:grid-cols-2 lg:pb-28 lg:pt-20">
        <div>
          <p className="inline-flex items-center gap-2 rounded-full border border-oat bg-cream px-3 py-1 text-xs font-semibold text-espresso">
            <Sparkles className="h-3.5 w-3.5 text-caramel" /> Made for Indian food & retail businesses
          </p>
          <h1 className="mt-6 font-display text-4xl font-bold leading-[1.1] tracking-tight text-cocoa sm:text-5xl lg:text-6xl">
            Billing that keeps up with your <span className="text-caramel italic">busiest</span> shift.
          </h1>
          <p className="mt-6 max-w-xl text-lg leading-relaxed text-taupe">
            Hearth POS is one fast, GST-ready system for bakeries, restaurants and supermarkets — checkout, kitchen,
            inventory, production and 26 reports. It even works when the internet doesn't.
          </p>
          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <Button href="#cta" className="px-6 py-3 text-base">
              Start 14-day free trial <ArrowRight className="h-4 w-4" />
            </Button>
            <Button href={APP_URL} variant="secondary" className="px-6 py-3 text-base" target="_blank" rel="noopener">
              Try the live demo
            </Button>
          </div>
          <ul className="mt-8 flex flex-wrap gap-x-6 gap-y-2 text-sm text-taupe">
            {['No card required', 'Works offline', 'Set up in a day'].map((t) => (
              <li key={t} className="flex items-center gap-1.5">
                <Check className="h-4 w-4 text-leaf" /> {t}
              </li>
            ))}
          </ul>
        </div>
        <PosMockup />
      </div>
    </section>
  )
}
