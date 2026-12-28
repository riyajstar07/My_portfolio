import Nav from "./components/Nav";
import Hero from "./sections/Hero";
import Projects from "./sections/Projects";
import { Awards, Contact, Experience, Resume, Skills } from "./sections/Sections";

const App = () => (
  <>
    <a className="skip" href="#projects">Skip to projects</a>
    <Nav />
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

export default App;
