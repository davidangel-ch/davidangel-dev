# Accountability platform: full case-study discovery

Recorded September 6, 2026. Included in the initial website scope at David's explicit request. Working narrative structure; not published copy or an approved thesis proposal.

## Working title

Turning school accountability data into tutoring decisions.

## Central story

David says he created the accountability product that Papaya now uses commercially. The case study should explain how the product turns assessment data and planning assumptions into scenarios and an actionable tutoring roster, and how he made that process usable.

The full case demonstrates product conception, complex-domain translation, implementation, and interface judgment. The separate scenario-mutation case demonstrates a later decision made under changing requirements and time pressure. Link between them without presenting them as unrelated products or repeating the complete mutation story here.

## Proposed outline

1. **The decision behind the product.** Explain the operational question: which proposed tutoring interventions could help a school reach its accountability target within available resources? Identify the actual users and previous process only as supported by David's account.
2. **What I owned.** Attribute product creation to David's account. Describe specific design and engineering contributions as evidence becomes available. His preference to personally build a future role's critical path is not proof of sole authorship of all existing code.
3. **From assessment data to a tutoring plan.** Show upload validation, school context, current calculations, intervention candidates, constrained selection, scenario comparison, and the output roster.
4. **Designing the decision experience.** Explain automatic selection and evaluation of human-selected rosters, visible targets and constraints, scenario comparisons, and explicit assumptions. Connect each screen to a decision a user needs to make.
5. **The engineering behind a recommendation.** Explain the current deterministic heuristic at an appropriate public level: compare candidate orderings, remove unnecessary selections, and improve a solution through bounded swaps. A technical reader can inspect the reasoning without needing proprietary parameter tables.
6. **Making results traceable.** Explain alignment to the source upload, preserved scenario history, policy context, and deliberate presentation to schools. Link to the separate scenario-mutation case.
7. **What the product enables.** Use the reported operational outcome and only substantiated metrics. Do not turn existing marketing figures into verified results simply by copying them.
8. **The research question next.** State that David plans to develop the operations-research problem into his engineering thesis. The exact question and method remain open.

## Proof visuals to prepare

- A synthetic school example moving from assessment input to scenario comparison and an exportable tutoring plan.
- A carefully annotated interface showing the target, constraints, baseline, recommendation, and reasons for a shortfall. Use a readable subset rather than an entire dense dashboard screenshot.
- A small explanatory selection example showing why a candidate choice changes the resource requirement. Label it illustrative; it is not a benchmark or a validated forecast.

The visual rhythm should alternate product evidence with short explanations of David's decisions. The website should let a visitor inspect the work, not depend on adjectives describing it.

## Thesis boundary

Safe initial status: **Planned engineering thesis**. Safe initial description: **Developing the platform's optimization problem into an operations-research study.**

Do not assign a university approval status, thesis title, advisor, experiment, benchmark result, publication, or completion date that David has not supplied.

Possible directions for later discussion, not accepted commitments:

- Compare the existing heuristic with an exact optimization formulation on controlled datasets.
- Study how allocations behave when attendance or intervention-effect assumptions change.
- Explore explicitly defined competing objectives, such as accountability gains and resource use.

The thesis can gain a dedicated research page once a question and real artifacts exist. Its future progress does not need to block the current product case study.

## Evidence boundaries

- Current projections are conditional on assumptions; no reviewed evidence establishes predictive accuracy.
- The heuristic is not a proof of global optimality or infeasibility.
- Current implementation differs from historical Python/CP-SAT design documents; describe the reviewed source accurately.
- Commercial use and David's authorship are reported by David. The repository review does not independently verify business metrics or educational outcomes.
- The accountability/OR story and future LLM application work are distinct. RAG and tool calling must not be implied to power this platform without implementation evidence.
- Use synthetic examples for publication. The private brief and attached internal documents are research inputs, not automatically public assets.
