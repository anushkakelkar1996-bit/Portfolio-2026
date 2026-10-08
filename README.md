# ak-portfolio

Next.js (App Router), TypeScript, Tailwind CSS v4. Deploys to Vercel.

## Run it locally

```bash
npm install
npm run dev
```

Open http://localhost:3000.

## Where things live

- `src/lib/site.ts`: name, role, positioning sentence, nav links.
- `src/content/work.ts`: the three case studies. Each one must have all six
  sections or the build fails.
- `src/content/experiments.ts`: the Play list.
- `src/app/globals.css`: design tokens (palette, roles, type scale,
  spacing, motion) and the hero atmosphere.
- `src/components/Lifecycle.tsx`: the five poppy silhouettes used as the
  case study progress marker.
- `REFERENCE_NOTES.md`: what was measured on the reference site and what
  was changed on purpose.

## Copy rules

No em dashes. None of: leverage, seamless, elevate, robust, delve.
Placeholders look like `[REPLACE: ...]`. Before publishing, search for
`REPLACE` and for the banned words.

## Deploy

Import the repo at vercel.com. No configuration needed.
