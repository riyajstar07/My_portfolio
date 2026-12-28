import { useLayoutEffect, useRef } from "react";

const W = 968;
const H = 606;

// Each block sits exactly on the part of the screenshot it runs. The code is from the WasteRoute repo.
const blocks = [
  { at: [0, 0, 194, 606], call: "hasRole(\"ADMIN\")", code: "requestMatchers(\n \"/admin/**\",\n \"/dashboard/**\",\n \"/reports/**\")\n\nJWT on every call\nvalid for 12 h" },
  { at: [224, 14, 420, 62], call: "every 30 s", code: "setInterval(load, 30000)" },
  { at: [660, 14, 277, 62], call: "GET /reports/export", code: "last 200 dumps → CSV" },
  { at: [224, 87, 713, 76], call: "GET /ai/admin-summary", code: "dashboard.summary()\n  → Claude → 3 to 4 sentences in simple Hindi" },
  { at: [224, 183, 142, 91], call: "tons", code: "sum(loadTons)\nwhere dumpedAt\n  > startOfDay" },
  { at: [367, 183, 142, 91], call: "trips", code: "countBy\nDumpedAtAfter(\n  startOfDay)" },
  { at: [510, 183, 142, 91], call: "escalations", code: "red for 4 h\n.filter(\n ::isEscalated)" },
  { at: [653, 183, 141, 91], call: "complaints", code: "countBy\nStatusNot(\n  RESOLVED)" },
  { at: [795, 183, 142, 91], call: "response", code: "avg(clearedAt\n  - redSince)\nlast 7 days" },
  { at: [224, 293, 393, 91], call: "GET /points", code: "fill < 60 green, < 80 yellow, else red\nround(load * 100 / capacity)" },
  { at: [224, 393, 393, 213], call: "POST /reservations", code: "@Query(\"select * from dump_points\n  where id = :id for update\")\nOptional<DumpPoint> lockById(Long id);\n\nif (free < van.getCapacityTons())\n  throw new ApiException(\n    CONFLICT, \"NO_SPACE\", …)" },
  { at: [636, 293, 302, 240], call: "GET /dashboard/busiest-points", code: "logs.findByDumpedAtAfter(\n    now().minusDays(7))\n  .collect(groupingBy(\n    DumpLog::getPoint,\n    summingDouble(\n      DumpLog::getLoadTons)))\n  … .limit(6)" },
  { at: [636, 543, 302, 63], call: "POST /ai/command", code: "voice in Hindi → Claude → action" },
];

// Both layers are drawn at the size of the screenshot and scaled together, so they always line up.
export const Fit = ({ children }) => {
  const box = useRef(null);

  useLayoutEffect(() => {
    const el = box.current;
    const fit = () => {
      const width = el.parentElement.clientWidth;
      // On a phone the text would get too small, so show a part of the screen instead.
      const scale = Math.max(width / W, 0.74);
      el.style.setProperty("--scale", scale);
      el.style.setProperty("--shift", `${width / W < 0.74 ? -Math.min(212, W - width / scale) : 0}px`);
    };
    const watch = new ResizeObserver(fit);
    watch.observe(el.parentElement);
    fit();
    return () => watch.disconnect();
  }, []);

  return <div ref={box} className="fit" style={{ width: W, height: H }}>{children}</div>;
};

export const WasteRouteFront = () => (
  <Fit><img src="/images/wasteroute-admin.webp" width={W} height={H} alt="WasteRoute admin dashboard: today's numbers, a map of dumping points and the busiest points" draggable="false" /></Fit>
);

export const WasteRouteBack = () => (
  <Fit>
    {blocks.map(({ at: [left, top, width, height], call, code }) => (
      <div key={call} className="block" style={{ left, top, width, height }}>
        <strong>{call}</strong>
        <pre>{code}</pre>
      </div>
    ))}
  </Fit>
);
