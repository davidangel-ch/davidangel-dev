# Website discovery

Started September 5, 2026; updated September 6. Status: three interview rounds answered; initial scope and role positioning settled; visual direction in progress. This is a working record, not approved website copy or an implementation specification.

## Direction stated by David

- Near term: use davidangel.dev to help secure a well-paid role at a US company and grow in AI engineering.
- Longer term: become a recognized voice in Latin America for AI Product Engineering with a strong UI/UX and customer-experience focus.
- The website should demonstrate distinctive visual taste and product judgment.
- Build a public body of work through the accountability/operations-research project, angelstack's evolving UI/UX workflow, and selected Papaya work.
- Develop an engineering thesis around the accountability product or its operations-research problem in personal time.
- Develop applied AI experience through useful Papaya product work.
- Begin publishing through written work and annotated product demonstrations. David is open to showing himself; his initial hesitation reflects unfamiliarity and confidence, not a firm privacy boundary. No camera appearance is required for the initial site.
- Begin with a documented discovery interview using grill-with-docs.

The attached job-search brief is background material. Its embedded action lists do not authorize applications, profile edits, employer communications, or publication.

## Evidence reviewed

Sources: the supplied job-search brief; the current website source; the accountability project's documentation, services, interface components, and test definitions; angelstack's source and documentation; the existing task titled "Plan Student Portal test model"; the supplied 21-page account-roster lifecycle report dated August 21; and the "Sold Basis, Live Roster" HTML proposal dated September 1. The PDF's text was read and key diagrams were visually inspected. Browser security blocked opening the local HTML; it was reviewed as source, without executing it.

Code inspection confirms implementation exists. It does not independently verify deployment, commercial results, authorship, or measured user outcomes. Those distinctions must survive into case-study copy.

| Project | Evidence available | What remains to establish |
| --- | --- | --- |
| Accountability platform | Implemented assessment-data processing, assumption-based scenarios, heuristic tutoring selection, comparisons, exports, and replanning when enrollment changes. David reports that the product is in commercial use. | David's individual contribution, the best product-decision story, publishable demonstrations, and substantiated outcome metrics. No reviewed evidence establishes a trained predictive model, forecast accuracy, or globally optimal selection. |
| angelstack | Eight skill packs, two commands, installers, CI, design checks/templates, and a mutation harness for testing whether guards detect known failure cases. | The complete UI/UX workflow is an intended evolution. Check coverage varies; avoid claiming every pack already has a runnable check or every design check runs in CI. |
| Student Portal / SFT / ILP | A documented plan and local interactive prototype. The plan connects approved enrollment, assessment readiness, adaptive question blocks, learning plans, and academic exception review. | The first release explicitly uses rules and an approved question bank. Production LLM generation, retrieval, vector search, and tool calling are not established by this plan. The useful first AI feature remains a separate decision. |
| Current website | A concise Next.js site with selected-work summaries and an explanation of verification in AI-assisted development. | It currently emphasizes operations and debugging. There are no substantial visual case studies demonstrating David's interface judgment. Its "AI-powered" wording needs alignment with the precise evidence for each project. |

## Working positioning hypothesis

David's strongest demonstrated combination is product ownership, translation of complex operational problems into usable workflows, and full-stack delivery with AI-assisted engineering practices. His desired emphasis is interface craft and applied AI product development. He has confirmed that the primary audience is US founders and hiring leads considering him for product engineering.

He wants to lead user discovery, establish the design system and screens, and guide technical implementation through to the delivered customer experience. He would create the software design document and technical plan collaboratively with engineers, define epics/user stories, and distribute epics across engineering. He would delegate backlog refinement and blocked-ticket coordination while retaining weekly demos and ownership of experience quality. He has confirmed that he wants to personally build, debug, and improve the critical path or flagship product feature. This describes his desired responsibility; it does not retroactively establish sole authorship of every earlier feature.

A possible description is: "A product engineer who leads discovery, designs the experience, and stays accountable for what ships." This is a positioning hypothesis, not an accepted title or homepage headline.

Three possible evidence threads are already visible:

1. Accountability: explain the decision a user needs to make, then show how the product supports it.
2. angelstack: show how product expectations become repeatable engineering checks, including checks tested against failure cases.
3. Student Portal: show the reasoning behind an end-to-end learning workflow, including missing evidence, content readiness, and plans needing human review. Label the prototype and future AI work by their actual stage.

## Interview decision tree

### Round 1: answers and unresolved evidence

1. **Priority audience — confirmed:** US founders and hiring leads considering David for product engineering. Practitioner readership is a longer-term goal.
2. **Desired work — resolved through rounds 2 and 3:** own customer-facing products from discovery through design and implementation; retain technical planning and weekly demos, delegate backlog refinement and blocked-ticket coordination, and personally build/debug/improve the critical path or flagship feature.
3. **Taste — reference principles established:** Airbnb's guided onboarding and coherent product visuals; Uber's substantial controls, imagery, layout, and premium feel; Supabase's approachable treatment of technical information and useful density; Apple's polish. David dislikes the clutter he experiences in HubSpot/Salesforce, decorative colored-border cards, and excessive animation. He welcomes deliberate transitions. These are David's perceptions, not independent audits of those products.
4. **Product judgment — concrete story supplied in round 2:** the scenario-mutation workflow followed an ambiguous data-change request. See the case-study discovery record below.

