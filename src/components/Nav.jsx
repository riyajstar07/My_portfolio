import { useEffect, useState } from "react";
import { stops } from "../content";

// The current stop is the last section whose top has passed the upper third of the screen.
const findCurrent = () => {
  const atEnd = window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 4;
  if (atEnd) return stops.length - 1;
  let current = 0;
  stops.forEach(({ id }, i) => {
    const el = document.getElementById(id);
    if (el && el.getBoundingClientRect().top <= window.innerHeight / 3) current = i;
  });
  return current;
};

const Nav = () => {
  const [current, setCurrent] = useState(0);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const update = () => setCurrent(findCurrent());
    const onKey = (e) => e.key === "Escape" && setOpen(false);
    update();
    window.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update);
    window.addEventListener("keydown", onKey);
    return () => {
      window.removeEventListener("scroll", update);
      window.removeEventListener("resize", update);
      window.removeEventListener("keydown", onKey);
    };
  }, []);

  return (
    <header className="nav">
      <a href="#start" className="nav-name">Riya Jaiswal</a>
      <button
        type="button"
        className="nav-toggle"
        aria-expanded={open}
        aria-controls="stops"
        onClick={() => setOpen(!open)}
      >
        <span className="dot" aria-hidden="true" />
        {open ? "Close" : stops[current].name}
      </button>
      <nav id="stops" className={open ? "open" : ""} aria-label="Sections">
        <ol>
          {stops.map(({ id, name }, i) => (
            <li key={id} className={i <= current ? "passed" : ""}>
              <a
                href={`#${id}`}
                aria-current={i === current ? "location" : undefined}
                onClick={() => setOpen(false)}
              >
                <span className="dot" aria-hidden="true" />
                {name}
              </a>
            </li>
          ))}
        </ol>
      </nav>
    </header>
  );
};

export default Nav;
