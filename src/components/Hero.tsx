export function Hero() {
  return (
    <section id="hero" className="section hero">
      <div className="container hero-content">
        <div className="hero-text">
          <h1>Hi, I'm <span className="accent">Shafraz</span></h1>
          <p className="subtitle">Frontend developer crafting fast, accessible web apps.</p>
          <div className="cta">
            <a href="#projects" className="btn primary">View Projects</a>
            <a href="#contact" className="btn">Contact Me</a>
          </div>
        </div>
        <div className="hero-art" aria-hidden="true" />
      </div>
    </section>
  )
}


