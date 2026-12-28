import { useState } from "react";
import { links } from "../content";

const Links = ({ items }) => (
  <div className="actions">
    {items.map(([label, href], i) => (
      <a key={label} className={i === 0 ? "btn solid" : "btn"} href={href} target="_blank" rel="noreferrer">
        {label}
      </a>
    ))}
  </div>
);

// Same thresholds the app uses: green under 60, yellow under 80, red from 80.
const fillState = (fill) => {
  if (fill >= 100) return ["#E4572E", "Full", "The zone's truck gets a second alert. If the point stays red for 4 hours, the admin is told."];
  if (fill >= 80) return ["#E4572E", "Red", "The clearing truck for this zone gets an alert."];
  if (fill >= 60) return ["#F2B632", "Yellow", "Filling up. Drivers can still reserve the space that is left."];
  return ["#4FB477", "Green", "Drivers see the free space on the map and can hold it for 30 minutes."];
};

const FillDemo = () => {
  const [fill, setFill] = useState(45);
  const [color, state, text] = fillState(fill);
  const height = fill * 0.88;

  return (
    <div className="fill-demo">
      <svg viewBox="0 0 100 120" aria-hidden="true">
        <defs>
          <clipPath id="bin"><path d="M14 26h72l-7 82a6 6 0 0 1-6 6H27a6 6 0 0 1-6-6z" /></clipPath>
        </defs>
        <g clipPath="url(#bin)">
          <rect x="0" y="26" width="100" height="90" fill="#fff" />
          <rect className="level" x="0" y={114 - height} width="100" height={height} fill={color} />
        </g>
        <rect x="8" y="14" width="84" height="9" rx="4.5" fill="#fff" />
        <rect x="38" y="4" width="24" height="8" rx="4" fill="#fff" />
        <text x="50" y="78" textAnchor="middle">{fill}%</text>
      </svg>
      <div>
        <label htmlFor="fill">Drag to fill a dumping point</label>
        <input id="fill" type="range" min="0" max="100" value={fill} onChange={(e) => setFill(Number(e.target.value))} />
        <p aria-live="polite"><strong>{state}.</strong> {text}</p>
      </div>
    </div>
  );
};

const agents = [
  { id: "risk", name: "Risk", step: 1 },
  { id: "quant", name: "Quant", step: 2 },
  { id: "strategy", name: "Strategy", step: 2 },
  { id: "action", name: "Action", step: 3 },
  { id: "communication", name: "Communication", step: 4 },
];

const AgentDemo = () => {
  const [complex, setComplex] = useState(true);
  return (
    <div className="agent-demo">
      <div className="switch" role="group" aria-label="Question type">
        <button type="button" aria-pressed={!complex} onClick={() => setComplex(false)}>Simple question</button>
        <button type="button" aria-pressed={complex} onClick={() => setComplex(true)}>Complex question</button>
      </div>
      {complex ? (
        <ol className="agents">
          {[1, 2, 3, 4].map((step) => (
            <li key={step}>
              {agents.filter((a) => a.step === step).map((a) => <span key={a.id}>{a.name}</span>)}
            </li>
          ))}
        </ol>
      ) : (
        <ol className="agents">
          <li><span>First agent</span></li>
          <li><span>Second agent</span></li>
        </ol>
      )}
      <p aria-live="polite">
        {complex
          ? "All five agents run. Quant and Strategy work at the same time, and each step reads what the earlier ones wrote."
          : "The orchestrator picks two agents that suit the question and runs them one after the other."}
      </p>
    </div>
  );
};

const Projects = () => (
  <section id="projects" className="stop">
    <h2>Projects</h2>

    <article id="wasteroute" className="project waste">
      <div className="project-copy">
        <h3>WasteRoute</h3>
        <p className="lead">Waste vans check how full a dumping point is before they drive to it.</p>
        <p>
          I built this one alone. Drivers see live fill levels on a map, reserve space, and check in by scanning
          the point&rsquo;s QR code. Citizens report dumped waste with a photo, and societies or hotels can call a van
          to the gate and keep a monthly record.
        </p>
        <ul>
          <li>Two vans can&rsquo;t take the last space: reserving locks the point&rsquo;s row in the database.</li>
          <li>Scheduled jobs free expired holds every 30 seconds and escalate points nobody clears.</li>
          <li>Every screen works in Hindi and English, with a Hindi voice helper for drivers.</li>
        </ul>
        <p className="stack">Spring Boot, Java 21, MySQL, React, Leaflet, Claude API</p>
        <Links items={[["Open WasteRoute", "https://waste-route.vercel.app"], ["Code", "https://github.com/riyajstar07/WasteRoute"]]} />
        <p className="note">The API sleeps when idle, so the first load can take a minute or two.</p>
      </div>
      <div className="screens">
        <img className="desk" src="/images/wasteroute-admin.webp" width="968" height="606" loading="lazy" alt="WasteRoute admin dashboard with a map of points and the busiest points this week" />
        <img className="phone" src="/images/wasteroute-driver.webp" width="508" height="1100" loading="lazy" alt="WasteRoute driver screen: nearby points on a map with Reserve buttons" />
      </div>
      <FillDemo />
    </article>

    <article id="aura" className="project aura">
      <div className="project-copy">
        <h3>AURA</h3>
        <p className="lead">A personal-finance assistant where five AI agents work on the same question.</p>
        <p>
          Co-designed and built in a team of four. It has RAG search, LangSmith tracing and an MCP server with six
          financial-data tools, running on demo data. It took us to the finals of Google Cloud Agentic AI Day 2025.
        </p>
        <p className="stack">Node.js, Azure OpenAI (GPT-4.1), LangChain, MongoDB, Socket.IO</p>
        <Links
          items={[
            ["Open AURA", "https://aura-finance-ai-in.azurewebsites.net"],
            ["Watch the demo", "https://www.youtube.com/watch?v=3q4uTliRNr8"],
            ["Code", "https://github.com/Aryanjstar/AURA---THE-FINANCE-AI"],
          ]}
        />
      </div>
      <AgentDemo />
    </article>

    <article id="trustlance" className="project trust">
      <div className="project-copy">
        <h3>TrustLance</h3>
        <p className="lead">A freelance marketplace that holds the payment until the work is checked.</p>
        <p>
          Built in a team of three at SGU Hackathon 2.0, on the Sepolia test network. I wrote the AI validator that
          asks a Groq model for a verdict on each milestone and records it through an oracle contract.
        </p>
        <p className="stack">Next.js, TypeScript, Wagmi, Ethers.js, Groq</p>
        <Links items={[["Open TrustLance", "https://trustlance-nine.vercel.app"], ["Code", "https://github.com/riyajstar07/TrustLance"]]} />
      </div>
      <ol className="escrow">
        <li><strong>Lock</strong> The client puts the milestone payment in escrow.</li>
        <li><strong>Submit</strong> The freelancer sends the work.</li>
        <li><strong>Check</strong> The AI validator returns a verdict as JSON, saved on-chain.</li>
        <li><strong>Dispute</strong> If they disagree, the DAO votes.</li>
      </ol>
    </article>

    <p className="also">
      I&rsquo;m also a photographer and content creator. I made{" "}
      <a href={links.photography} target="_blank" rel="noreferrer">my photography site</a> in plain HTML, CSS and
      JavaScript (<a href={links.photographyCode} target="_blank" rel="noreferrer">code</a>).
    </p>
  </section>
);

export default Projects;
