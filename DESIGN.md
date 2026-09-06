# davidangel.dev design system

Implemented September 6, 2026, after David accepted a fresh direction and the website brief.

## Intent and visual character

US founders and hiring leads should see evidence of David's product judgment and engineering contribution, then contact him by email or LinkedIn. Product work occupies the largest visual surfaces. Two case studies provide the technical depth.

- **Type:** Arial provides direct, neutral reading and large, tightly tracked headlines. Georgia italic adds a human, considered accent to a few meaningful phrases. Monospace is limited to annotations and technical examples. System fonts keep the first render independent of font downloads.
- **Color:** near-white and forest green suggest calm, careful work. Green emphasizes an idea or an action; it is not a decorative outline around every item. Dark green provides one strong change of pace in the approach section.
- **Space:** a 1200px maximum canvas allows substantial product figures; a 680px prose measure keeps case studies readable. Unequal hierarchy leads with the flagship product instead of a uniform project grid.
- **Finish:** flat surfaces, neutral rules, 16px figure corners, and one subdued shadow around the product reconstruction. No gradients, ornamental borders, scroll reveals, autoplay, or ambient animation.

## Colors

| CSS token | Value | Purpose |
| --- | --- | --- |
| --bg | #fafbf9 | Quiet reading surface |
| --surface | #ffffff | Product demonstration interior |
| --ink | #202823 | Main text and primary button |
| --muted | #626a63 | Readable secondary prose |
| --line | #dce1db | Grouping and section rules |
| --accent | #285c45 | Brand emphasis and focus outline |
| --accent-hover | #173f2c | Darker interaction emphasis |
| --soft | #e8eee7 | Flagship product and callout surface |
| --soft-blue | #e9eef1 | Scenario-replacement illustration |
| --dark | #202c25 | Approach and guard surfaces |
| --dark-muted | #bcc9bf | Supporting text on dark surfaces |

Only a deliberately authored light scheme is supported. The dark approach panel is a section treatment, not a theme.

## Type and spacing

- Desktop hero: fluid 56–88px; mobile 48–70px. Case hero: fluid 45–76px.
- Project titles: 30–40px. Article headings: 34px. Article prose: 17px / 1.85.
- Body: 16px / 1.6; supporting prose 15–17px. Small annotations never below 12px.
- Interactive buttons use at least 14px type and 44px height. Main contact button: 50px height.
- Desktop gutters: 48px; tablet: 32px; mobile: 20px.
- Main section spacing: 88–104px desktop, 44–64px mobile. Internal grouping uses 8, 12, 16, 24, 32px increments.
- Cards/figures: 16px radius; controls: 8px. Embedded product UI uses tighter 4–10px corners to retain useful density.
- Responsive breakpoints: 1050px and 760px. Side navigation disappears when it competes with product content; real case navigation becomes an inline list.

## Components and behavior

- Header: compact identity and three links; all pages provide a skip link to main content.
- Hero: claim, short explanation, location, and direct link to evidence. No portrait is required.
- Lead work: large product reconstruction, synthetic-data caption, and descriptive case-study link.
- Product example: two native toggle buttons with aria-pressed. Fixed values update immediately; the explanation announces the new strategy using aria-live. It is not connected to Papaya or an optimizer.
- Secondary work: scenario diagram and illustrative guard fixture, followed by explanatory copy. Static labels do not behave as links.
- Case study: one H1, section H2s, contribution facts, readable narrative, limitations, related case, and contact.
- Contact: email button, visible email address, LinkedIn alternative. External destinations never imply a message was sent.

## Accessibility and states

- Native links/buttons, visible 3px focus outlines, immediate pressed feedback, hover underlines.
- 150ms link/control transitions; 180ms graph-bar update. Reduced motion removes smooth scrolling and transitions. Content never depends on animation.
- Figures contain readable text. Bars duplicate their values as text and their geometry is hidden from assistive technology.
- Static content renders without fetching data. No artificial loading, empty, or network-error states.
- The example defaults to a server-rendered target strategy; a noscript note explains the alternative. Loaded static content remains readable if connectivity drops; full offline navigation is not promised.
- Unknown routes offer a way back to work.
- No real student data, invented commercial metrics, or confidential attachments ship in the page bundle.

## Voice and claim boundaries

English first, warm, clear, and specific. First-person claims describe supported contributions. The commercial product, illustrative demo, open-source project, planned thesis, and upcoming AI work are explicitly distinguished. Explain projected results as conditional and the current optimizer as heuristic. No claim of completed research, production RAG, or globally optimal solutions.
