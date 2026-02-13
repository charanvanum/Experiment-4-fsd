import { Routes, Route, Link } from "react-router-dom"
import Home from "./pages/Home.jsx";
import Projects from "./pages/Projects.jsx";

import "./App.css"

function App() {
  return (
    <>
      <nav className="navbar">
        <div className="nav-container">
          <div className="logo-text">Portfolio</div>
          <ul className="nav-menu">
            <li><Link to="/">Home</Link></li>
            <li><Link to="/projects">Projects</Link></li>
          </ul>
        </div>
      </nav>

      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/projects" element={<Projects />} />
      </Routes>
    </>
  )
}

export default App
