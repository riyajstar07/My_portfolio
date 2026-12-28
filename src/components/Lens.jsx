import { useCallback, useEffect, useRef, useState } from "react";

// Two layers of the same size: what you see, and what runs behind it.
// The lens is a circle cut out of the back layer. It visits each spot until someone takes over.
// A spot's `at` is a point on the picture, in the picture's own pixels; `width` is the picture's width.
const Lens = ({ front, back, spots, width, className = "", children }) => {
  const stage = useRef(null);
  const [spot, setSpot] = useState(0);
  const [held, setHeld] = useState(false);
  const [following, setFollowing] = useState(false);
  const [all, setAll] = useState(false);

  const place = (x, y) => {
    stage.current.style.setProperty("--x", `${x * 100}%`);
    stage.current.style.setProperty("--y", `${y * 100}%`);
  };

  // Returns false when the spot is cropped out, as on a phone.
  const visit = useCallback((i) => {
    const box = stage.current.getBoundingClientRect();
    const picture = stage.current.querySelector(".fit").getBoundingClientRect();
    const scale = picture.width / width;
    const x = (picture.left - box.left + spots[i].at[0] * scale) / box.width;
    const y = (picture.top - box.top + spots[i].at[1] * scale) / box.height;
    if (x > 0.95 || y > 0.95) return false;
    place(x, y);
    return true;
  }, [spots, width]);

  useEffect(() => {
    if (held) return;
    visit(spot);
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const timer = setTimeout(() => {
      let next = (spot + 1) % spots.length;
      if (!visit(next)) next = 0;
      setSpot(next);
    }, 4500);
    return () => clearTimeout(timer);
  }, [held, spot, spots, visit]);

  const follow = (e) => {
    const box = stage.current.getBoundingClientRect();
    place((e.clientX - box.left) / box.width, (e.clientY - box.top) / box.height);
    setHeld(true);
    setFollowing(true);
    setSpot(-1);
  };

  const jump = (i) => {
    setHeld(true);
    setFollowing(false);
    setAll(false);
    setSpot(i);
    visit(i);
  };

  return (
    <div className={`lens ${className}`}>
      <div ref={stage} className={`stage${following ? " following" : ""}${all ? " all" : ""}`} onPointerDown={follow} onPointerMove={follow}>
        <div className="layer">{front}</div>
        <div className="layer behind-layer">{back}</div>
        <span className="ring" aria-hidden="true" />
      </div>
      <div className="lens-bar">
        <div>{children}</div>
        <div className="spots">
          {spots.map(({ name, wide }, i) => (
            <button key={name} type="button" className={wide ? "wide" : ""} aria-pressed={!all && spot === i} onClick={() => jump(i)}>{name}</button>
          ))}
          <button type="button" aria-pressed={all} onClick={() => { setHeld(true); setAll(!all); }}>All the code</button>
        </div>
      </div>
    </div>
  );
};

export default Lens;
