import { FillDemo, LockDemo, OracleDemo, TraceDemo } from "../components/Demos";
import { projectLinks } from "../content";

const Links = ({ name, live, demo, code }) => (
  <div className="actions">
    <a className="btn solid" href={live} target="_blank" rel="noreferrer">Open {name}</a>
    {demo && <a className="btn" href={demo} target="_blank" rel="noreferrer">Watch the demo</a>}
    <a className="btn" href={code} target="_blank" rel="noreferrer">Code</a>
  </div>
);

const Stack = ({ items }) => <ul className="stack">{items.map((s) => <li key={s}>{s}</li>)}</ul>;

// Values from WasteRoute's application.yml and Jobs.java.
const rules = [
  ["hold", "30 min", "a reserved space is kept"],
  ["expire", "every 30 s", "old holds are freed"],
  ["check-in", "within 200 m", "GPS and the QR code must match"],
  ["predict", "every 5 min", "when each point will be full"],
  ["escalate", "after 4 h", "red points reach the admin"],
];

const Projects = () => (
  <section id="projects" className="stop">
    <h2>Projects</h2>

    <article id="wasteroute" className="project waste">
      <div className="project-copy">
        <h3>WasteRoute</h3>
        <p className="lead">Waste vans check how full a dumping point is before they drive to it.</p>
        <p>
          I built this one alone. Drivers see live fill levels on a map, reserve space, and check in by scanning the
          point&rsquo;s QR code. Citizens report dumped waste with a photo, and societies or hotels can call a van to the
          gate and keep a monthly record.
        </p>
        <p>Every screen works in Hindi and English, with a Hindi voice helper for drivers who find typing hard.</p>
        <Stack items={["Spring Boot", "Java 21", "MySQL", "React", "Leaflet", "Claude API"]} />
        <Links name="WasteRoute" {...projectLinks.wasteroute} />
        <p className="soft small">The API sleeps when idle, so the first load can take a minute or two.</p>
      </div>
      <div className="screens">
        <img className="desk" src="/images/wasteroute-admin.webp" width="968" height="606" loading="lazy" alt="WasteRoute admin dashboard with a map of points and the busiest points this week" />
        <img className="phone" src="/images/wasteroute-driver.webp" width="508" height="1100" loading="lazy" alt="WasteRoute driver screen: nearby points on a map with Reserve buttons" />
      </div>
      <div className="demos">
        <LockDemo />
        <FillDemo />
        <dl className="specs">
          {rules.map(([key, value, text]) => (
            <div key={key}><dt>{key}</dt><dd><strong>{value}</strong>{text}</dd></div>
          ))}
        </dl>
      </div>
    </article>

    <article id="aura" className="project aura">
      <div className="project-copy">
        <h3>AURA</h3>
        <p className="lead">A personal-finance assistant where five AI agents work on the same question.</p>
        <p>
          Co-designed and built in a team of four. It has RAG search, LangSmith tracing and an MCP server with six
          financial-data tools, running on demo data. It took us to the finals of Google Cloud Agentic AI Day 2025.
        </p>
        <Stack items={["Node.js", "Azure OpenAI (GPT-4.1)", "LangChain", "MongoDB", "Socket.IO"]} />
        <Links name="AURA" {...projectLinks.aura} />
      </div>
      <TraceDemo />
    </article>

    <article id="trustlance" className="project trust">
      <div className="project-copy">
        <h3>TrustLance</h3>
        <p className="lead">A freelance marketplace that holds each milestone&rsquo;s payment in escrow.</p>
        <p>
          Built in a team of three at SGU Hackathon 2.0, on the Sepolia test network. Disputes go to a DAO vote. I wrote
          the validator that asks a Groq model to review a milestone and writes the result to an oracle contract.
        </p>
        <Stack items={["Next.js", "TypeScript", "Wagmi", "Ethers.js", "Groq"]} />
        <Links name="TrustLance" {...projectLinks.trustlance} />
      </div>
      <OracleDemo />
    </article>
  </section>
);

export default Projects;
