import RouteMap from "../components/RouteMap";
import { links } from "../content";

const Hero = () => (
  <section id="start" className="hero">
    <div className="hero-copy">
      <img className="portrait" src="/images/riya.webp" width="480" height="600" alt="Riya Jaiswal, smiling, in glasses and a printed shirt" />
      <h1>Riya Jaiswal</h1>
      <p className="lead">
        I build web apps end to end: the screens, the API behind them, and the AI in between.
      </p>
      <p>
        Final-year B.Tech CSE (Data Science) student at ABES Engineering College, Ghaziabad. Looking for
        software engineering internships and 2027 new-grad roles.
      </p>
      <div className="actions">
        <a className="btn solid" href="#projects">See my projects</a>
        <a className="btn" href={links.resume} target="_blank" rel="noreferrer">Open my resume</a>
      </div>
    </div>
    <RouteMap />
  </section>
);

export default Hero;
