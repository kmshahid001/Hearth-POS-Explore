# Hearth POS – marketing site

Static landing page for Hearth POS. React 19 + Vite + Tailwind CSS v4, colours mirrored from the POS app theme.

```powershell
cd Marketing
npm install
npm run dev       # http://localhost:5174
npm run build     # static output in dist/
```

Set `VITE_APP_URL` to the deployed POS URL so "Sign in" / "Try the live demo" link to the real app
(defaults to `http://localhost:5173`).

Before launch, replace the placeholders: prices in `src/components/Pricing.jsx`, contact details in
`src/components/Footer.jsx`, the illustrative stats in `src/components/Industries.jsx`, and hook the
sign-up form in `src/components/Cta.jsx` to a real form service.

Deploy on Vercel as a separate project with **Root Directory = `Marketing`**.
