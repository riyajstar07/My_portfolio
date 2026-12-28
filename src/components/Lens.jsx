import { useRef, useState } from "react";

// Two layers of the same size: what you see, and what runs behind it.
// The lens is a circle cut out of the back layer. It drifts until someone moves it.
const Lens = ({ front, back, className = "", children }) => {
  const stage = useRef(null);
  const [held, setHeld] = useState(false);
  const [all, setAll] = useState(false);

  const move = (e) => {
    const box = stage.current.getBoundingClientRect();
    stage.current.style.setProperty("--x", `${((e.clientX - box.left) / box.width) * 100}%`);
    stage.current.style.setProperty("--y", `${((e.clientY - box.top) / box.height) * 100}%`);
    setHeld(true);
  };

  return (
    <div className={`lens ${className}`}>
      <div ref={stage} className={`stage${held ? " held" : ""}${all ? " all" : ""}`} onPointerDown={move} onPointerMove={move}>
        <div className="layer">{front}</div>
        <div className="layer behind-layer">{back}</div>
        <span className="ring" aria-hidden="true" />
      </div>
      <div className="lens-bar">
        <div>{children}</div>
        <button type="button" className="btn" aria-pressed={all} onClick={() => setAll(!all)}>
          {all ? "Show the app" : "Show all the code"}
        </button>
      </div>
    </div>
  );
};

export default Lens;
