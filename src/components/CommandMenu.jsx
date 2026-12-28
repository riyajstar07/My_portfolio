import { useEffect, useRef, useState } from "react";
import { links, stops } from "../content";
import { projects } from "../projects";

const go = (href) => () => { window.location.hash = href; };
const open = (url) => () => { window.open(url, "_blank", "noopener"); };

const CommandMenu = ({ theme, toggleTheme, close }) => {
  const dialog = useRef(null);
  const [query, setQuery] = useState("");
  const [index, setIndex] = useState(0);

  useEffect(() => {
    dialog.current.showModal();
  }, []);

  const commands = [
    { name: "Go to the top", hint: "#start", run: go("start") },
    ...stops.map(({ id, name }) => ({ name: `Go to ${name}`, hint: `#${id}`, run: go(id) })),
    ...projects.flatMap(({ id, name, live, code }) => [
      { name: `About ${name}`, hint: "project page", run: go(id) },
      { name: `Open ${name}`, hint: "live app", run: open(live) },
      { name: `${name} code`, hint: "GitHub", run: open(code) },
    ]),
    { name: "Open resume", hint: "PDF", run: open(links.resume) },
    { name: `Switch to ${theme === "dark" ? "light" : "dark"} mode`, hint: "theme", run: toggleTheme },
    { name: "Email Riya", hint: links.email, run: () => { window.location.href = `mailto:${links.email}`; } },
    { name: "Photography portfolio", hint: "website", run: open(links.photography) },
  ];
  const found = commands.filter((c) => `${c.name} ${c.hint}`.toLowerCase().includes(query.trim().toLowerCase()));

  const run = (command) => {
    if (!command) return;
    close();
    command.run();
  };

  const onKeyDown = (e) => {
    if (e.key === "Enter") {
      e.preventDefault();
      run(found[index]);
    }
    if (!found.length || (e.key !== "ArrowDown" && e.key !== "ArrowUp")) return;
    e.preventDefault();
    const next = (index + (e.key === "ArrowDown" ? 1 : -1) + found.length) % found.length;
    setIndex(next);
    document.getElementById(`command-${next}`)?.scrollIntoView({ block: "nearest" });
  };

  return (
    <dialog
      ref={dialog}
      className="menu"
      aria-label="Command menu"
      onClose={close}
      onClick={(e) => e.target === dialog.current && close()}
    >
      <input
        autoFocus
        type="text"
        role="combobox"
        aria-expanded="true"
        aria-controls="commands"
        aria-activedescendant={found.length ? `command-${index}` : undefined}
        aria-label="Search commands"
        placeholder="Type a project, section or action"
        value={query}
        onChange={(e) => { setQuery(e.target.value); setIndex(0); }}
        onKeyDown={onKeyDown}
      />
      <ul id="commands" role="listbox" aria-label="Commands">
        {found.map((c, i) => (
          <li
            key={c.name}
            id={`command-${i}`}
            role="option"
            aria-selected={i === index}
            onPointerMove={() => setIndex(i)}
            onClick={() => run(c)}
          >
            {c.name}<span>{c.hint}</span>
          </li>
        ))}
      </ul>
      {!found.length && <p>Nothing matches &ldquo;{query}&rdquo;. Try &ldquo;resume&rdquo; or a project name.</p>}
    </dialog>
  );
};

export default CommandMenu;
