import { useEffect, useState } from "react";
import CommandMenu from "./components/CommandMenu";
import Nav from "./components/Nav";
import Hero from "./sections/Hero";
import Projects from "./sections/Projects";
import { Awards, Contact, Experience, Resume, Skills } from "./sections/Sections";
import { useTheme } from "./theme";

const App = () => {
  const [theme, toggleTheme] = useTheme();
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const onKey = (e) => {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        setMenuOpen((open) => !open);
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  return (
    <>
      <a className="skip" href="#projects">Skip to projects</a>
      <Nav theme={theme} toggleTheme={toggleTheme} openMenu={() => setMenuOpen(true)} />
      {menuOpen && <CommandMenu theme={theme} toggleTheme={toggleTheme} close={() => setMenuOpen(false)} />}
      <main>
        <Hero />
        <Projects />
        <Experience />
        <Awards />
        <Skills />
        <Resume />
        <Contact />
      </main>
    </>
  );
};

export default App;
