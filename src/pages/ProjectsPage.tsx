import { projects } from '../data/projects.ts'

export function ProjectsPage() {
  return (
    <section className="section">
      <div className="container">
        <h2>Projects</h2>
        <div className="grid projects-grid">
          {projects.map((p) => (
            <article key={p.slug} className="card">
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


