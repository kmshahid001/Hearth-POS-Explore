import Navbar from './components/Navbar.jsx'
import Hero from './components/Hero.jsx'
import Industries from './components/Industries.jsx'
import Features from './components/Features.jsx'
import Showcase from './components/Showcase.jsx'
import Offline from './components/Offline.jsx'
import Reports from './components/Reports.jsx'
import Compare from './components/Compare.jsx'
import HowItWorks from './components/HowItWorks.jsx'
import Payments from './components/Payments.jsx'
import Pricing from './components/Pricing.jsx'
import Faq from './components/Faq.jsx'
import Cta from './components/Cta.jsx'
import Footer from './components/Footer.jsx'

export default function App() {
  return (
    <>
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:rounded-lg focus:bg-espresso focus:px-4 focus:py-2 focus:text-cream"
      >
        Skip to content
      </a>
      <Navbar />
      <main id="main">
        <Hero />
        <Industries />
        <Features />
        <Showcase />
        <Offline />
        <Reports />
        <Compare />
        <HowItWorks />
        <Payments />
        <Pricing />
        <Faq />
        <Cta />
      </main>
      <Footer />
    </>
  )
}
