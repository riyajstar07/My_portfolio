import { useRef } from "react";
import { links } from "../content";

// The headline, and behind it the markup it is made of. The lens shows the markup:
// it slides in once when the page opens, then follows the pointer.
const Hero = () => {
  const title = useRef(null);

  const follow = (e) => {
    if (e.pointerType === "touch") return;
    const box = title.current.getBoundingClientRect();
    title.current.style.setProperty("--x", `${((e.clientX - box.left) / box.width) * 100}%`);
    // Not past the last line, so the lens never covers the text below
    title.current.style.setProperty("--y", `${Math.min((e.clientY - box.top) / box.height, 0.7) * 100}%`);
    title.current.classList.add("following");
  };

  return (
    <section id="start" className="hero">
      <div className="headline" ref={title} onPointerMove={follow}>
        <h1>
          <span className="line">Riya Jaiswal builds </span>
          <span className="line">the part you see, </span>
          <span className="line quiet">and the part you don&rsquo;t.</span>
        </h1>
        <div className="source" aria-hidden="true">
          <span className="line"><i>&lt;h1&gt;</i>Riya Jaiswal builds</span>
          <span className="line">the part you see, <i>&lt;span&gt;</i></span>
          <span className="line">and the part you don&rsquo;t.<i>&lt;/span&gt;&lt;/h1&gt;</i></span>
        </div>
        <span className="ring" aria-hidden="true" />
      </div>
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
};

export default Hero;
