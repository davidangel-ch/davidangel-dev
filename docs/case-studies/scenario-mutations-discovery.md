# Scenario mutations: case-study discovery

Recorded September 6, 2026. Working evidence record and narrative draft; not published website copy.

## The problem David encountered

The request was simply that the data had changed and needed fixing. David reports learning from a power user that the first school dataset had anonymized names and lacked supplied primary keys; the later dataset contained a different set of students.

The practical task was to help sales and post-sales produce a revised tutoring proposal from the replacement population. Treating that as a simple correction would miss the need to preserve the earlier scenario and make the consequences of a new population reviewable.

## David's contribution and reported result

David explicitly claims ownership of the scenario-mutation userflow and reports implementing the solution with Claude. His contribution can be described as clarifying the problem, designing how users replace and evaluate scenarios, and guiding the implementation.

He reports that sales and post-sales could then show revised student lists to schools. This is a qualitative, user-reported operational result. No independently verified time saving, revenue attribution, forecast improvement, or student outcome has been supplied for this change.

## What current source supports

- Supersede creates a new optimized scenario using a complete replacement upload.
- The prior scenario retains its source and calculation records.
- Operators can evaluate strategies that preserve the target or the resource caps, including generating both alternatives.
- The flow separates generating the scenario from explicitly presenting it to the school.
- School support choices carry over only where an identifier and subject match.
- Incremental Update is a separate, disabled path in the reviewed interface.

Reviewed source locations: `accountability_backend/src/services/scenarioMutationService.js`, `accountability_backend/src/services/optimizerPolicy.js`, and `accountability_frontend/src/components/MutateScenarioModal.tsx` in the accountability project.

This code does not establish a mechanism for identifying the same anonymous student across unrelated files. Do not describe the feature as identity reconciliation or recovering missing primary keys. Historical handling of identifiers is still unconfirmed and need not become a public claim.

## The short-term trade-off

The implemented solution replans from a complete replacement dataset. David states that a solution built with more time would differ. The supplied "Sold Basis, Live Roster" proposal outlines a broader model for retaining the sold basis while recording ongoing live-roster revisions; do not assume it is the complete expression of David's preferred long-term solution without confirmation.

The distinction between these stages is useful case-study material: explain what the immediate workflow enabled, which limitation was accepted, and what a later design could improve. Avoid presenting roadmap behavior as delivered.

## Provisional first-person narrative

> A school sent a new dataset, and the initial request was simply to fix the changed data. Talking with a power user revealed a more consequential change: we were dealing with a different student population, while the earlier file had anonymized names and no supplied primary keys.
>
> I designed a scenario-replacement flow that let the team retain the earlier scenario, calculate a new tutoring plan, compare options, and deliberately choose when to present the replacement. I worked with Claude to implement it.
>
> Sales and post-sales could then present revised student lists to schools. The solution addressed the immediate need through complete roster replacement. Incremental updates remained a separate problem for a later iteration.

This draft combines David's account with inspected implementation behavior. David should review its historical sequence and contribution wording before publication.

## Visual evidence to prepare for the website

Use a reconstructed example with synthetic data to demonstrate the original scenario, a changed population, the consequences of preserving the target or resources, and the explicit presentation decision. Show the userflow and a few meaningful interface details rather than publishing raw internal documents.

The attached report contains internal commercial examples and implementation details. The HTML does not declare all example figures synthetic. Neither attachment is approved public portfolio material merely because it was supplied for this interview.
