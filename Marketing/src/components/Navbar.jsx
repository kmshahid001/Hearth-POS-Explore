import { useEffect, useState } from 'react'
import { Menu, X } from 'lucide-react'
import { Logo, Button, APP_URL } from './ui.jsx'

const links = [
  { href: '#industries', label: 'Industries' },
  { href: '#features', label: 'Features' },
  { href: '#tour', label: 'Product tour' },
  { href: '#reports', label: 'Reports' },
  { href: '#pricing', label: 'Pricing' },
  { href: '#faq', label: 'FAQ' },
]

export default function Navbar() {
  const [open, setOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <header
      className={`sticky top-0 z-40 transition-all ${scrolled ? 'border-b border-oat bg-milk/90 backdrop-blur' : 'bg-transparent'}`}
    >
      <nav className="mx-auto flex h-16 max-w-6xl items-center justify-between px-5" aria-label="Main">
        <Logo />
        <ul className="hidden items-center gap-8 md:flex">
          {links.map((l) => (
            <li key={l.href}>
              <a href={l.href} className="text-sm font-medium text-taupe transition-colors hover:text-cocoa">
                {l.label}
              </a>
            </li>
          ))}
        </ul>
        <div className="hidden items-center gap-3 md:flex">
          <a href={`${APP_URL}/login`} className="text-sm font-semibold text-cocoa hover:text-espresso">
            Sign in
          </a>
          <Button href="#cta">Start free trial</Button>
        </div>
        <button
          type="button"
          className="grid h-11 w-11 place-items-center rounded-xl text-cocoa hover:bg-latte md:hidden"
          aria-expanded={open}
          aria-controls="mobile-menu"
          aria-label={open ? 'Close menu' : 'Open menu'}
          onClick={() => setOpen((o) => !o)}
        >
          {open ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
        </button>
      </nav>
      {open && (
        <div id="mobile-menu" className="border-t border-oat bg-milk px-5 pb-5 md:hidden">
          <ul className="flex flex-col py-2">
            {links.map((l) => (
              <li key={l.href}>
                <a
                  href={l.href}
                  onClick={() => setOpen(false)}
                  className="block rounded-lg px-2 py-3 text-base font-medium text-cocoa hover:bg-latte"
                >
                  {l.label}
                </a>
              </li>
            ))}
          </ul>
          <Button href="#cta" className="w-full" onClick={() => setOpen(false)}>
            Start free trial
          </Button>
        </div>
      )}
    </header>
  )
}
