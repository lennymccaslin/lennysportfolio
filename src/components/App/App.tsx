import { Header } from "../Header/Header";
import { Hero } from "../Hero/Hero";
import { Skills } from "../Skills/Skills";
import { ProjectCard } from "../ProjectCard/ProjectCard";
import { skills } from "../../data/skills";
import { projects } from "../../data/projects";
import Contact from "../Contacts/Contacts";
import "./App.css";

function App() {
  return (
    <>
      <Header />
      <main className="app__content">
        <Hero />
        <section className="projects" id="projects">
          <h2 className="projects__title">Projects</h2>
          <ul className="projects__list">
            {projects.map((project) => (
              <ProjectCard key={project.id} project={project} />
            ))}
          </ul>
        </section>
        <Skills skillGroups={skills} />
      </main>
      <footer className="app__footer">
        <Contact />
      </footer>
    </>
  );
}

export default App;
