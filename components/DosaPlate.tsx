"use client";

import { useState } from "react";

const MAX_BITES = 5;

/** Daily Crave: a dosa with three chutneys that loses a bite on each click. */
export default function DosaPlate() {
  const [bites, setBites] = useState(0);

  return (
    <div>
      <svg viewBox="0 0 400 440" role="img" aria-label="A dosa on a steel plate with three chutneys">
        <defs>
          <mask id="bm">
            <rect width="400" height="440" fill="#fff" />
            {/* Each bite is a scalloped black cut-out, working in from the right. */}
            {Array.from({ length: bites }, (_, i) => {
              const x = 346 - i * 62;
              return (
                <g key={i}>
                  {[218, 246, 274, 300].map((y, j) => (
                    <circle key={y} cx={x + (j % 2 ? -8 : 4)} cy={y} r="22" />
                  ))}
                  <rect x={x} y="190" width="80" height="130" />
                </g>
              );
            })}
          </mask>
        </defs>
        <rect width="400" height="440" fill="#0f5a4f" />
        <ellipse cx="212" cy="236" rx="172" ry="172" fill="#083a33" />
        <circle cx="200" cy="220" r="172" fill="#c9d0d2" />
        <circle cx="200" cy="220" r="158" fill="#e9edee" />
        <path d="M60 150A158 158 0 0 1 160 67" fill="none" stroke="#fff" strokeWidth="8" strokeLinecap="round" />
        <g fill="#a9b2b5">
          <circle cx="122" cy="150" r="38" />
          <circle cx="204" cy="122" r="38" />
          <circle cx="286" cy="150" r="38" />
        </g>
        <circle cx="120" cy="147" r="31" fill="#fdf8ea" />
        <circle cx="202" cy="119" r="31" fill="#d63c1f" />
        <circle cx="284" cy="147" r="31" fill="#6ea534" />
        <g fill="#3f6b1d">
          <circle cx="112" cy="140" r="3" />
          <circle cx="128" cy="152" r="3" />
          <circle cx="196" cy="112" r="3" />
          <circle cx="212" cy="126" r="3" />
        </g>
        <g mask="url(#bm)">
          <path d="M62 262C60 232 92 216 200 212S340 230 340 258 310 304 200 308 64 294 62 262Z" fill="#b96a17" />
          <path d="M62 256C60 228 92 212 200 208S340 226 340 252 310 292 200 296 64 286 62 256Z" fill="#eda83a" />
          <path d="M78 262C140 244 260 240 326 254" fill="none" stroke="#b96a17" strokeWidth="5" strokeLinecap="round" />
          <g fill="#cf7d1f">
            <ellipse cx="120" cy="234" rx="16" ry="5" />
            <ellipse cx="196" cy="226" rx="22" ry="5" />
            <ellipse cx="270" cy="232" rx="17" ry="5" />
            <ellipse cx="160" cy="276" rx="20" ry="5" />
            <ellipse cx="244" cy="272" rx="22" ry="5" />
          </g>
        </g>
      </svg>
      <h3>
        <a href="https://www.instagram.com/dailycrave.frames/">Daily Crave</a>
      </h3>
      <p>Food vlogging around Hyderabad. We went out for just coffee and somehow ordered half the menu.</p>
      <button onClick={() => setBites((b) => (b + 1) % (MAX_BITES + 1))}>
        {bites === MAX_BITES ? "Order another" : "Take a bite"}
      </button>
    </div>
  );
}
