import type { Metadata } from 'next'
import Link from 'next/link'
import ProductDemo from '../../components/product-demo'
import { Arrow, Contact, Footer, Header, MutationFigure } from '../../components/site'

const title = 'When the roster changed — David Angel'
const description = 'How an ambiguous data-change request became a deliberate scenario-replacement workflow for Papaya’s sales and post-sales teams.'
export const metadata: Metadata = { title, description, alternates: { canonical: '/work/scenario-mutations' }, openGraph: { title, description, url: 'https://davidangel.dev/work/scenario-mutations', type: 'article' }, twitter: { card: 'summary', title, description } }
const sections = [{id:'discovery',label:'The request underneath'},{id:'decision',label:'The product decision'},{id:'workflow',label:'Review, then present'},{id:'tradeoff',label:'The deliberate trade-off'},{id:'outcome',label:'What changed'}]

export default function ScenarioCase() {
  return <>
    <Header />
    <main id="main-content">
      <div className="container">
        <header className="case-hero">
          <Link href="/#work" className="back-link">← Back to selected work</Link>
          <div className="project-meta">
            <span className="project-index">02 / PAPAYA</span>
            <span>A focused product decision</span>
          </div>
          <h1>“The data changed.”<br /><em>So the workflow had to.</em></h1>
          <p className="case-deck">Turning an ambiguous request into a way to replace a roster, compare the consequences, and preserve the earlier plan.</p>
          <dl className="case-facts">
            <div>
              <dt>My contribution</dt>
              <dd>Discovery, userflow design & implementation with Claude</dd>
            </div>
            <div>
              <dt>Users</dt>
              <dd>Sales and post-sales teams</dd>
            </div>
            <div>
              <dt>Part of</dt>
              <dd>
                <Link href="/work/accountability" style={{textDecoration:'underline',textUnderlineOffset:4}}>The accountability platform ↗</Link>
              </dd>
            </div>
          </dl>
        </header>
        <MutationFigure />
        <div className="case-layout">
          <nav className="case-toc" aria-label="On this page">
            <p>In this case study</p>
            {sections.map(section=><a key={section.id} href={`#${section.id}`}>{section.label}</a>)}
          </nav>
          <div className="case-prose">
            <section id="discovery">
              <span className="eyebrow">01 / Discovery</span>
              <h2 style={{marginTop:16}}>A vague request.<br />A very different problem.</h2>
              <p>The request was brief: the data had changed, and we needed to fix it.</p>
              <p>Talking with a power user revealed what that meant. The initial school dataset had anonymized names and no supplied primary keys. A later dataset contained a different population of students. A proposal based on the earlier file could no longer stand in for the new roster.</p>
              <p>The team needed a way to create a revised tutoring proposal while retaining the context behind the original one. I designed the scenario-mutation userflow and worked with Claude to implement it.</p>
            </section>
            <section id="decision">
              <h2>Give the change<br />a clear decision structure.</h2>
              <p>A replacement roster can change the resources needed to reach a target. It can also change what outcome the existing resources could support.</p>
              <blockquote>Keep the target, or keep the resource limits?</blockquote>
              <p>I brought that choice into the flow. Operators can preserve the target and examine the revised tutoring requirements, preserve the resource caps and examine the projected outcome, or generate both alternatives for comparison.</p>
              <p>The earlier scenario remains available with its source upload and calculation records. The new population produces a new scenario, giving the team a reference point for the conversation.</p>
              <div className="callout">
                <p>Replacement and identity matching are separate problems. The workflow does not recover missing identities from anonymous files. Where continuity is needed, the implementation relies on a matching student identifier and subject.</p>
              </div>
            </section>
            <section id="workflow">
              <h2>Review first.<br /><em>Present deliberately.</em></h2>
              <p>Generating a new result does not immediately make it the school-facing plan. That is a separate action after the operator has reviewed the replacement.</p>
              <ol className="process-steps">
                <li>
                  <div>
                    <strong>Choose the replacement population.</strong>
                    <span>Use the complete updated enrollment file as the source for the new scenario.</span>
                  </div>
                </li>
                <li>
                  <div>
                    <strong>Choose what to preserve.</strong>
                    <span>Keep the target, the resource limits, or generate both alternatives.</span>
                  </div>
                </li>
                <li>
                  <div>
                    <strong>Review the implications.</strong>
                    <span>Inspect the revised selection, tutoring hours, and projected academic-growth score.</span>
                  </div>
                </li>
                <li>
                  <div>
                    <strong>Present the revised plan.</strong>
                    <span>Deliberately update the scenario shown to the school, with the earlier result retained.</span>
                  </div>
                </li>
              </ol>
            </section>
            <section id="tradeoff">
              <h2>A useful first step,<br />with an explicit boundary.</h2>
              <p>This was a short-term solution to an immediate operational problem. The implemented Supersede flow recalculates a scenario from a complete replacement roster.</p>
              <p>An incremental Update flow—keeping previously selected students and adding support around them—is separate, planned work. I would approach ongoing roster revisions differently with more time to develop that lifecycle.</p>
              <p>There is also a calculation boundary worth making visible. Selection, tutoring requirements, and projected D2A are refreshed from the replacement file; some current-state and overall-rating values still reference the earlier population. The interface discloses that limitation.</p>
            </section>
            <section id="outcome">
              <h2>The team could<br />move the conversation forward.</h2>
              <p>Sales and post-sales were able to show revised student lists to schools. The result addressed the immediate need while retaining the earlier scenario for context.</p>
              <p>This is the kind of work I want to keep doing: uncover the decisions inside an underspecified request, give them a clear experience, and stay close to the implementation until people can use it.</p>
            </section>
          </div>
        </div>
        <figure className="project-stage case-visual">
          <ProductDemo />
          <figcaption className="stage-caption">
            <span>Try the two strategies in this synthetic reconstruction. These fixed examples illustrate the trade-off; they do not execute the production optimizer.</span>
            <span className="caption-number">FIG. 02</span>
          </figcaption>
        </figure>
        <section className="related-case">
          <span className="eyebrow">The complete product story</span>
          <h2>From assessment data to an actionable tutoring plan.</h2>
          <Link className="text-link" href="/work/accountability">Explore the accountability platform <Arrow /></Link>
        </section>
      </div>
      <Contact />
    </main>
    <Footer />
  </>
}
