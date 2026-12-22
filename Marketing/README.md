# Hearth POS – marketing site

Static landing page for Hearth POS. React 19 + Vite + Tailwind CSS v4, colours mirrored from the POS app theme.

```powershell
cd Marketing
npm install
npm run dev       # http://localhost:5174
npm run build     # static output in dist/
```

"Sign in" and "Try the live demo" link to the POS app at `/app` on the same domain
(`http://localhost:5173/app` in development). Set `VITE_APP_URL` only if the app is hosted elsewhere.

Before launch, replace the placeholders: contact details in
`src/components/Footer.jsx`, and hook the
sign-up form in `src/components/Cta.jsx` to a real form service.

Deployed with the POS app as one Vercel project using Services (see the root `vercel.json`):
the marketing site is served at `/`, the POS app at `/app`, and `/api` is proxied to the API on Render.
Import the repository with the Root Directory left at the repo root.
