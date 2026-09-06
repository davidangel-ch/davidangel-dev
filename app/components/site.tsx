import Link from 'next/link'

export const email = 'davidchcc1118@gmail.com'
export const linkedin = 'https://www.linkedin.com/in/david-angel-ch'

export function Arrow({ diagonal = true, size = 18 }: { diagonal?: boolean; size?: number }) {
  return <svg width={size} height={size} viewBox="0 0 24 24" fill="none" aria-hidden="true">
    <path d={diagonal ? 'M6 18 18 6M6 6h12v12' : 'M4 12h16m-6-6 6 6-6 6'} stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
}
export function Header() {
  return <header>
    <div className="container header-inner">
      <Link className="brand" href="/" aria-label="David Angel, home">
        <span className="brand-symbol" aria-hidden="true">da<span>.</span></span>
        <span className="brand-name">David Angel</span>
      </Link>
      <nav className="site-nav" aria-label="Main navigation">
        <Link href="/#work">Work</Link>
        <Link href="/#approach">Approach</Link>
        <Link className="nav-contact" href="#contact">Let’s talk <Arrow size={14} /></Link>
      </nav>
    </div>
  </header>
}
export function Contact() {
  return <section className="container contact-section" id="contact" aria-labelledby="contact-title">
    <div className="eyebrow">A good product starts with a conversation</div>
    <div className="contact-top">
      <h2 id="contact-title">Have something<br /><em>worth building?</em></h2>
      <p className="contact-note">Let’s talk about product engineering opportunities and the problems your team is taking on.</p>
    </div>
    <div className="contact-actions">
      <a className="button" href={`mailto:${email}`}>Email David <Arrow size={16} /></a>
      <a className="text-link" href={linkedin} target="_blank" rel="noopener noreferrer">Connect on LinkedIn <Arrow size={16} /></a>
    </div>
    <a className="email-address" href={`mailto:${email}`}>
      {email}
    </a>
  </section>
}
export function Footer() {
  return <footer className="container site-footer">
    <span>© {new Date().getFullYear()} David Angel</span>
    <span>Based in Lima. Building across borders.</span>
    <div className="footer-links">
      <a href="https://github.com/davidangel-ch" target="_blank" rel="noopener noreferrer">GitHub ↗</a>
      <a href={linkedin} target="_blank" rel="noopener noreferrer">LinkedIn ↗</a>
    </div>
  </footer>
}
export function MutationFigure({ compact = false }: { compact?: boolean }) {
  if (compact) return <div className="mini-stage">
    <div className="flow-stage-label">A new roster. A deliberate new decision.</div>
    <div className="flow-row">
      <div className="flow-node">
        <span>ORIGINAL SCENARIO</span>
        <strong>Keep the context.</strong>
        <p>Earlier plan preserved</p>
      </div>
      <Arrow diagonal={false} size={22} />
      <div className="flow-node new">
        <span>REPLACEMENT</span>
        <strong>Replan with intent.</strong>
        <p>Review, then present</p>
      </div>
    </div>
    <div className="flow-track">Source → Compare → Present</div>
  </div>
  return <figure className="project-stage case-visual">
    <div className="mutation-figure">
      <div className="flow-node original">
        <span>01 / PRESERVE</span>
        <strong>The earlier scenario.</strong>
        <p>Source data, assumptions, and the original recommendation remain available.</p>
      </div>
      <Arrow diagonal={false} size={28} />
      <div className="flow-node new">
        <span>02 / REPLAN</span>
        <strong>A revised decision.</strong>
        <p>Use the new roster, compare the trade-offs, and deliberately present the replacement.</p>
      </div>
    </div>
    <figcaption className="figure-note">Workflow reconstruction · no customer data</figcaption>
  </figure>
}
export function GuardFigure() {
  return <div className="mini-stage guard-stage">
    <div className="terminal-label">
      <span>angelstack / guard integrity</span>
      <span>ILLUSTRATIVE FIXTURE</span>
    </div>
    <pre>
      <span className="code-dim">
        {'// A known failure, introduced on purpose\n'}
      </span>
      <span className="code-warn">
        {'window.confirm("Delete item?");\n\n'}
      </span>
      <span className="code-dim">
        {'expected  '}
      </span>
      <span className="code-warn">
        {'exit 1 · native dialog detected\n'}
      </span>
      <span className="code-dim">
        {'clean     '}
      </span>
      <span className="code-green">
        {'exit 0 · no banned controls'}
      </span>
    </pre>
    <div className="guard-note">A check earns trust by catching the failure.</div>
  </div>
}
