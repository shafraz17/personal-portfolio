import { NavLink } from 'react-router-dom'

export function Navbar() {
  return (
    <header className="navbar">
      <div className="container nav-content">
        <NavLink to="/" className="brand">Shafraz A.</NavLink>
        <nav className="nav-links">
          <NavLink to="/" end>Home</NavLink>
          <NavLink to="/projects">Projects</NavLink>
          <NavLink to="/about">About</NavLink>
          <NavLink to="/contact">Contact</NavLink>
          <a className="btn primary" href="/resume.pdf" target="_blank" rel="noreferrer">Resume</a>
        </nav>
      </div>
    </header>
  )
}


