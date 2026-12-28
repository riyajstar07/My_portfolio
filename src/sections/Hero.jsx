import { WasteRouteBack, WasteRouteFront } from "../components/BehindWasteRoute";
import Lens from "../components/Lens";
import { links } from "../content";

const Hero = () => (
  <section id="start" className="hero">
    <div className="hero-copy">
      <h1>Riya Jaiswal builds the part you see, <span>and the part you don&rsquo;t.</span></h1>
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
    </div>
    <Lens className="hero-lens" front={<WasteRouteFront />} back={<WasteRouteBack />}>
      <p>Move the lens over <a href="#wasteroute">WasteRoute</a>, an app I built alone, to see the code behind each part.</p>
    </Lens>
  </section>
);

export default Hero;
