import { ArrowRight, Check, WifiOff, ScanBarcode, Play } from 'lucide-react'
import { Button, APP_URL } from './ui.jsx'
import { photos, Photo, img } from '../images.jsx'

const cart = [
  { name: 'Butter Croissant', qty: 4, price: 60 },
  { name: 'Black Forest Cake', qty: 1, price: 850 },
  { name: 'Kaju Katli 250g', qty: 1, price: 320 },
  { name: 'Multigrain Loaf', qty: 1, price: 120 },
]
const tiles = [photos.croissant, photos.cakes, photos.sweets, photos.breads, photos.buns, photos.jalebi]

const inr = (n) => '₹' + n.toLocaleString('en-IN')

function PosCard() {
  const subtotal = cart.reduce((s, i) => s + i.qty * i.price, 0)
  const gst = Math.round(subtotal * 0.05)
  return (
    <div
      className="w-full max-w-[25rem] overflow-hidden rounded-2xl border border-white/60 bg-cream/95 shadow-2xl shadow-cocoa/25 backdrop-blur"
      role="img"
      aria-label="Hearth POS checkout screen with a bakery bill"
    >
      <div className="flex items-center justify-between border-b border-oat px-4 py-2.5">
        <span className="text-xs font-semibold text-cocoa">Counter 1 · Kochi</span>
        <span className="flex items-center gap-1 rounded-full bg-leaf-bg px-2 py-0.5 text-[11px] font-semibold text-leaf">
          <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-leaf" /> Synced
        </span>
      </div>
      <div className="grid grid-cols-[1fr_1.15fr]">
        <div className="border-r border-oat p-3">
          <div className="mb-2.5 flex items-center gap-1.5 rounded-lg border border-oat bg-white px-2 py-1.5 text-[11px] text-taupe">
            <ScanBarcode className="h-3.5 w-3.5" /> Scan…
            <kbd className="ml-auto rounded bg-latte px-1 font-mono text-[9px]">F2</kbd>
          </div>
          <div className="grid grid-cols-2 gap-1.5">
            {tiles.map((src, i) => (
              <img
                key={src}
                src={img(src, 140, 140)}
                alt=""
                loading="eager"
                className={`aspect-square w-full rounded-lg object-cover ${i === 1 ? 'ring-2 ring-espresso ring-offset-1' : ''}`}
              />
            ))}
          </div>
        </div>
        <div className="flex flex-col p-3 text-[11px]">
          <p className="mb-2 font-semibold text-cocoa">Current bill</p>
          <ul className="space-y-1.5">
            {cart.map((i) => (
              <li key={i.name} className="flex justify-between gap-2">
                <span className="truncate text-cocoa"><span className="text-taupe">{i.qty}×</span> {i.name}</span>
                <span className="font-medium tabular-nums">{inr(i.qty * i.price)}</span>
              </li>
            ))}
          </ul>
          <div className="mt-auto space-y-0.5 border-t border-dashed border-oat pt-2">
            <div className="flex justify-between text-taupe"><span>GST 5%</span><span className="tabular-nums">{inr(gst)}</span></div>
            <div className="flex justify-between text-sm font-bold text-cocoa"><span>Total</span><span className="tabular-nums">{inr(subtotal + gst)}</span></div>
          </div>
          <div className="mt-2 rounded-lg bg-espresso py-1.5 text-center text-xs font-semibold text-cream">Pay · F4</div>
        </div>
      </div>
    </div>
  )
}

export default function Hero() {
  return (
    <section id="top" className="relative overflow-hidden">
      <div className="pointer-events-none absolute inset-x-0 top-0 -z-10 h-[38rem] bg-gradient-to-b from-latte/60 to-transparent" aria-hidden="true" />
      <div className="mx-auto grid max-w-6xl items-center gap-12 px-5 pb-16 pt-10 lg:grid-cols-[1fr_1fr] lg:gap-12 lg:pb-20 lg:pt-14">
        <div className="max-w-xl">
          <p className="inline-flex items-center gap-2 rounded-full border border-oat bg-cream px-3 py-1 text-xs font-semibold text-espresso">
            <span className="h-1.5 w-1.5 rounded-full bg-caramel" /> For bakeries, restaurants & supermarkets in India
          </p>
          <h1 className="mt-6 font-display text-[2.6rem] font-bold leading-[1.05] tracking-tight text-cocoa sm:text-6xl lg:text-[3.6rem]">
            Billing that keeps up with your <span className="italic text-caramel">busiest</span> shift.
          </h1>
          <p className="mt-6 text-lg leading-relaxed text-taupe">
            One fast, GST-ready system for the counter, the kitchen and the stockroom — and it keeps billing when the
            internet doesn't.
          </p>
          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <Button href="#cta" className="px-6 py-3.5 text-base shadow-lg shadow-espresso/20">
              Start free trial <ArrowRight className="h-4 w-4" />
            </Button>
            <Button href={APP_URL} variant="secondary" className="px-6 py-3.5 text-base" target="_blank" rel="noopener">
              <Play className="h-4 w-4 fill-current" /> Try the live demo
            </Button>
          </div>
          <ul className="mt-8 flex flex-wrap gap-x-6 gap-y-2 text-sm text-taupe">
            {['No card required', 'Works offline', 'Runs in your browser'].map((t) => (
              <li key={t} className="flex items-center gap-1.5">
                <Check className="h-4 w-4 text-leaf" strokeWidth={3} /> {t}
              </li>
            ))}
          </ul>
        </div>

        {/* Photo with the product floating over it */}
        <div className="relative pb-10 sm:pb-0">
          <div className="relative aspect-[4/5] overflow-hidden rounded-[2rem] shadow-2xl shadow-cocoa/20 sm:aspect-[5/4] lg:aspect-square">
            <Photo photo={photos.bakeryDisplay} eager sizes="(min-width:1024px) 50vw, 100vw" />
            <div className="absolute inset-0 bg-gradient-to-t from-cocoa/55 via-cocoa/5 to-transparent" aria-hidden="true" />
          </div>

          <div className="absolute -bottom-2 left-1/2 w-[92%] -translate-x-1/2 sm:bottom-6 sm:left-auto sm:right-6 sm:w-auto sm:translate-x-0 lg:-left-10 lg:right-auto lg:bottom-8">
            <PosCard />
          </div>

          <div className="absolute right-4 top-4 flex items-center gap-2.5 rounded-2xl bg-cream/95 px-3.5 py-2.5 shadow-xl backdrop-blur sm:right-6 sm:top-6">
            <span className="grid h-9 w-9 place-items-center rounded-xl bg-espresso text-cream"><WifiOff className="h-4 w-4" /></span>
            <div className="text-xs">
              <p className="font-semibold text-cocoa">Internet down?</p>
              <p className="text-taupe">Keep billing. Syncs later.</p>
            </div>
          </div>

        </div>
      </div>

      {/* Honest facts strip — all true of the product today */}
      <div className="border-y border-oat bg-cream">
        <dl className="mx-auto grid max-w-6xl grid-cols-2 divide-oat px-5 sm:grid-cols-4 sm:divide-x">
          {[
            ['26', 'reports built in'],
            ['8', 'ways to pay on one bill'],
            ['3', 'trades in one system'],
            ['GST', 'invoices & tax reports'],
          ].map(([v, l]) => (
            <div key={l} className="flex flex-col items-center py-6 text-center">
              <dt className="order-2 mt-1 text-sm text-taupe">{l}</dt>
              <dd className="order-1 font-display text-3xl font-bold text-cocoa">{v}</dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  )
}
