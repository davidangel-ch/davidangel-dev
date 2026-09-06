# Website brief

September 6, 2026. Content scope accepted through the discovery interview. Layout below is a design proposal, not an implemented page. Read with `DESIGN.md` and `website-discovery.md`.

## Intent brief

- **User:** US founders and hiring leads considering David for product engineering.
- **Primary action:** contact David about an opportunity through email, with LinkedIn as an alternative.
- **Secondary actions:** inspect the full accountability case, read the focused scenario-mutation case, and explore angelstack.
- **Context:** support a quick first visit from a shared link and a deeper case-study read. Both mobile and desktop must work; a particular device distribution has not been measured.
- **Worst case:** the visitor cannot identify David's contribution or confuses planned AI/research work with delivered work; private source material is mistaken for a publishable portfolio asset.
- **Success criterion:** a visitor can explain what David owns, identify one concrete product decision and engineering contribution, and find either contact route. Actual opportunity volume is measured after launch, not promised by the design.

## Positioning

David wants to lead discovery and the user experience, plan implementation with engineers, and personally build, debug, and improve the critical path or flagship feature. He retains weekly demos and experience quality while delegating backlog refinement and blocked-ticket coordination.

Working introduction, for later copy review:

> I lead products from user discovery to the experience people use, and build the critical features myself.

The work will establish what David has already done. The introduction must not imply that every project was a solo build or that all future AI capabilities already exist.

## Design rationale

- Lead with the full accountability platform because it supports both a substantial product story and the longer-term operations-research direction David explicitly wants to showcase.
- Give scenario mutations their own page and a clear link from the full case. A visitor can choose the full system story or inspect one concrete decision without reading the same story twice.
- Present angelstack as inspectable supporting work in AI-assisted engineering. Put upcoming LLM work in a clearly labeled small section until it has comparable evidence.
- Make contact consistently easy, while reserving the largest visual area for the product evidence that makes a conversation worthwhile.
- Use strong project composition, typography, and annotation to express taste. Keep animation secondary to reading and navigation.

## Initial information architecture

| Page or section | Purpose | Content |
| --- | --- | --- |
| Home | Establish fit and invite inspection/contact | Introduction, lead product case, focused mutation case, angelstack, working approach, upcoming work, contact. |
| Accountability case study | Explain the full product and its engineering | Problem, users, contribution, end-to-end flow, interface decisions, heuristic, traceability, evidence, planned thesis. |
| Scenario-mutation case study | Show one decision under changing requirements | Ambiguous request, power-user finding, replacement flow, trade-off, contribution, reported result. |
| angelstack project section | Show public engineering artifacts | What exists, one check/fixture example, limits, repository link. A separate page is optional if the content warrants it. |
| Planned work section | Make the direction visible | Planned OR thesis and upcoming applied-AI work, each labeled by stage. |
| Contact section | Convert interest into a conversation | Visible email and LinkedIn link, plus concise role context. |

Proposed URLs: `/`, `/work/accountability`, `/work/scenario-mutations`. Keep angelstack as a home section with its repository link initially. Do not create an empty writing index or thesis page merely to fill navigation.

## Homepage wireframe

This wireframe communicates hierarchy, not a final visual style.

```text
David Angel                 Work   How I work   Contact

Product engineering, with ownership of the experience
Short first-person introduction
Lima, Peru                 [Email David]  LinkedIn

SELECTED WORK

Accountability platform                         Lead case
Turning school data into tutoring decisions
Large, readable product figure using synthetic data
Short account of the problem and David's contribution
Read the accountability case study ->

When the student roster changed                 Focused case
Replacement flow figure + the decision it made possible
Read the scenario-mutation case study ->

angelstack                                     Open source
One concrete guard and its deliberately failing fixture
Explore angelstack ->

HOW I WORK
Discover the need / Shape the experience / Build the critical path
Short explanation grounded in the two cases

WHAT I AM DEVELOPING NEXT
Planned engineering thesis / Upcoming AI product work

Discuss a product engineering opportunity
[Email David]     Contact me on LinkedIn
```

The contact action repeats in distant sections, without filling the viewport with competing buttons. Project-reading links are secondary actions. On mobile, figures follow their introduction; captions and interpretation stay adjacent.

## Case-study structure

Use one shared article structure: clear title and stage, concise contribution statement, problem, product evidence, decisions, engineering, outcome, limitations/next step, related work, contact. Keep the full product and focused case editorially distinct.

For the full platform, the thesis appears after the implemented product and its limitations. Initial wording: **Planned engineering thesis**. No academic completion or research result is implied.

## Component specification

- **Site header:** identity plus three anchor destinations. Current-page/section treatment is visible where appropriate; focus must remain legible in either supported mode.
- **Introduction:** one core statement, one supporting paragraph, location, and two contact routes. Technology names support the story rather than overwhelming it.
- **Lead project:** a prominent product figure, plain title, short problem/contribution statement, and descriptive case-study link. Use native links for navigation.
- **Focused project:** same hierarchy at a smaller scale, preserving its relationship to the platform case.
- **Evidence figure:** synthetic data label, caption explaining the decision shown, and a meaningful text alternative. Include readable textual conclusions when a complex diagram would otherwise require zooming.
- **Stage label:** product, open source, prototype, upcoming work, or planned thesis. Text carries meaning independently of color.
- **Case-study article:** semantic headings, narrow reading column, larger figures where needed, related-case link. Avoid hiding essential context behind hover or animation.
- **Contact block:** email address remains selectable and visible alongside `mailto:`. LinkedIn opens the existing profile. Neither route claims to have sent a message.

Visual treatment follows `DESIGN.md`. The implemented palette, typography, control sizing, and motion tokens are recorded there.

## Required states

- **Initial/loading:** text and navigation render without waiting for large media; reserve figure space to prevent layout shift.
- **Empty:** omit unpublished sections rather than showing placeholder case studies or fabricated writing.
- **Partial:** if a figure fails, retain its caption, alternative text, and the surrounding decision explanation.
- **Error:** unknown routes offer a clear route back to the work. Any optional interactive example must retain a readable fallback.
- **Success:** pages and links lead to the stated destination; do not invent confirmation that an external email or LinkedIn message was sent.
- **Offline:** loaded static content should remain usable where the browser permits; do not claim full offline capability without implementing it. Contact details remain available as text on the loaded page.
- **Interaction:** hover, visible keyboard focus, and active states are specified for links; no essential content requires hover. Do not add disabled or loading button states to plain external links without a real operation behind them.
- **Reduced motion:** all content remains visible and navigable, with no animation required to reveal work.

## Accessibility callouts

- One descriptive H1 per page; proper heading order, landmarks, and a skip link.
- Descriptive link names distinguish the two cases and contact destinations.
- Legible focus and measured text/control contrast in every supported color mode.
- Comfortable touch targets and spacing, with reflow at narrow widths and enlarged text.
- Captions explain what a product image proves; charts/diagrams have a concise text equivalent.
- Controls inside any later live demonstration use authentic button semantics and accessible state announcements.
- Any later video is user-initiated, captioned, and supported by a written version.

## Remaining decisions

The user accepted a fresh visual direction and asked to build. The thesis research question and quantitative evidence can evolve independently of the implemented page structure. Both case studies distinguish implemented behavior, limitations, and upcoming work.

## Completion boundary

The first implementation includes the homepage, both case studies, an interactive synthetic product example, angelstack, forthcoming AI and thesis sections, contact routes, and a custom missing-page state. The website keeps the existing Next.js stack and exports static assets for hosting. Source attachments and real student data are not copied into public assets.
