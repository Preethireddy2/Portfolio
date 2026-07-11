import "./App.css";
import Home from "./components/home";
import Education from "./components/education";
import Project from "./components/project";
import Internship from "./components/internship";
import Skills from "./components/skills";

function App() {
  return (
    <div>
      <nav className="navbar">
        <div className="logo">My Portfolio</div>

        <ul className="nav-links">
          <li><a href="#home">Home</a></li>
          <li><a href="#education">Education</a></li>
          <li><a href="#projects">Projects</a></li>
          <li><a href="#skills">Skills</a></li>
          <li><a href="#internship">Internship</a></li>
        </ul>
      </nav>

      <div className="container">
        <section id="home">
          <Home />
        </section>

        <section id="education">
          <Education />
        </section>

        <section id="projects">
          <Project />
        </section>

        <section id="skills">
          <Skills />  
        </section>

        <section id="internship">
          <Internship />
        </section>

      </div>
    </div>
  );
}

export default App;