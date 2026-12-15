"use client";

import { useState } from "react";
import Petals from "./Petals";

const OCCASIONS: [title: string, bg: string, petal: string, ink: string, n: number][] = [
  ["Wedding", "#7a1230", "#f3b33d", "#ffe9d6", 16],
  ["Birthday", "#ffcf3f", "#e0245e", "#3a0a1c", 8],
  ["Half saree", "#0f5a4f", "#ff9fb8", "#fff3df", 12],
  ["House warming", "#f2e6ff", "#5a2ca0", "#2b0f57", 10],
];

export default function InviteCards() {
  const [sel, setSel] = useState(0);
  const [title, bg, petal, ink, n] = OCCASIONS[sel];

  return (
    <div className="inv">
      <svg id="cd" viewBox="0 0 300 440" role="img" aria-label={`Animated ${title.toLowerCase()} invitation design`}>
        <rect width="300" height="440" fill={bg} />
        <Petals x={150} y={160} r={128} n={n} color={petal} className="sp" />
        <Petals x={150} y={160} r={78} n={n} color={ink} className="sp r" />
        <circle cx="150" cy="160" r="26" fill={bg} />
        <circle cx="150" cy="160" r="12" fill={petal} />
        <g fill={ink} textAnchor="middle">
          <text x="150" y="346" fontSize={title.length > 10 ? 36 : 44} letterSpacing="-1" style={{ fontFamily: "var(--se)" }}>
            {title}
          </text>
          <text x="150" y="380" fontSize="15" style={{ fontFamily: "var(--sa)" }}>
            You are invited
          </text>
        </g>
      </svg>
      <div>
        <h2>
          I run an <span style={{ whiteSpace: "nowrap" }}>e-invite</span> business
        </h2>
        <p>
          FXBazaar makes video invitations for weddings, birthdays and other family events. Each one is edited with
          your names and dates, ready to share on a phone. <a href="https://fx-bazaar.vercel.app/">Order an invite</a>
        </p>
        <div className="occ">
          {OCCASIONS.map(([t], i) => (
            <button key={t} className={i === sel ? "on" : undefined} aria-pressed={i === sel} onClick={() => setSel(i)}>
              {t}
            </button>
          ))}
        </div>
        <p className="note">Sample designs drawn for this page.</p>
      </div>
    </div>
  );
}
