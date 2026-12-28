import { projects } from "../projects";

const track = (e) => {
  const box = e.currentTarget.getBoundingClientRect();
  e.currentTarget.style.setProperty("--x", `${e.clientX - box.left}px`);
  e.currentTarget.style.setProperty("--y", `${e.clientY - box.top}px`);
};

const Projects = () => (
  <section id="projects" className="stop">
    <h2>Projects</h2>
    <div className="cards">
      {projects.map(({ id, name, lead, card, stack, shots, peek }) => (
        <article key={id} id={`card-${id}`} className={`card ${id}`} onPointerMove={track}>
          <div className="cover">
            <div className={shots.length > 1 ? "phones" : "desk"}>
              {shots.map(({ src, w, h, alt }) => <img key={src} src={src} width={w} height={h} alt={alt} loading="lazy" />)}
            </div>
            <pre className="peek" aria-hidden="true">{peek}</pre>
          </div>
          <div className="card-copy">
            <h3><a href={`#${id}`}>{name}</a></h3>
            <p className="lead">{lead}</p>
            <p>{card}</p>
            <p className="stack">{stack.join(", ")}</p>
            <span className="more" aria-hidden="true">Read about {name}</span>
          </div>
        </article>
      ))}
    </div>
  </section>
);

export default Projects;
