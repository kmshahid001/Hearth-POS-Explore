import { useState } from 'react'
import { ArrowRight, Check } from 'lucide-react'
import { photos, Photo } from '../images.jsx'

// Static site: no backend. Wire `onSubmit` to your form service (Formspree, a CRM, or the Billing API) before launch.
export default function Cta() {
  const [sent, setSent] = useState(false)

  return (
    <section id="cta" className="py-20 lg:py-28">
      <div className="mx-auto max-w-6xl px-5">
        <div className="relative grid overflow-hidden rounded-3xl bg-espresso text-cream lg:grid-cols-[1.2fr_1fr]">
          <div className="absolute -right-20 -top-20 h-72 w-72 rounded-full bg-caramel/30 blur-3xl" aria-hidden="true" />
          <div className="absolute -bottom-24 -left-16 h-72 w-72 rounded-full bg-latte/20 blur-3xl" aria-hidden="true" />
          <div className="relative px-8 py-14 sm:px-14 lg:py-20">
            <h2 className="font-display text-3xl font-bold tracking-tight sm:text-4xl">Ready for a calmer rush hour?</h2>
            <p className="mt-4 max-w-xl text-lg text-cream/75">
              Start your 14-day free trial. We'll help you load your menu and get billing on day one.
            </p>
            {sent ? (
              <p className="mt-8 flex w-fit items-center gap-2 rounded-xl bg-cream/10 px-5 py-3 font-medium" role="status">
                <Check className="h-5 w-5 text-caramel" /> Thanks! We'll be in touch within one business day.
              </p>
            ) : (
              <form
                className="mt-8 flex max-w-md flex-col gap-3 sm:flex-row"
                onSubmit={(e) => {
                  e.preventDefault()
                  setSent(true)
                }}
              >
                <label htmlFor="cta-phone" className="sr-only">Phone or email</label>
                <input
                  id="cta-phone"
                  required
                  placeholder="Phone or email"
                  className="min-h-12 flex-1 rounded-xl border border-cream/20 bg-cream px-4 text-cocoa placeholder:text-taupe focus:outline-none focus:ring-2 focus:ring-caramel"
                />
                <button type="submit" className="inline-flex min-h-12 items-center justify-center gap-2 rounded-xl bg-caramel px-6 font-semibold text-cream transition-colors hover:bg-[#a96f40]">
                  Get started <ArrowRight className="h-4 w-4" />
                </button>
              </form>
            )}
            <p className="mt-4 text-sm text-cream/60">No credit card · Free onboarding · Cancel anytime</p>
          </div>
          <div className="relative hidden min-h-80 lg:block">
            <Photo photo={photos.shopOwner} sizes="40vw" />
            <div className="absolute inset-0 bg-gradient-to-r from-espresso via-espresso/20 to-transparent" aria-hidden="true" />
          </div>
        </div>
      </div>
    </section>
  )
}
