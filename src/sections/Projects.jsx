import { projects } from "../projects";

const Projects = () => (
  <section id="projects" className="stop">
    <h2>Projects</h2>
    <div className="cards">
      {projects.map(({ id, name, lines, lead, card, stack, cover }) => (
        <article key={id} id={`card-${id}`} className={`card ${lines.join(" ")}`}>
          <div className="cover">
            <img src={cover.src} width={cover.w} height={cover.h} alt={cover.alt} loading="lazy" />
          </div>
          <div className="card-copy">
            <h3><a href={`#${id}`}>{name}</a></h3>
            <p className="lead">{lead}</p>
            <p>{card}</p>
            <ul className="stack">{stack.map((s) => <li key={s}>{s}</li>)}</ul>
            <span className="more" aria-hidden="true">Read about {name}</span>
          </div>
        </article>
      ))}
    </div>
  </section>
);

export default Projects;
