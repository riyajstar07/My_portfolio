// Three skill lines. Every project sits where the lines it uses cross.
const lines = [
  { id: "ai", d: "M60 430H660" },
  { id: "blue", d: "M660 90H450L180 360V560" },
  { id: "pink", d: "M60 90H250L520 360V560" },
];

const stations = [
  { x: 60, y: 90, name: "React", tx: 48, ty: 128, anchor: "start" },
  { x: 180, y: 90, name: "Next.js", tx: 180, ty: 128, minor: true },
  { x: 450, y: 290, name: "TypeScript", tx: 474, ty: 290, anchor: "start" },
  { x: 660, y: 90, name: "Spring Boot", tx: 672, ty: 128, anchor: "end" },
  { x: 520, y: 90, name: "MySQL", tx: 520, ty: 128, minor: true },
  { x: 250, y: 290, name: "Node.js", tx: 226, ty: 290, anchor: "end" },
  { x: 60, y: 430, name: "RAG", tx: 48, ty: 396, anchor: "start" },
  { x: 350, y: 430, name: "MCP", tx: 350, ty: 396 },
  { x: 660, y: 430, name: "Groq", tx: 672, ty: 396, anchor: "end" },
  { x: 180, y: 560, name: "MongoDB", tx: 206, ty: 560, anchor: "start" },
];

const places = [
  { x: 350, y: 190, name: "WasteRoute", href: "#wasteroute", tx: 388 },
  { x: 180, y: 430, name: "AURA", href: "#aura", tx: 206, dy: 42 },
  { x: 520, y: 430, name: "TrustLance", href: "#trustlance", tx: 546, dy: 42 },
  { x: 520, y: 560, name: "BarterNow", href: "#experience", tx: 546, small: true },
];

const RouteMap = () => (
  <svg className="map" viewBox="30 20 680 570" role="group" aria-label="Map of my skills and projects">
    {lines.map(({ id, d }) => (
      <path key={id} id={`line-${id}`} className={`line line-${id}`} d={d} />
    ))}
    {lines.map(({ id }, i) => (
      <circle key={id} className="train" r="6">
        <animateMotion dur={`${15 + i * 3}s`} repeatCount="indefinite" keyPoints="0;1;0" keyTimes="0;.5;1" calcMode="linear">
          <mpath href={`#line-${id}`} />
        </animateMotion>
      </circle>
    ))}

    <text className="line-name pink" x="48" y="52">Frontend</text>
    <text className="line-name blue" x="672" y="52" textAnchor="end">Backend</text>
    <text className="line-name yellow" x="48" y="474">AI</text>

    {stations.map(({ x, y, name, tx, ty, anchor = "middle", minor }) => (
      <g key={name} className={minor ? "station minor" : "station"}>
        <circle cx={x} cy={y} r="8" />
        <text x={tx} y={ty} textAnchor={anchor} dominantBaseline="middle">{name}</text>
      </g>
    ))}

    {places.map(({ x, y, name, href, tx, dy = 0, small }) => (
      <a key={name} href={href} className={small ? "place small" : "place"}>
        <circle className="hit" cx={x} cy={y} r="34" />
        <circle className="ring" cx={x} cy={y} r={small ? 13 : 19} />
        <text x={tx} y={y + dy} dominantBaseline="middle">{name}</text>
      </a>
    ))}
  </svg>
);

export default RouteMap;
