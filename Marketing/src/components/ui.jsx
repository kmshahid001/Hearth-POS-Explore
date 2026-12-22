// Shared building blocks for the marketing page.
// The POS app lives at /app on the same Vercel project (see the root vercel.json).
// Set VITE_APP_URL only if the app is hosted somewhere else.
export const APP_URL = import.meta.env.VITE_APP_URL || (import.meta.env.DEV ? 'http://localhost:5173/app' : '/app')

export function Logo({ light = false }) {
  return (
    <a href="#top" className="flex items-center gap-2.5" aria-label="Hearth POS home">
      <span
        className={`grid h-9 w-9 place-items-center rounded-xl ${light ? 'bg-cream text-espresso' : 'bg-espresso text-cream'}`}
      >
        <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <path d="M12 3c1.5 2.5 4 4 4 7.5a4 4 0 0 1-8 0C8 8.5 10 7 12 3Z" />
          <path d="M4 21h16" />
          <path d="M6 17h12" />
        </svg>
      </span>
      <span className={`font-display text-xl font-bold tracking-tight ${light ? 'text-cream' : 'text-cocoa'}`}>
        Hearth<span className="text-caramel"> POS</span>
      </span>
    </a>
  )
}

export function Button({ href, variant = 'primary', className = '', children, ...rest }) {
  const base =
    'inline-flex min-h-11 items-center justify-center gap-2 rounded-xl px-5 py-2.5 text-sm font-semibold transition-colors'
  const styles = {
    primary: 'bg-espresso text-cream shadow-sm hover:bg-espresso-dark',
    secondary: 'border border-oat bg-cream text-cocoa hover:bg-latte',
    light: 'bg-cream text-espresso hover:bg-latte',
    ghostLight: 'border border-cream/30 text-cream hover:bg-cream/10',
  }
  return (
    <a href={href} className={`${base} ${styles[variant]} ${className}`} {...rest}>
      {children}
    </a>
  )
}

export function SectionHeading({ eyebrow, title, children, center = true }) {
  return (
    <div className={`max-w-2xl ${center ? 'mx-auto text-center' : ''}`}>
      {eyebrow && (
        <p className="text-sm font-semibold uppercase tracking-widest text-caramel">{eyebrow}</p>
      )}
      <h2 className="mt-3 font-display text-3xl font-bold tracking-tight text-cocoa sm:text-4xl">{title}</h2>
      {children && <p className="mt-4 text-lg leading-relaxed text-taupe">{children}</p>}
    </div>
  )
}
