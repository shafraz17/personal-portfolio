type Project = {
  title: string
  description: string
  tech: string[]
  link?: string
  repo?: string
}

const projects: Project[] = [
  {
    title: 'Portfolio Website',
    description: 'A fast, responsive personal site built with React and Vite.',
    tech: ['React', 'TypeScript', 'Vite'],
    repo: 'https://github.com/',
  },
  {
    title: 'UI Component Kit',
    description: 'Reusable accessible components with Storybook and tests.',
    tech: ['React', 'Testing Library', 'Storybook'],
  },
]

export function Projects() {
  return (
    <section id="projects" className="section">
      <div className="container">
        <h2>Projects</h2>
        <div className="grid projects-grid">
          {projects.map((p) => (
            <article key={p.title} className="card">
              <h3>{p.title}</h3>
              <p>{p.description}</p>
              <ul className="tech">
                {p.tech.map((t) => (
                  <li key={t}>{t}</li>
                ))}
              </ul>
              <div className="row">
                {p.link && (
                  <a className="btn" href={p.link} target="_blank" rel="noreferrer">Live</a>
                )}
                {p.repo && (
                  <a className="btn" href={p.repo} target="_blank" rel="noreferrer">Code</a>
                )}
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}


