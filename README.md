# Portfolio site — starter

Next.js + TypeScript + Tailwind. Design system per the frontend-design
brief: neutral stone paper, forest-teal signal accent, Fraunces display /
Inter body / IBM Plex Mono utility.

## Run it locally

```bash
npm install
npm run dev
```

Open http://localhost:3000.

## Structure

- `src/app/page.tsx` — homepage. Replace the positioning sentence and the
  project list (`src/data/projects.ts`) with your real three.
- `src/app/work/gofundme/page.tsx` — a fully wired example case study.
  Duplicate this file per real project and fill in every `[bracketed]`
  placeholder. Nothing in it is real data.
- `src/components/CaseStudyTemplate.tsx` — the reusable shell (hero, meta
  row, sticky side nav). Keep this identical across all case studies.
- `src/components/CaseStudySection.tsx` — the numbered section wrapper,
  matching the six-part structure from the project brief (Setup, Real
  Problem, Constraints, Decision Points, Outcome, Reflection).
- `src/components/FramedImage.tsx` — the grey-framed image treatment, the
  site's recurring visual signature.
- `src/app/about/page.tsx` and `src/app/ai-process/page.tsx` — fill in
  directly.

## Deploy

1. Push this to a GitHub repo.
2. Go to vercel.com, import the repo. No config needed, it detects
   Next.js automatically.
3. Once live on the `*.vercel.app` subdomain and you're happy with it,
   buy a domain (Cloudflare Registrar or Namecheap) and add it under the
   Vercel project's Domains settings. Vercel gives you the DNS records to
   add back at the registrar.

## Notes

- Google Fonts (Fraunces, Inter, IBM Plex Mono) load at build time via
  `next/font/google`. This requires network access to fonts.googleapis.com,
  which works fine locally and on Vercel.
- Replace `public/placeholder-artifact.svg` references with real
  screenshots as you build out each case study.
