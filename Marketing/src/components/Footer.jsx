import { Mail, Phone, MapPin } from 'lucide-react'
import { Logo, APP_URL } from './ui.jsx'

const cols = [
  { title: 'Product', links: [['Features', '#features'], ['Pricing', '#pricing'], ['Product tour', '#tour'], ['Reports', '#reports'], ['Compare', '#compare'], ['Offline mode', '#offline'], ['Live demo', APP_URL]] },
  { title: 'Industries', links: [['Bakery', '#industries'], ['Restaurant', '#industries'], ['Supermarket', '#industries'], ['Online ordering', `${APP_URL}/shop`]] },
  { title: 'Company', links: [['How it works', '#how'], ['FAQ', '#faq'], ['Contact', '#cta'], ['Privacy', '#'], ['Terms', '#']] },
]

export default function Footer() {
  return (
    <footer className="border-t border-oat bg-cream">
      <div className="mx-auto grid max-w-6xl gap-10 px-5 py-14 md:grid-cols-5">
        <div className="md:col-span-2">
          <Logo />
          <p className="mt-4 max-w-xs text-sm text-taupe">
            Fast, offline-ready billing for bakeries, restaurants and supermarkets.
          </p>
          {/* Replace with your real contact details */}
          <ul className="mt-6 space-y-2 text-sm text-taupe">
            <li className="flex items-center gap-2"><Mail className="h-4 w-4" /> hello@hearthpos.example</li>
            <li className="flex items-center gap-2"><Phone className="h-4 w-4" /> +91 00000 00000</li>
            <li className="flex items-center gap-2"><MapPin className="h-4 w-4" /> India</li>
          </ul>
        </div>
        {cols.map((c) => (
          <div key={c.title}>
            <p className="text-sm font-semibold text-cocoa">{c.title}</p>
            <ul className="mt-4 space-y-3 text-sm">
              {c.links.map(([label, href]) => (
                <li key={label}>
                  <a href={href} className="text-taupe transition-colors hover:text-espresso">{label}</a>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
      <div className="border-t border-oat">
        <p className="mx-auto max-w-6xl px-5 py-6 text-xs text-taupe">
          © {new Date().getFullYear()} Hearth POS. All rights reserved.
        </p>
      </div>
    </footer>
  )
}
