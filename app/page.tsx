const work = [
  {
    title: 'angelstack',
    tag: 'Open source',
    href: 'https://github.com/davidangel-ch/angelstack',
    body:
      'Guardrails that stop AI-written code from shipping production bugs. Four guards — timezone safety, money math, tenant isolation, migration safety — each written from a failure that actually reached production, not from a style guide. Installs as Claude Code skills with a /guard pre-ship sweep.',
    stack: 'Claude Code · Bash · PowerShell · GitHub Actions · MIT',
  },
  {
    title: 'Accountability optimization platform',
    tag: 'Case study',
    href: null,
    body:
      'Texas rates every school A–F, and districts buy tutoring to move that grade. Sales was hand-building each proposal over two days. I took the model from spreadsheet prototype to production platform and rewrote the optimization until it reached the same target grade on 49% less budget — which is what made the proposals win. Prep time went from two days to two hours.',
    stack: 'React · Node.js · PostgreSQL',
  },
  {
    title: 'Tutoring operations platform',
    tag: 'Current',
    href: null,
    body:
      'Leading five engineers on the system that delivers those contracts: tutor matching across availability, language and grade level; session lifecycle with cascade rescheduling; attendance-driven billing; and the monitoring that catches a missed session before the school does. 51 schools, 900+ tutors, 2,700+ students.',
    stack: 'Next.js · NestJS · PostgreSQL · AWS',
  },
]

export default function Home() {
  return (
    <main className="wrap">
      <h1 className="name">David Angel</h1>

      <p className="tagline">
        I build AI-powered operations software for US school districts, from Lima.
      </p>

      <p className="sub">
        Full-stack product engineer. I take systems from spreadsheet prototype to production — and
        I&rsquo;m the one who gets called when the numbers stop reconciling.
      </p>

      <ul className="meta">
        <li>Lima, Peru — UTC-5, same working day as US Central</li>
        <li>
          <a href="https://github.com/davidangel-ch">GitHub</a>
        </li>
        <li>
          <a href="https://www.linkedin.com/in/david-angel-ch">LinkedIn</a>
        </li>
      </ul>

      <section>
        <h2>Selected work</h2>
        {work.map((w) => (
          <article className="item" key={w.title}>
            <h3>
              {w.href ? <a href={w.href}>{w.title}</a> : w.title}
              <span className="tag">{w.tag}</span>
            </h3>
            <p>{w.body}</p>
            <p className="stack">{w.stack}</p>
          </article>
        ))}
      </section>

      <section className="prose">
        <h2>How I work</h2>
        <p>
          I started in product and moved into engineering, which means I argue about the requirement
          before I argue about the implementation. Most of the expensive bugs I have shipped were
          not typos — they were a faithful implementation of something nobody had thought through.
        </p>
        <p>
          I write production code with AI agents every day. The hard part is not generation, it is{' '}
          <strong>verification</strong> — specs an agent can be held to, adversarial review passes,
          and CI guards that turn a fixed bug into a rule the codebase enforces on its own.
          angelstack is that discipline, extracted and made installable.
        </p>
      </section>

      <section className="prose">
        <h2>Get in touch</h2>
        <p>
          <a href="mailto:davidchcc1118@gmail.com">davidchcc1118@gmail.com</a> — I read everything
          and reply to anything specific.
        </p>
      </section>

      <footer>
        <span>David Angel Chuquichanca</span>
        <span>Lima, Peru</span>
      </footer>
    </main>
  )
}
