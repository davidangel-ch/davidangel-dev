import Link from 'next/link'
import ProductDemo from './components/product-demo'
import { Arrow, Contact, Footer, GuardFigure, Header, MutationFigure, email } from './components/site'

export default function Home() {
  return <>
    <Header />
    <main id="main-content">
      <section className="container hero" aria-labelledby="hero-title">
        <div className="hero-top">
          <span className="eyebrow">Product engineer · David Angel</span>
          <span className="availability">Based in Lima, Peru</span>
        </div>
        <div className="hero-grid">
          <h1 id="hero-title">I turn complex<br />problems into<br /><em>useful products.</em></h1>
          <div className="hero-intro">
            <p>I connect <strong>user discovery, interface design, and hands-on engineering.</strong> I lead the vision and build the critical features, with an eye for the details people actually experience.</p>
            <a className="text-link" href={`mailto:${email}`}>Let’s build something that matters <Arrow size={17} /></a>
          </div>
        </div>
      </section>
      <section className="container selected-work" id="work" aria-labelledby="work-title">
        <div className="section-heading">
          <h2 id="work-title">Selected work</h2>
          <span>01 — 03</span>
        </div>
        <article>
          <div className="work-heading">
            <div>
              <div className="project-meta">
                <span className="project-index">01 / PAPAYA</span>
                <span>Product & engineering</span>
              </div>
              <h3>From school data<br />to a tutoring plan.</h3>
            </div>
            <p className="work-description">A decision tool that connects complex accountability rules to a plan people can compare, question, and act on.</p>
          </div>
          <figure className="project-stage">
            <ProductDemo />
            <figcaption className="stage-caption">
              <span>Explore a reconstructed planning decision. These synthetic examples explain the experience; they are not measured school outcomes.</span>
              <span className="caption-number">FIG. 01</span>
            </figcaption>
          </figure>
          <div className="project-footer">
            <span>Product discovery · UI/UX · Optimization · Full-stack</span>
            <Link className="text-link" href="/work/accountability">Read the accountability case <Arrow /></Link>
          </div>
        </article>
        <div className="supporting-work">
          <article>
            <MutationFigure compact />
            <div className="project-meta">
              <span className="project-index">02 / PAPAYA</span>
              <span>A closer look</span>
            </div>
            <h3>“The data changed.”<br />So the workflow had to.</h3>
            <p>How an ambiguous request became a deliberate way to replace a roster, compare the consequences, and preserve the earlier plan.</p>
            <Link className="text-link" href="/work/scenario-mutations">Inside the product decision <Arrow size={16} /></Link>
          </article>
          <article>
            <GuardFigure />
            <div className="project-meta">
              <span className="project-index">03 / ANGELSTACK</span>
              <span>Open source</span>
            </div>
            <h3>Product judgment,<br />made executable.</h3>
            <p>Skills and checks for building with coding agents. Interface consistency, accessibility, and known failure cases that make quality repeatable.</p>
            <a className="text-link" href="https://github.com/davidangel-ch/angelstack" target="_blank" rel="noopener noreferrer">Explore angelstack <Arrow size={16} /></a>
          </article>
        </div>
      </section>
      <section className="container approach" id="approach" aria-labelledby="approach-title">
        <div className="approach-inner">
          <div>
            <span className="eyebrow dark">How I work</span>
            <h2 id="approach-title">An engineer’s head.<br /><em>A designer’s eye.</em></h2>
            <p className="approach-intro">I started in product because I wanted to understand the problem. I moved into engineering because I wanted to build the answer.</p>
          </div>
          <div className="approach-list">
            {[{title:'Find the real problem.',body:'Sit with the people doing the work. Question the request, understand the constraints, and uncover the decision the product needs to support.'},{title:'Give the experience a clear shape.',body:'Design the flow, the screens, and the system behind them. Make the important action obvious and the difficult decision understandable.'},{title:'Build it. Stay close to it.',body:'Plan with the team, personally build the critical path, and use working demos to keep the implementation true to the experience.'}].map((item,i)=><div className="approach-item" key={item.title}><span>0{i+1}</span><div><h3>{item.title}</h3><p>{item.body}</p></div></div>)}
          </div>
        </div>
      </section>
      <section className="container next-section" aria-labelledby="next-title">
        <div className="section-heading">
          <h2 id="next-title">The next questions</h2>
          <span>Work in progress</span>
        </div>
        <div className="next-grid">
          <article className="next-item">
            <span className="eyebrow">Planned engineering thesis</span>
            <h3>How good is the recommendation?</h3>
            <p>I’m developing the accountability platform’s optimization problem into an operations-research thesis. The next step is to define how to evaluate the model and its trade-offs rigorously.</p>
            <Link className="text-link" href="/work/accountability#research">The research direction <Arrow size={16} /></Link>
          </article>
          <article className="next-item">
            <span className="eyebrow">Upcoming AI product work</span>
            <h3>AI that earns its place in the product.</h3>
            <p>I’m exploring retrieval, tool use, and evaluation for educational workflows. The aim is a useful, testable experience, with a clear distinction between what the model suggests and what the system knows.</p>
          </article>
        </div>
      </section>
      <Contact />
    </main>
    <Footer />
  </>
}
