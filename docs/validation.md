# First-build validation — September 6, 2026

- Next.js 15.5.22 production build and TypeScript validation passed without warnings. All three pages and the missing-page fallback were statically exported.
- Browser checks covered desktop, 390px, and 320px layouts. No page overflow remained; the roster table and workflow figures were checked for internal clipping.
- Mouse and keyboard activation both switched the fixed scenarios correctly: target 75 / 168 hours / 12 pairs; resource 72 / 132 hours / 10 pairs. Pressed states and explanatory text updated.
- Keyboard focus was visible, and Tab reached the case navigation.
- Internal links and fragment destinations were verified against the export. Both case studies, related links, and the missing-page return path worked in the browser.
- Each page has one H1 with no skipped heading levels.
- Main text, muted text, accent text, dark-panel text, and demo secondary text pass 4.5:1 contrast.
- Reduced-motion rules were checked in source; OS-level reduced-motion emulation was not performed.
- Contact destinations were inspected without sending a message.
- No PDF, Markdown source document, CSV, or spreadsheet is included in the exported assets.

Limits: synthetic data and static guard examples explain the work; they do not run Papaya's production optimizer or angelstack's test suite. No end-to-end hiring conversion, assistive-technology audit, or cross-browser device lab was claimed.
