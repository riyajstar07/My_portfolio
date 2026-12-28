import { useEffect, useState } from "react";

const calm = () => window.matchMedia("(prefers-reduced-motion: reduce)").matches;

// Shows every step at rest, and plays them one by one when asked.
const useSteps = (total) => {
  const [shown, setShown] = useState(total);
  useEffect(() => {
    if (shown >= total) return undefined;
    const timer = setTimeout(() => setShown((n) => n + 1), 750);
    return () => clearTimeout(timer);
  }, [shown, total]);
  return [shown, () => setShown(calm() ? total : 0)];
};

const Choice = ({ label, options, value, onChange }) => (
  <div className="choice" role="group" aria-label={label}>
    {options.map(([id, text]) => (
      <button key={id} type="button" aria-pressed={value === id} onClick={() => onChange(id)}>{text}</button>
    ))}
  </div>
);

// The same order of work as ReservationService.reserve in WasteRoute.
const races = {
  on: {
    steps: [
      ["a", "POST /reservations"],
      ["b", "POST /reservations"],
      ["a", "SELECT … FOR UPDATE", "row locked"],
      ["b", "SELECT … FOR UPDATE", "waiting", "wait"],
      ["a", "1.5 t free, needs 1 t"],
      ["a", "saved, held for 30 min", "", "ok"],
      ["b", "gets the lock, 0.5 t free"],
      ["b", "409 NO_SPACE", "+ nearest points", "bad"],
    ],
    result: "One van gets the space. The other is told straight away and sent to the nearest point with room.",
  },
  off: {
    steps: [
      ["a", "POST /reservations"],
      ["b", "POST /reservations"],
      ["a", "SELECT …", "1.5 t free"],
      ["b", "SELECT …", "1.5 t free"],
      ["a", "saved, held for 30 min", "", "ok"],
      ["b", "saved, held for 30 min", "", "bad"],
    ],
    result: "Both vans read the same free space, so 2 t is promised where 1.5 t fits. This is the bug the lock prevents.",
  },
};

export const LockDemo = () => {
  const [lock, setLock] = useState("on");
  const { steps, result } = races[lock];
  const [shown, play] = useSteps(steps.length);
  const change = (id) => { setLock(id); play(); };

  return (
    <section className="demo" aria-label="Simulation of two vans reserving the last space">
      <header>
        <h4>Two vans, one last space</h4>
        <div className="demo-tools">
          <Choice label="Row lock" options={[["on", "Lock on"], ["off", "Lock off"]]} value={lock} onChange={change} />
          <button type="button" className="run" onClick={play}>Run</button>
        </div>
      </header>
      <div className="lanes">
        <p className="lane-a">Van A</p>
        <p className="lane-b">Van B</p>
        {steps.map(([lane, text, extra, state], i) => (
          <p key={lock + i} className={`step lane-${lane} ${state || ""} ${i < shown ? "on" : ""}`} style={{ gridRow: i + 2 }}>
            {text}{extra && <small>{extra}</small>}
          </p>
        ))}
      </div>
      <p className="demo-note">{result}</p>
    </section>
  );
};

// Same thresholds the app uses: green under 60, yellow under 80, red from 80.
const fillState = (fill) => {
  if (fill >= 100) return ["var(--bad)", "Full", "Second alert to the truck. Red for 4 hours tells the admin."];
  if (fill >= 80) return ["var(--bad)", "Red", "The clearing truck for this zone gets an alert."];
  if (fill >= 60) return ["var(--yellow)", "Yellow", "Filling up. Drivers can still reserve what is left."];
  return ["var(--ok)", "Green", "Drivers see the space and can hold it for 30 minutes."];
};

export const FillDemo = () => {
  const [fill, setFill] = useState(72);
  const [color, state, text] = fillState(fill);
  const height = fill * 0.88;

  return (
    <section className="demo fill" aria-label="Fill level demo">
      <header><h4>What a fill level triggers</h4></header>
      <div className="bin">
        <svg viewBox="0 0 100 120" aria-hidden="true">
          <defs><clipPath id="bin"><path d="M14 26h72l-7 82a6 6 0 0 1-6 6H27a6 6 0 0 1-6-6z" /></clipPath></defs>
          <g clipPath="url(#bin)">
            <rect className="bin-back" x="0" y="26" width="100" height="90" />
            <rect x="0" y={114 - height} width="100" height={height} fill={color} />
          </g>
          <path className="bin-edge" d="M14 26h72l-7 82a6 6 0 0 1-6 6H27a6 6 0 0 1-6-6zM8 18h84M38 9h24" />
        </svg>
        <output htmlFor="fill">{fill}%</output>
      </div>
      <label htmlFor="fill">Drag to fill the point</label>
      <input id="fill" type="range" min="0" max="100" value={fill} onChange={(e) => setFill(Number(e.target.value))} />
      <p className="demo-note" aria-live="polite"><strong>{state}.</strong> {text}</p>
    </section>
  );
};

// Agent order from AURA's orchestrator. Start and span are positions in the run, not times.
const traces = {
  complex: {
    rows: [["risk", 0, 1], ["quant", 1, 1], ["strategy", 1, 1], ["action", 2, 1], ["communication", 3, 1]],
    note: "All five agents run. Quant and strategy work at the same time, and each step reads what the earlier ones wrote.",
  },
  simple: {
    rows: [["first agent", 0, 2], ["second agent", 2, 2]],
    note: "The orchestrator picks two agents that suit the question and runs them one after the other.",
  },
};

export const TraceDemo = () => {
  const [kind, setKind] = useState("complex");
  const { rows, note } = traces[kind];
  const [shown, play] = useSteps(4);
  const change = (id) => { setKind(id); play(); };

  return (
    <section className="demo" aria-label="Order in which AURA's agents run">
      <header>
        <h4>One question, traced</h4>
        <div className="demo-tools">
          <Choice label="Question type" options={[["simple", "Simple"], ["complex", "Complex"]]} value={kind} onChange={change} />
          <button type="button" className="run" onClick={play}>Run</button>
        </div>
      </header>
      <ul className="trace">
        <li><span>orchestrator</span><div><i className="root on" style={{ gridColumn: "1 / -1" }} /></div></li>
        {rows.map(([name, start, span]) => (
          <li key={kind + name}>
            <span>{name}</span>
            <div><i className={start < shown ? "on" : ""} style={{ gridColumn: `${start + 1} / span ${span}` }} /></div>
          </li>
        ))}
      </ul>
      <p className="demo-note">{note} Bars show order, not measured time.</p>
    </section>
  );
};

const chain = [
  ["event", "ValidationRequested", "The escrow contract asks for a check."],
  ["bot", 'hasRole(AI_BOT_ROLE)', "The oracle wallet must hold the bot role."],
  ["groq", 'response_format: "json_object"', "The model returns a rating from 1 to 5 and a reason."],
  ["tx", "resolveValidation(id, isValid, rating)", "The result is written to the oracle contract."],
];

export const OracleDemo = () => {
  const [shown, play] = useSteps(chain.length);
  return (
    <section className="demo" aria-label="How a milestone reaches the oracle contract">
      <header>
        <h4>From milestone to contract</h4>
        <div className="demo-tools"><button type="button" className="run" onClick={play}>Run</button></div>
      </header>
      <ol className="chain">
        {chain.map(([id, code, text], i) => (
          <li key={id} className={i < shown ? "on" : ""}><code>{code}</code><p>{text}</p></li>
        ))}
      </ol>
    </section>
  );
};
