import { links } from "../content";

const Hero = () => (
  <section id="start" className="hero">
    <h1>
      <span className="line">Riya Jaiswal builds </span>
      <span className="line">the part you see, </span>
      <span className="line quiet">and the part you don&rsquo;t.</span>
    </h1>
    <div className="hero-side">
      <p>
        Full-stack and AI developer. Final-year B.Tech CSE (Data Science) at ABES Engineering College, looking for
        software engineering internships and 2027 new-grad roles.
      </p>
      <div className="actions">
        <a className="btn solid" href="#projects">See my projects</a>
        <a className="btn" href={links.resume} target="_blank" rel="noreferrer">Open my resume</a>
      </div>
    </div>
  </section>
);

export default Hero;
