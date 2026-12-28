import { useState } from "react";

// Three skill lines. Every project sits where the lines it uses cross.
const lines = [
  { id: "ai", name: "AI", d: "M60 430H660", x: 48, y: 476 },
  { id: "backend", name: "Backend", d: "M660 90H450L180 360V560", x: 672, y: 52, anchor: "end" },
  { id: "frontend", name: "Frontend", d: "M60 90H250L520 360V560", x: 48, y: 52 },
];

const stations = [
  { x: 60, y: 90, name: "React", on: ["frontend"], used: "WasteRoute", tx: 48, ty: 128, anchor: "start" },
  { x: 180, y: 90, name: "Next.js", on: ["frontend"], used: "TrustLance, BarterNow", tx: 180, ty: 128, minor: true },
  { x: 450, y: 290, name: "TypeScript", on: ["frontend"], used: "TrustLance", tx: 474, ty: 290, anchor: "start" },
  { x: 660, y: 90, name: "Spring Boot", on: ["backend"], used: "WasteRoute", tx: 672, ty: 128, anchor: "end" },
  { x: 520, y: 90, name: "MySQL", on: ["backend"], used: "WasteRoute", tx: 520, ty: 128, minor: true },
  { x: 250, y: 290, name: "Node.js", on: ["backend"], used: "AURA", tx: 226, ty: 290, anchor: "end" },
  { x: 60, y: 430, name: "RAG", on: ["ai"], used: "AURA", tx: 48, ty: 396, anchor: "start" },
  { x: 350, y: 430, name: "MCP", on: ["ai"], used: "AURA", tx: 350, ty: 396 },
  { x: 660, y: 430, name: "Groq", on: ["ai"], used: "TrustLance", tx: 672, ty: 396, anchor: "end" },
  { x: 180, y: 560, name: "MongoDB", on: ["backend"], used: "AURA", tx: 206, ty: 560, anchor: "start" },
];

const places = [
  { x: 350, y: 190, name: "WasteRoute", href: "#wasteroute", on: ["frontend", "backend"], stack: "Spring Boot, MySQL, React", tx: 388 },
  { x: 180, y: 430, name: "AURA", href: "#aura", on: ["backend", "ai"], stack: "Node.js, Azure OpenAI, MCP, RAG", tx: 206, dy: 42 },
  { x: 520, y: 430, name: "TrustLance", href: "#trustlance", on: ["frontend", "ai"], stack: "Next.js, TypeScript, Ethers.js, Groq", tx: 546, dy: 42 },
  { x: 520, y: 560, name: "BarterNow", href: "#experience", on: ["frontend"], stack: "Next.js internship, 2026", tx: 546, small: true },
];

const RouteMap = () => {
  const [picked, setPicked] = useState(null);
  const dim = (on) => (picked && !on.some((id) => picked.on.includes(id)) ? " dim" : "");
  const pick = (item) => ({ onPointerEnter: () => setPicked(item), onPointerLeave: () => setPicked(null) });

  return (
    <figure className="map-panel">
      <svg className="map" viewBox="30 20 680 570" role="group" aria-label="Map of my skills and projects">
        {lines.map(({ id, d }) => (
          <g key={id} className={`route ${id}${dim([id])}`}>
            <path className="halo" d={d} />
            <path id={`line-${id}`} className="line" d={d} />
          </g>
        ))}
        {lines.flatMap(({ id }, i) =>
          [0, 1].map((n) => (
            <circle key={id + n} className={`packet${dim([id])}`} r="5">
              <animateMotion dur={`${9 + i * 2}s`} begin={`${n * -(4 + i)}s`} repeatCount="indefinite" keyPoints={n ? "1;0" : "0;1"} keyTimes="0;1" calcMode="linear">
                <mpath href={`#line-${id}`} />
              </animateMotion>
            </circle>
          ))
        )}

        {lines.map((l) => (
          <text key={l.id} className={`line-name ${l.id}${dim([l.id])}`} x={l.x} y={l.y} textAnchor={l.anchor} {...pick({ name: `${l.name} line`, on: [l.id], detail: places.filter((p) => p.on.includes(l.id)).map((p) => p.name).join(", ") })}>
            {l.name}
          </text>
        ))}

        {stations.map((s) => (
          <g key={s.name} className={`station${s.minor ? " minor" : ""}${dim(s.on)}`} {...pick({ name: s.name, on: s.on, detail: `used in ${s.used}` })}>
            <circle className="hit" cx={s.x} cy={s.y} r="26" />
            <circle className="mark" cx={s.x} cy={s.y} r="8" />
            <text x={s.tx} y={s.ty} textAnchor={s.anchor || "middle"} dominantBaseline="middle">{s.name}</text>
          </g>
        ))}

        {places.map((p) => {
          const item = { name: p.name, on: p.on, detail: p.stack };
          return (
            <a key={p.name} href={p.href} className={`place${p.small ? " small" : ""}${dim(p.on)}`} {...pick(item)} onFocus={() => setPicked(item)} onBlur={() => setPicked(null)}>
              <circle className="hit" cx={p.x} cy={p.y} r="34" />
              <circle className="ring" cx={p.x} cy={p.y} r={p.small ? 13 : 19} />
              <text x={p.tx} y={p.y + (p.dy || 0)} dominantBaseline="middle">{p.name}</text>
            </a>
          );
        })}
      </svg>
      <figcaption>
        {picked ? <><strong>{picked.name}</strong> {picked.detail}</> : "Projects sit where the lines they use cross. Tap a project to read about it."}
      </figcaption>
    </figure>
  );
};

export default RouteMap;
