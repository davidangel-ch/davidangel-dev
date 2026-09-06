import type { Metadata } from 'next'
import Link from 'next/link'
import ProductDemo from '../../components/product-demo'
import { Arrow, Contact, Footer, Header } from '../../components/site'

const title = 'From school data to a tutoring plan — David Angel'
const description = 'How I created Papaya’s accountability platform: product discovery, usable decision tools, resource-constrained optimization, and the research questions ahead.'
export const metadata: Metadata = { title, description, alternates: { canonical: '/work/accountability' }, openGraph: { title, description, url: 'https://davidangel.dev/work/accountability', type: 'article' }, twitter: { card: 'summary', title, description } }
const sections = [{id:'problem',label:'The product problem'},{id:'experience',label:'Designing the decision'},{id:'engineering',label:'Inside the engine'},{id:'trust',label:'Keeping the context'},{id:'research',label:'The research ahead'}]

export default function AccountabilityCase() {
  return <>
    <Header />
    <main id="main-content">
      <div className="container">
        <header className="case-hero">
          <Link href="/#work" className="back-link">← Back to selected work</Link>
          <div className="project-meta">
            <span className="project-index">01 / PAPAYA</span>
            <span>Product case study</span>
          </div>
          <h1>From school data<br />to <em>a tutoring plan.</em></h1>
          <p className="case-deck">Turning a complex accountability framework into a product that helps people compare outcomes, allocate resources, and decide what to do next.</p>
          <dl className="case-facts">
            <div>
              <dt>My contribution</dt>
              <dd>Product creation, experience design & engineering</dd>
            </div>
            <div>
              <dt>Domain</dt>
              <dd>Education · Decision support · Optimization</dd>
            </div>
            <div>
              <dt>Built with</dt>
              <dd>React · Node.js · PostgreSQL</dd>
            </div>
          </dl>
        </header>
        <figure className="project-stage case-visual">
          <ProductDemo showRoster />
          <figcaption className="stage-caption">
            <span>Interactive reconstruction using a fictional school and synthetic records. The numbers illustrate the product’s decisions, not customer results or measured improvements.</span>
            <span className="caption-number">FIG. 01</span>
          </figcaption>
        </figure>
        <div className="case-layout">
          <nav className="case-toc" aria-label="On this page">
            <p>In this case study</p>
            {sections.map(section=><a key={section.id} href={`#${section.id}`}>{section.label}</a>)}
          </nav>
          <div className="case-prose">
            <section id="problem">
              <span className="eyebrow">01 / The product problem</span>
              <h2 style={{marginTop:16}}>A score is only the beginning.</h2>
              <p>A school’s accountability data can describe where it stands. The next question is harder: which students could benefit from tutoring, how much support would the plan require, and what outcome does the model project?</p>
              <p>I created Papaya’s accountability platform around that decision. It takes assessment data and turns it into scenarios that the team can compare and use to propose a tutoring roster. Papaya now uses the product in its tutoring business.</p>
              <p>The work connected <strong>product discovery, the user experience, and the engineering of the recommendation.</strong> A calculation becomes useful when someone can understand its assumptions, inspect its implications, and act on the result.</p>
              <blockquote>What does this school need to decide—and what would make that decision easier?</blockquote>
            </section>
            <section id="experience">
              <h2>Designing the decision,<br />from input to action.</h2>
              <p>The experience brings a sequence of technical steps into one workflow. Each step has a clear job, and its output becomes context for the next decision.</p>
              <ol className="process-steps">
                <li>
                  <div>
                    <strong>Understand the school’s data.</strong>
                    <span>Import assessment records, validate their structure, and establish the school context.</span>
                  </div>
                </li>
                <li>
                  <div>
                    <strong>Make the goal explicit.</strong>
                    <span>Set an academic-growth target and the resource limits the proposed intervention must respect.</span>
                  </div>
                </li>
                <li>
                  <div>
                    <strong>Compare possible plans.</strong>
                    <span>Generate a proposed roster or evaluate one the team has already selected.</span>
                  </div>
                </li>
                <li>
                  <div>
                    <strong>Move from the model to the work.</strong>
                    <span>Inspect the recommendation and export an actionable student list.</span>
                  </div>
                </li>
              </ol>
              <p>Giving people the option to evaluate their own roster matters. The operator can bring school knowledge and practical constraints to the decision, then use the model to examine the implications.</p>
              <h3>Three perspectives, kept distinct.</h3>
              <p>The comparison separates current performance, a no-intervention projection, and the modeled intervention. The no-intervention projection assumes students retain their present performance levels on their next assessments. The intervention scenario models specified improvements.</p>
              <div className="callout">
                <p>These are conditional planning projections. They make assumptions inspectable; they do not promise future test results. D2A refers to the academic-growth component used in the modeled accountability target.</p>
              </div>
            </section>
            <section id="engineering">
              <h2>Inside the recommendation.</h2>
              <p>The current optimization engine uses a <strong>deterministic heuristic</strong>. It evaluates different candidate orderings, removes unnecessary selections, and tests bounded swaps to improve a proposed plan.</p>
              <p>It seeks a target-reaching result with fewer tutoring hours. When it cannot find one within the limits, it returns the strongest result it finds. That distinction is part of communicating the model honestly: a heuristic does not prove that a solution is globally optimal, or that no better solution exists.</p>
              <p>The useful output is more than a score. It includes the proposed student–subject interventions, estimated tutoring requirements, and the context needed to assess the recommendation.</p>
            </section>
            <section id="trust">
              <h2>The result needs a history.</h2>
              <p>Source uploads, conflicting records, assumptions, and concurrent calculations can all affect what a result means. The implementation ties runs to a defined source, checks conflicts, retains policy context, and preserves completed scenarios.</p>
              <p>That became particularly important when a school supplied a replacement roster. I designed a separate workflow for calculating and reviewing a revised plan while retaining the earlier scenario.</p>
              <p>
                <Link href="/work/scenario-mutations">Read the scenario-mutation case →</Link>
              </p>
              <p>The operational value is concrete: the team can move from school data to a reviewable tutoring proposal. Quantifying forecast accuracy and the quality of the allocations remains work to evaluate explicitly.</p>
            </section>
            <section id="research">
              <span className="eyebrow">Planned engineering thesis</span>
              <h2 style={{marginTop:16}}>The next question is<br /><em>how to prove it.</em></h2>
              <p>I plan to develop the platform’s optimization problem into my engineering thesis, focused on operations research. The research question and methodology are still being defined.</p>
              <p>One possible direction is comparing the current heuristic with an exact optimization formulation on controlled datasets. Another is exploring how uncertainty in the assumptions changes the recommended allocation.</p>
              <p>The product gives that research a practical foundation: an existing decision, explicit constraints, and people who need to understand the trade-offs. The thesis will be a way to investigate those decisions rigorously.</p>
            </section>
          </div>
        </div>
        <section className="related-case">
          <span className="eyebrow">A closer look at the same product</span>
          <h2>What happens when the school sends a different roster?</h2>
          <Link className="text-link" href="/work/scenario-mutations">Read the product decision <Arrow /></Link>
        </section>
      </div>
      <Contact />
    </main>
    <Footer />
  </>
}
