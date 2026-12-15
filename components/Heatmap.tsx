"use client";

import { useEffect, useRef, useState } from "react";
import { useSeen } from "./motion";
import type { Day } from "@/lib/github";

const MONTHS = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
const SHADES = ["#1c1c1c", "#3d3d3d", "#6e6e6e", "#a9a9a9", "#ededed"];
const CELL = 12;
const PITCH = 15;
const LEFT = 30; // room for weekday labels
const TOP = 20; // room for month labels

const utc = (s: string) => new Date(`${s}T00:00:00Z`);
const fmt = (s: string) => {
  const d = utc(s);
  return `${d.getUTCDate()} ${MONTHS[d.getUTCMonth()]} ${d.getUTCFullYear()}`;
};
const describe = (d: Day) => `${d.count === 0 ? "No" : d.count} contribution${d.count === 1 ? "" : "s"} on ${fmt(d.date)}`;

/** GitHub-style calendar: one column per week, filling in left to right when it scrolls into view. */
export default function Heatmap({ days, highlight }: { days: Day[]; highlight: Day }) {
  const [sel, setSel] = useState<Day>(highlight);
  const [ref, seen] = useSeen<HTMLDivElement>();
  const scroller = useRef<HTMLDivElement>(null);

  useEffect(() => {
    scroller.current!.scrollLeft = 9999; // newest weeks first on narrow screens
  }, []);

  const offset = utc(days[0].date).getUTCDay();
  const weeks = Math.ceil((days.length + offset) / 7);
  const width = LEFT + weeks * PITCH;
  const height = TOP + 7 * PITCH;

  // A month label over the first week that starts in a new month.
  const labels: { x: number; t: string }[] = [];
  let last = -1;
  days.forEach((d, i) => {
    const pos = i + offset;
    if (pos % 7 !== 0) return;
    const m = utc(d.date).getUTCMonth();
    if (m !== last) {
      if (last !== -1 || utc(d.date).getUTCDate() <= 7) labels.push({ x: LEFT + Math.floor(pos / 7) * PITCH, t: MONTHS[m] });
      last = m;
    }
  });

  const pick = (e: React.SyntheticEvent) => {
    const i = (e.target as SVGElement).dataset?.i;
    if (i) setSel(days[+i]);
  };

  return (
    <div ref={ref} className={`heatmap ${seen ? "in" : ""}`}>
      <div className="hm-scroll" ref={scroller} tabIndex={0} role="group" aria-label="GitHub contributions per day over the last year">
        <svg viewBox={`0 0 ${width} ${height}`} style={{ minWidth: width }} onPointerOver={pick} onClick={pick} aria-hidden="true">
          <g className="hm-label">
            {labels.map((l) => (
              <text key={l.x} x={l.x} y={11}>
                {l.t}
              </text>
            ))}
            {["Mon", "Wed", "Fri"].map((t, i) => (
              <text key={t} x={0} y={TOP + (1 + i * 2) * PITCH + 10}>
                {t}
              </text>
            ))}
          </g>
          {days.map((d, i) => {
            const pos = i + offset;
            const week = Math.floor(pos / 7);
            return (
              <rect
                key={d.date}
                data-i={i}
                x={LEFT + week * PITCH}
                y={TOP + (pos % 7) * PITCH}
                width={CELL}
                height={CELL}
                rx={2.5}
                fill={SHADES[Math.min(d.level, 4)]}
                className={d.date === sel.date ? "on" : undefined}
                style={{ transitionDelay: `${week * 0.012}s` }}
              />
            );
          })}
        </svg>
      </div>
      <div className="hm-foot">
        <span aria-live="polite">{describe(sel)}</span>
        <span className="legend" aria-hidden="true">
          Less
          {SHADES.map((c) => (
            <i key={c} style={{ background: c }} />
          ))}
          More
        </span>
      </div>
    </div>
  );
}
