import './App.css'
import { Routes, Route } from 'react-router-dom'
import { Navbar } from './components/Navbar.tsx'
import { Footer } from './components/Footer.tsx'
import { HomePage } from './pages/Home.tsx'
import { ProjectsPage } from './pages/ProjectsPage.tsx'
import { AboutPage } from './pages/AboutPage.tsx'
import { ContactPage } from './pages/ContactPage.tsx'

function App() {
  return (
    <div className="app">
      <Navbar />
      <main>
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/projects" element={<ProjectsPage />} />
          <Route path="/about" element={<AboutPage />} />
          <Route path="/contact" element={<ContactPage />} />
        </Routes>
      </main>
      <Footer />
    </div>
  )
}

export default App
