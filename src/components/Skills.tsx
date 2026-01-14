const skills = {
  Languages: ['TypeScript', 'JavaScript', 'HTML', 'CSS'],
  Frameworks: ['React', 'Node.js'],
  Tools: ['Vite', 'Git', 'ESLint', 'Prettier']
}

export function Skills() {
  return (
    <section id="skills" className="section">
      <div className="container">
        <h2>Skills</h2>
        <div className="grid skills-grid">
          {Object.entries(skills).map(([group, list]) => (
            <div key={group} className="card">
              <h3>{group}</h3>
              <ul className="tags">
                {list.map((s) => (
                  <li key={s}>{s}</li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}


