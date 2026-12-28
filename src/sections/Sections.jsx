import { useState } from "react";
import { awards, campus, certificates, jobs, links, skills } from "../content";

export const Experience = () => (
  <section id="experience" className="stop">
    <h2>Experience</h2>
    <div className="jobs">
      {jobs.map(({ org, role, dates, points }) => (
        <article key={org} className="job">
          <header>
            <h3>{org}</h3>
            <p>{role}</p>
            <p className="dates">{dates}</p>
          </header>
          <ul>{points.map((p) => <li key={p}>{p}</li>)}</ul>
        </article>
      ))}
    </div>
    <h3 className="sub">On campus</h3>
    <div className="campus">
      {campus.map(({ org, role, dates, note }) => (
        <article key={org}>
          <h4>{org}</h4>
          <p className="dates">{role}, {dates}</p>
          <p>{note}</p>
        </article>
      ))}
    </div>
  </section>
);

export const Awards = () => (
  <section id="awards" className="stop">
    <h2>Awards</h2>
    <ul className="awards">
      {awards.map(({ result, of, name, note }) => (
        <li key={name}>
          <p className="result"><strong>{result}</strong> {of}</p>
          <div>
            <h3>{name}</h3>
            <p>{note}</p>
          </div>
        </li>
      ))}
    </ul>
  </section>
);

export const Skills = () => (
  <section id="skills" className="stop">
    <h2>Skills</h2>
    <div className="skills">
      {skills.map(({ line, tone, items }) => (
        <div key={line} className={`skill-line ${tone}`}>
          <h3>{line}</h3>
          <ul>{items.map((s) => <li key={s}>{s}</li>)}</ul>
        </div>
      ))}
    </div>
    <p className="certs">
      <strong>Certificates:</strong>{" "}
      {certificates.map(({ name, link }, i) => (
        <span key={name}>
          {i > 0 && "; "}
          {link ? <a href={link} target="_blank" rel="noreferrer">{name}</a> : name}
        </span>
      ))}
      .
    </p>
  </section>
);

export const Resume = () => (
  <section id="resume" className="stop">
    <h2>Resume</h2>
    <div className="ticket">
      <div>
        <p className="lead">One page, updated December 2026.</p>
        <p>B.Tech CSE (Data Science), ABES Engineering College, 2023 to 2027. CGPA 7.4/10.</p>
      </div>
      <div className="actions">
        <a className="btn solid" href={links.resume} download="Riya_Jaiswal_Resume.pdf">Download PDF</a>
        <a className="btn" href={links.resume} target="_blank" rel="noreferrer">View in browser</a>
      </div>
    </div>
  </section>
);

const profiles = [
  ["LinkedIn", "riyajstar07", links.linkedin],
  ["GitHub", "riyajstar07", links.github],
  ["Instagram", "@riyajstar_7x", links.instagram],
  ["YouTube", "@riyajstar_7x", links.youtube],
];

const photos = [
  ["/images/photo-sunset.webp", 540, 960, "Sunset over the hills"],
  ["/images/photo-concert.webp", 540, 937, "Riya shooting at a concert"],
  ["/images/photo-fireworks.webp", 540, 854, "Fireworks over a concert stage"],
];

export const Contact = () => {
  const [status, setStatus] = useState("");
  const copy = async () => {
    try {
      await navigator.clipboard.writeText(links.email);
      setStatus("Copied");
    } catch {
      setStatus("Select it to copy");
    }
  };

  return (
    <section id="contact" className="contact">
      <div className="contact-inner">
        <div className="write">
          <h2>Hiring, or building something? Write to me.</h2>
          <div className="email">
            <a href={`mailto:${links.email}`}>{links.email}</a>
            <button type="button" className="btn solid" onClick={copy}>
              <span role="status">{status || "Copy email"}</span>
            </button>
          </div>
          <ul className="profiles">
            {profiles.map(([name, handle, url]) => (
              <li key={name}>
                <a href={url} target="_blank" rel="noreferrer"><strong>{name}</strong><span>{handle}</span></a>
              </li>
            ))}
          </ul>
        </div>
        <a className="creator" href={links.photography} target="_blank" rel="noreferrer">
          <div className="photos">
            {photos.map(([src, w, h, alt]) => <img key={src} src={src} width={w} height={h} alt={alt} loading="lazy" />)}
          </div>
          <p className="lead">I&rsquo;m also a photographer and content creator.</p>
          <span className="more">See my photography portfolio</span>
        </a>
      </div>
      <footer>© {new Date().getFullYear()} Riya Jaiswal, Ghaziabad (Delhi NCR), India</footer>
    </section>
  );
};
