# davidangel.dev

David Angel's product-engineering portfolio. Next.js App Router, React, TypeScript, and plain CSS. The homepage connects to two full case studies.

```bash
npm ci
npm run dev     # http://localhost:3100
npm run build   # type check and static export to out/
```

## Structure

- `app/page.tsx`: homepage, selected work, approach, upcoming work.
- `app/work/accountability/page.tsx`: platform case and planned OR thesis.
- `app/work/scenario-mutations/page.tsx`: focused roster-replacement case.
- `app/components/product-demo.tsx`: a small client component switching between two fixed synthetic scenarios; no production optimizer or API.
- `app/components/site.tsx`: shared navigation, figures, contact, footer.
- `app/globals.css` and `DESIGN.md`: implemented visual system.
- `app/layout.tsx`: metadata and Person structured data.
- `docs/`: source-backed discovery and content decisions; not served as website assets.

## Content boundaries

The interactive example uses illustrative numbers and student labels. It does not forecast actual outcomes or upload information. Current product work is separate from the planned thesis and upcoming AI work. The guard figure is labeled as an illustrative fixture, not a live test run.

Email and LinkedIn actions open their respective destinations. There is no contact form, analytics integration, or message-sending backend.

## Hosting

`next.config.mjs` exports the site to `out/`. Existing Vercel configuration can serve the project; this build also includes a private Sites review configuration in `.openai/hosting.json`. Publishing the private review does not change the public domain's DNS.

Responsive layouts, keyboard navigation, reduced motion, and the scenario controls should be checked when changing the shared visual system.
