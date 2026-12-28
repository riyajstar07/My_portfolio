import { useEffect, useRef, useState } from "react";
import CommandMenu from "./components/CommandMenu";
import Nav from "./components/Nav";
import { projects } from "./projects";
import Hero from "./sections/Hero";
import ProjectPage from "./sections/ProjectPage";
import Projects from "./sections/Projects";
import { Awards, Contact, Experience, Resume, Skills, Sports } from "./sections/Sections";
import { useTheme } from "./theme";

const siteTitle = document.title;
const readHash = () => window.location.hash.slice(1);

const App = () => {
  const [theme, toggleTheme] = useTheme();
  const [menuOpen, setMenuOpen] = useState(false);
  const [hash, setHash] = useState(readHash);
  const lastProject = useRef(null);
  // "#wasteroute" opens that project's page. Any other hash is a section of the home page.
  const project = projects.find(({ id }) => id === hash);

  useEffect(() => {
    const onHash = () => setHash(readHash());
    const onKey = (e) => {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        setMenuOpen((open) => !open);
      }
    };
    window.addEventListener("hashchange", onHash);
    window.addEventListener("keydown", onKey);
    return () => {
      window.removeEventListener("hashchange", onHash);
      window.removeEventListener("keydown", onKey);
    };
  }, []);

  useEffect(() => {
    document.title = project ? `${project.name}, a project by Riya Jaiswal` : siteTitle;
    if (project) {
      lastProject.current = project.id;
      return;
    }
    // Coming back from a project: return to its card, or to the section that was asked for.
    if (!lastProject.current) return;
    const target = !hash || hash === "projects" ? `card-${lastProject.current}` : hash;
    lastProject.current = null;
    document.getElementById(target)?.scrollIntoView({ behavior: "instant" });
  }, [project, hash]);

  return (
    <>
      <a className="skip" href="#projects">Skip to projects</a>
      <Nav theme={theme} toggleTheme={toggleTheme} openMenu={() => setMenuOpen(true)} onProject={Boolean(project)} />
      {menuOpen && <CommandMenu theme={theme} toggleTheme={toggleTheme} close={() => setMenuOpen(false)} />}
      <main>
        {project ? (
          <ProjectPage project={project} />
        ) : (
          <>
            <Hero />
            <Projects />
            <Experience />
            <Awards />
            <Skills />
            <Resume />
            <Sports />
          </>
        )}
        <Contact />
      </main>
    </>
  );
};

export default App;
