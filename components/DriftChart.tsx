"use client";

import { useEffect, useRef, useState } from "react";

/** Filled bell curve across the full width, centred at c with spread z. */
function bell(w: number, base: number, top: number, c: number, z: number) {
  let p = `M0 ${base}`;
  for (let x = 0; x <= w; x += 4) p += `L${x} ${(base - top * Math.exp(-((x - c) ** 2) / (2 * z * z))).toFixed(1)}`;
  return `${p}L${w} ${base}Z`;
}

export default function DriftChart() {
  const ref = useRef<SVGSVGElement>(null);
  const [size, setSize] = useState({ w: 800, h: 400 });
  const [drift, setDrift] = useState(22);

  useEffect(() => {
    const el = ref.current!;
    const ro = new ResizeObserver(() => setSize({ w: el.clientWidth, h: el.clientHeight }));
    ro.observe(el);
    return () => ro.disconnect();
  }, []);

  const { w, h } = size;
  const v = drift / 100;
  const base = h - 34;
  const learned = w * 0.34;
  const live = learned + v * w * 0.34;
  const spread = w * 0.11;
  const top = h * 0.66;
  const apart = v > 0.3;
  const status = v < 0.3 ? "Still reliable" : v <= 0.55 ? "Keep watching" : "Time to retrain";

  return (
    <>
      <svg
        ref={ref}
        id="ch"
        viewBox={`0 0 ${w} ${h}`}
        role="img"
        aria-label="Two curves: the data the model learned from, and the live data moving away from it"
      >
        <path d={bell(w, base, top, learned, spread)} fill="#fff" fillOpacity=".2" stroke="#fff" strokeWidth="2" />
        <path d={bell(w, base, top, live, spread * (1 + v * 0.25))} fill={v > 0.55 ? "#ff6a3d" : "#8fa0ff"} fillOpacity=".72" />
        <path d={`M0 ${base}H${w}`} stroke="#fff" />
        <g fill="#fff" fontSize="15" textAnchor="middle" style={{ fontFamily: "var(--sa)" }}>
          {apart && (
            <text x={learned} y={h - 10}>
              Learned from
            </text>
          )}
          <text x={apart ? live : (learned + live) / 2} y={h - 10}>
            {apart ? "Seeing now" : "Learned from and seeing now"}
          </text>
        </g>
      </svg>
      <div className="ctl">
        <label htmlFor="dr">Drag to make the live data drift</label>
        <output htmlFor="dr">{status}</output>
        <input id="dr" type="range" min="0" max="100" value={drift} onChange={(e) => setDrift(+e.target.value)} />
      </div>
      <p className="note">Illustrative curves, not study results.</p>
    </>
  );
}
