const work = [
  {
    title: 'angelstack',
    tag: 'Open source',
    href: 'https://github.com/davidangel-ch/angelstack',
    body:
      'Guardrails that stop AI-written code from shipping production bugs. Four guards — timezone safety, money math, tenant isolation, migration safety — each written from a failure that actually reached production. Ships as Claude Code skills plus a /guard pre-ship sweep.',
    stack: 'Claude Code · Bash · PowerShell · GitHub Actions',
  },
  {
    title: 'Accountability optimization platform',
    tag: 'Case study',
    href: null,
    body:
      'Texas rates schools A–F, and districts buy tutoring to move that rating. Sales spent two days hand-building each proposal. I took the model from a spreadsheet prototype to a production platform and iterated the optimization algorithm until it hit the same target for 49% less budget. Proposal prep went from two days to two hours.',
    stack: 'React · Node.js · PostgreSQL',
  },
  {
    title: 'Tutoring operations platform',
    tag: 'Current',
    href: null,
    body:
      'Leading a team of five building the system that delivers on those contracts: tutor matching across availability, language and grade level; session lifecycle with cascade rescheduling; attendance-driven billing; and live operational monitoring across 51 schools.',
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
        Product engineer — I own features end to end: the spec, the design, the schema, the code,
        and the part where it stays correct once real money runs through it.
      </p>

      <ul className="meta">
        <li>Lima, Peru — UTC-5, same hours as US Central</li>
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
          I started on the product side and moved into engineering, which means I tend to argue
          about the requirement before I argue about the implementation. Most of the expensive bugs
          I have shipped were not typos — they were a correct implementation of a thing nobody had
          thought through.
        </p>
        <p>
          I write production code with AI agents every day. The interesting part is not the
          generation, it is the verification: <strong>specs the agent can be held to</strong>,
          adversarial review passes, and CI guards that turn a fixed bug into a rule the codebase
          enforces by itself. That is what angelstack is.
        </p>
      </section>

      <section className="prose">
        <h2>Get in touch</h2>
        <p>
          Best reached at{' '}
          <a href="mailto:davidchcc1118@gmail.com">davidchcc1118@gmail.com</a>.
        </p>
      </section>

      <footer>
        <span>David Angel Chuquichanca</span>
        <span>Lima, Peru</span>
      </footer>
    </main>
  )
}
