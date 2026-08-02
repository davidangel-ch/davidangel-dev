# davidangel.dev

Personal site. Next.js App Router, no CSS framework, no client-side JavaScript beyond what Next ships.

```bash
npm install
npm run dev     # http://localhost:3100
npm run build   # static export check
```

## Structure

- `app/layout.tsx` — metadata, and the `Person` JSON-LD schema that ties GitHub, LinkedIn and this domain into one entity for search. `name` is the legal name so it matches the résumé; `alternateName` is the brand.
- `app/page.tsx` — the whole page. Work items are a plain array at the top; edit that to change content.
- `app/globals.css` — design tokens as CSS custom properties, light and dark via `prefers-color-scheme`.

## Deploying

Vercel, from the GitHub repo. Add `davidangel.dev` as a custom domain in project settings, then point the registrar's nameservers or an A/CNAME record at Vercel.

Keep `jobTitle` in the schema identical to the LinkedIn headline — mismatched titles stall entity resolution.