### Working interpretation of visual taste

The recurring preference is for clear guidance, strong hierarchy, substantial controls, deliberate color and imagery, and useful information density. Motion should explain a transition or create a considered moment, without repeatedly interrupting reading or navigation. These are design principles inferred from David's references; no palette, typeface, layout, or animation has been selected.

### Round 2: answers

1. **Concrete product decision:** stakeholders asked to fix changed data. A power user explained that the earlier dataset had anonymized names and no supplied primary keys, and the later dataset contained a different population. David designed the scenario-mutation userflow and reports implementing the solution with Claude. He reports that sales/post-sales could then show revised student lists to schools. He considers this a deliberate short-term solution.
2. **Engineering and leadership balance:** collaborative software design and technical planning, epics and stories, engineering ownership of epics. David retains weekly demos; delegates backlog refinement and blocked-ticket follow-up. Round 3 adds personal implementation of the critical path or flagship feature.
3. **Design fidelity and revision — resolved:** open to better solutions while preserving the valuable parts of the user experience. Do not portray David as insisting on his first design regardless of evidence.
4. **Public presence — resolved for initial scope:** open to appearing publicly over time; begin with writing and annotated product work. Avoid diagnosing his hesitation or turning camera confidence into a launch requirement.

### Case-study discovery

See [Accountability platform](case-studies/accountability-platform-discovery.md) for the full product and planned thesis story, and [Scenario mutations](case-studies/scenario-mutations-discovery.md) for the focused problem, personal contribution, implementation evidence, trade-off, and provisional narrative. Both are included in the initial site; the full product is the lead case and mutations remain a distinct linked case.

Keep three separate bodies of evidence distinct:

- **Implemented scenario replacement:** the current mutation workflow creates a new scenario from a replacement upload, retains the old scenario, offers target/resource strategies, and separates creating results from presenting them to a school. Incremental Update is disabled. It does not infer identity between anonymous datasets.
- **Account-roster governance report:** describes the downstream account-wide proposing/live cycle, School confirmation, Papaya review, funded publication, history, and provisioning boundaries. Its implementation claims are dated and do not independently establish deployment today.
- **Sold Basis, Live Roster proposal:** describes immutable commercial history and evolving live revisions. Its audience switch and anchors are interactive document controls; it is not an executable roster editor or evidence that all proposed behaviors shipped.

### Round 3: answers

1. **Direct engineering responsibility — confirmed:** identify the critical path or flagship feature and personally build, debug, and improve it.
2. **Primary visitor action — confirmed:** email David or contact him through LinkedIn about a product-engineering opportunity.
3. **Editorial voice and language — accepted recommendation:** English first, direct, warm, and opinionated; use concrete observations to support confidence.
4. **Initial proof and scope — accepted with addition:** distinctive homepage, a developed scenario-mutation case, angelstack, clear contact routes, synthetic public demonstrations, and future AI work labeled by stage. Also include the full accountability-platform case study and its connection to David's planned engineering thesis.

### Current frontier

David accepted the recommendation to use a fresh visual direction and explicitly requested implementation. The first build uses a near-white/forest-green system, editorial typography, substantial product examples, and restrained motion. The initial scope is implemented.

See [Website brief](website-brief.md) for the proposed hierarchy, case-study structure, interaction requirements, and first-release scope. The implemented visual system is recorded in [DESIGN.md](../DESIGN.md).

### Later branches

- Audience and desired work -> role positioning, primary visitor action, success criterion, depth of technical material, English/Spanish priorities.
- Product story -> personal contribution, outcome evidence, case-study structure, and material suitable for public demonstration.
- Taste references -> visual direction, typography, composition, motion, interaction detail, and accessibility constraints.
- Publication preferences -> face/voice boundaries, written and recorded formats, and sustainable publishing cadence.
- AI ambition -> a concrete user problem where retrieval or tool use adds value, evaluation evidence, and the boundary between shipped work and experiments.
- Settled positioning and content -> site scope, navigation, design brief, and implementation.

## Decision record

The primary audience, ownership model including direct critical-path engineering, delegation preferences, openness to revising designs, public presence, voice/language, contact routes, and initial content scope are confirmed. The full accountability platform and scenario mutations are distinct case studies. Visual references and dislikes are recorded; the first visual implementation is complete. The existing Next.js stack is retained with static export and a private Sites review configuration. Further evidence and content revisions can evolve from this version.

Keep sensitive employment details, student information, customer identities, and confidential commercial figures out of public-facing artifacts. Treat unverified figures in existing materials as claims to investigate, not copy to reuse automatically.
