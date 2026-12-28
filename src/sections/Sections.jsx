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

export const Contact = () => {
  const [status, setStatus] = useState("");
  const copy = async () => {
    try {
      await navigator.clipboard.writeText(links.email);
      setStatus("Email address copied.");
    } catch {
      setStatus("Couldn't copy. Select the address above instead.");
    }
  };

  return (
    <section id="contact" className="contact">
      <h2>Hiring, or building something? Write to me.</h2>
      <a className="email" href={`mailto:${links.email}`}>{links.email}</a>
      <div className="actions">
        <button type="button" className="btn solid" onClick={copy}>Copy email</button>
        <a className="btn" href={links.linkedin} target="_blank" rel="noreferrer">LinkedIn</a>
        <a className="btn" href={links.github} target="_blank" rel="noreferrer">GitHub</a>
        <a className="btn" href={links.instagram} target="_blank" rel="noreferrer">Instagram</a>
        <a className="btn" href={links.youtube} target="_blank" rel="noreferrer">YouTube</a>
      </div>
      <p className="status" role="status">{status}</p>
      <div className="creator">
        <p className="lead">I&rsquo;m also a photographer and content creator.</p>
        <a className="btn" href={links.photography} target="_blank" rel="noreferrer">See my photography portfolio</a>
      </div>
      <footer>© {new Date().getFullYear()} Riya Jaiswal, Ghaziabad (Delhi NCR), India</footer>
    </section>
  );
};
