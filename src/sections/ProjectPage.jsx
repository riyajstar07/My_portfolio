import { useEffect, useRef } from "react";
import { WasteRouteBack, WasteRouteFront } from "../components/BehindWasteRoute";
import { FillDemo, LockDemo, OracleDemo, TraceDemo } from "../components/Demos";
import Lens from "../components/Lens";
import { projects } from "../projects";

// Where the lens stops on the WasteRoute screenshot. `wide` spots are cropped out on a phone.
const spots = [
  { name: "Hindi summary", at: [390, 126] },
  { name: "Today’s numbers", at: [438, 228] },
  { name: "Reserving space", at: [395, 482] },
  { name: "Busiest points", at: [760, 392], wide: true },
];

const demos = {
  wasteroute: <div className="demos"><LockDemo /><FillDemo /></div>,
  aura: <TraceDemo />,
  trustlance: <OracleDemo />,
};

const ProjectPage = ({ project }) => {
  const title = useRef(null);
  const { id, name, lead, live, demo, code, note, facts, cover, problem, features, screens, decisions, rules, built } = project;
  const next = projects[(projects.indexOf(project) + 1) % projects.length];

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: "instant" });
    title.current.focus({ preventScroll: true });
  }, [id]);

  return (
    <article className={`page ${id}`}>
      <a className="back" href="#projects">All projects</a>

      <header className="page-head">
        <div>
          <h1 ref={title} tabIndex={-1}>{name}</h1>
          <p className="lead">{lead}</p>
          <div className="actions">
            <a className="btn solid" href={live} target="_blank" rel="noreferrer">Open {name}</a>
            {demo && <a className="btn" href={demo} target="_blank" rel="noreferrer">Watch the demo</a>}
            <a className="btn" href={code} target="_blank" rel="noreferrer">Code</a>
          </div>
          {note && <p className="soft small">{note}</p>}
        </div>
        <img src={cover.src} width={cover.w} height={cover.h} alt={cover.alt} />
      </header>

      <dl className="facts">
        {facts.map(([key, value]) => <div key={key}><dt>{key}</dt><dd>{value}</dd></div>)}
      </dl>

      <section className="split">
        <h2>The problem</h2>
        <div className="prose">{problem.map((p) => <p key={p}>{p}</p>)}</div>
      </section>

      <section className="split">
        <h2>What it does</h2>
        <dl className="features">
          {features.map(([key, value]) => <div key={key}><dt>{key}</dt><dd>{value}</dd></div>)}
        </dl>
      </section>

      {screens && (
        <section>
          <h2>Screens</h2>
          <div className="gallery">
            {screens.map(({ src, w, h, alt, text }) => (
              <figure key={src} style={{ flexGrow: w / h, flexBasis: `${(w / h) * 20}rem` }}>
                <img src={src} width={w} height={h} alt={alt} loading="lazy" />
                <figcaption>{text}</figcaption>
              </figure>
            ))}
          </div>
        </section>
      )}

      {id === "wasteroute" && (
        <section>
          <h2>Behind the dashboard</h2>
          <Lens spots={spots} width={968} front={<WasteRouteFront />} back={<WasteRouteBack />}>
            <p>Move the lens to see the code behind each part.</p>
          </Lens>
        </section>
      )}

      <section>
        <h2>How it works</h2>
        {demos[id]}
        {rules && (
          <dl className="specs">
            {rules.map(([key, value, text]) => (
              <div key={key}><dt>{key}</dt><dd><strong>{value}</strong>{text}</dd></div>
            ))}
          </dl>
        )}
      </section>

      <section className="split">
        <h2>Decisions</h2>
        <dl className="features one">
          {decisions.map(([key, value]) => <div key={key}><dt>{key}</dt><dd>{value}</dd></div>)}
        </dl>
      </section>

      <section className="split">
        <h2>Built with</h2>
        <dl className="built">
          {built.map(([key, value]) => <div key={key}><dt>{key}</dt><dd>{value}</dd></div>)}
        </dl>
      </section>

      <a className="next" href={`#${next.id}`}>
        <span>Next project</span>
        <strong>{next.name}</strong>
        <span>{next.lead}</span>
      </a>
    </article>
  );
};

export default ProjectPage;
