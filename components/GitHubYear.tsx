"use client";

import { useEffect, useRef, useState } from "react";

// Daily contribution counts from 14 Dec 2025, one char per day (char code - 48). Snapshot from 15 Dec 2026.
const DATA =
  "02000000222000020002000022200002000010032000231200333230051304000C>490071400003401000816080044004000733600962:0008506600630<900520020032600000020200020050020346002234200420300009322003222500243000012004003001000002300000000000124000530120000030002335300260610060033006000100002200006:18000007000062020000162000002000573000030002000203:00;701000:2400001250200040000001";

const MONTHS = ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"];

const counts = [...DATA].map((c) => c.charCodeAt(0) - 48);
const day = (i: number) => new Date(2025, 11, 14 + i);
const fmt = (d: Date) => `${d.getDate()} ${MONTHS[d.getMonth()]} ${d.getFullYear()}`;
const plural = (n: number, w: string) => `${n} ${w}${n === 1 ? "" : "s"}`;

const max = Math.max(...counts);
const busiest = counts.indexOf(max);
let longest = 0;
for (let i = 0, run = 0; i < counts.length; i++) {
  run = counts[i] ? run + 1 : 0;
  longest = Math.max(longest, run);
}

const STATS: [string, number][] = [
  ["contributions", counts.reduce((a, b) => a + b, 0)],
  ["active days", counts.filter(Boolean).length],
  ["days, longest streak", longest],
];

const shade = (x: number) =>
  x === max ? "#ff6a3d" : x > 9 ? "#14201b" : x > 5 ? "#2f5a4b" : x > 2 ? "#6b9080" : x ? "#a3bdb1" : "#cbd6d1";

// Month labels at the first week of each new month (skipping the partial first one).
const LABELS: { x: number; t: string }[] = [];
for (let i = 0, last = -1; i < counts.length; i += 7) {
  const m = day(i + 6).getMonth();
  if (m !== last && i / 7 < 52) {
    if (last >= 0 || i) LABELS.push({ x: (i / 7) * 18, t: MONTHS[m].slice(0, 3) });
    last = m;
  }
}

export default function GitHubYear() {
  const [sel, setSel] = useState(busiest);
  const boxRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    boxRef.current!.scrollLeft = 9999; // show the most recent weeks first on narrow screens
  }, []);

  const pick = (e: React.SyntheticEvent) => {
    const i = (e.target as SVGElement).dataset?.i;
    if (i) setSel(+i);
  };

  return (
    <div id="git">
      <div className="gh">
        <div>
          <h3>My GitHub year</h3>
          <p className="desc">
            MongoDB, Express, React, Node, Next.js, Angular, SQL, Python and Tailwind.{" "}
            <a href="https://github.com/ddileep01">See ddileep01 on GitHub</a>
          </p>
        </div>
        <dl>
          {STATS.map(([t, d]) => (
            <div key={t}>
              <dt>{t}</dt>
              <dd>{d}</dd>
            </div>
          ))}
        </dl>
      </div>

      <div
        id="hm"
        ref={boxRef}
        tabIndex={0}
        role="group"
        aria-label="GitHub contributions by day over the last year"
        onPointerOver={pick}
        onClick={pick}
      >
        <svg viewBox={`-1 0 ${Math.ceil(counts.length / 7) * 18} 150`} aria-hidden="true">
          <g fill="#14201b" fontSize="13" style={{ fontFamily: "var(--sa)" }}>
            {LABELS.map((l) => (
              <text key={l.x} x={l.x} y="13">
                {l.t}
              </text>
            ))}
          </g>
          {counts.map((x, i) => (
            <rect
              key={i}
              data-i={i}
              x={Math.floor(i / 7) * 18}
              y={22 + (i % 7) * 18}
              width="15"
              height="15"
              rx="3"
              fill={shade(x)}
              className={i === sel ? "on" : undefined}
            />
          ))}
        </svg>
      </div>

      <div className="gf">
        <span aria-live="polite">
          {plural(counts[sel], "contribution")} on {fmt(day(sel))}
        </span>
        <span>Snapshot from 15 December 2026</span>
      </div>
    </div>
  );
}
