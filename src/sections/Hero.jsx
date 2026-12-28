import { useRef } from "react";
import RouteMap from "../components/RouteMap";
import { links } from "../content";

const Hero = () => {
  const section = useRef(null);
  // The dot grid lights up around the pointer.
  const track = (e) => {
    const box = section.current.getBoundingClientRect();
    section.current.style.setProperty("--mx", `${e.clientX - box.left}px`);
    section.current.style.setProperty("--my", `${e.clientY - box.top}px`);
  };

  return (
    <section id="start" className="hero" ref={section} onPointerMove={track}>
      <div className="hero-inner">
        <div className="hero-copy">
          <div className="who">
            <img className="portrait" src="/images/riya.webp" width="480" height="600" alt="Riya Jaiswal, smiling, in glasses and a printed shirt" />
            <p>Final-year B.Tech CSE (Data Science)<br />ABES Engineering College, Ghaziabad</p>
          </div>
          <h1>Riya Jaiswal</h1>
          <p className="lead">I build web apps end to end: the screens, the API behind them, and the AI in between.</p>
          <p className="soft">Looking for software engineering internships and 2027 new-grad roles.</p>
          <div className="actions">
            <a className="btn solid" href="#projects">See my projects</a>
            <a className="btn" href={links.resume} target="_blank" rel="noreferrer">Open my resume</a>
          </div>
        </div>
        <RouteMap />
      </div>
    </section>
  );
};

export default Hero;
