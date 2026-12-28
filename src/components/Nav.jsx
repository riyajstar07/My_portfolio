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

const isMac = /Mac|iPhone|iPad/.test(navigator.platform);

const Icon = ({ d }) => (
  <svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <path d={d} />
  </svg>
);

const sun = "M12 8a4 4 0 1 0 0 8 4 4 0 0 0 0-8zM12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4";
const moon = "M20 14.5A8.5 8.5 0 0 1 9.5 4a8.5 8.5 0 1 0 10.5 10.5z";
const search = "M11 4a7 7 0 1 0 0 14 7 7 0 0 0 0-14zM20 20l-4-4";

const Nav = ({ theme, toggleTheme, openMenu, onProject }) => {
  const [section, setSection] = useState(0);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const update = () => setSection(findCurrent());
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
  }, [onProject]);

  // A project page belongs to the Projects stop.
  const current = onProject ? stops.findIndex(({ id }) => id === "projects") : section;

  return (
    <header className="nav">
      <a href="#start" className="nav-name">Riya Jaiswal</a>
      <div className="tools">
        <button type="button" className="tool search" onClick={openMenu} aria-label="Open command menu">
          <Icon d={search} />
          <kbd>{isMac ? "⌘" : "Ctrl"} K</kbd>
        </button>
        <button
          type="button"
          className="tool"
          onClick={toggleTheme}
          aria-label={`Switch to ${theme === "dark" ? "light" : "dark"} mode`}
          title={`Switch to ${theme === "dark" ? "light" : "dark"} mode`}
        >
          <Icon d={theme === "dark" ? sun : moon} />
        </button>
      </div>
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
