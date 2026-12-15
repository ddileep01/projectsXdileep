"use client";

import { useState } from "react";

const TIMES = [
  { cls: undefined, next: "Switch to daytime" },
  { cls: "day", next: "Switch to night" },
  { cls: "night", next: "Switch to sunset" },
];

/** kahani.mp4: hills and palms scrolling past a train window, with a sunset / day / night toggle. */
export default function TrainWindow() {
  const [t, setT] = useState(0);

  return (
    <div>
      <svg id="tr" className={TIMES[t].cls} viewBox="0 0 400 440" role="img" aria-label="Hills and palm trees passing a train window">
        <defs>
          <linearGradient id="sk" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" style={{ stopColor: "var(--s2)" }} />
            <stop offset="1" style={{ stopColor: "var(--s1)" }} />
          </linearGradient>
          <clipPath id="wn">
            <rect x="34" y="34" width="332" height="300" rx="34" />
          </clipPath>
          <path id="ha" d="M0 440V230C50 170 90 180 130 215S220 150 270 190 350 250 400 230V440Z" />
          <path id="hb" d="M0 440V280C60 250 110 262 170 278S300 240 400 280V440Z" />
          <g id="hc">
            <path d="M0 440V314C90 300 150 312 220 312S340 304 400 314V440Z" />
            <g id="pm">
              <path d="M78 320C82 280 80 250 88 214L94 214C90 250 92 284 90 320Z" />
              <path d="M91 216C70 196 48 202 38 222 58 212 74 212 91 216ZM91 216C112 196 134 202 144 222 124 212 108 212 91 216ZM91 216C84 190 64 182 48 186 68 194 80 202 91 216ZM91 216C98 190 118 182 134 186 114 194 102 202 91 216Z" />
            </g>
            <use href="#pm" x="196" y="14" />
          </g>
        </defs>
        <rect width="400" height="440" fill="#2b0a1a" />
        <g clipPath="url(#wn)">
          <rect width="400" height="440" fill="url(#sk)" />
          <circle cx="262" cy="132" r="38" style={{ fill: "var(--su)" }} />
          <g className="mv f" style={{ fill: "var(--h1)" }}>
            <use href="#ha" />
            <use href="#ha" x="400" />
          </g>
          <g className="mv" style={{ fill: "var(--h2)" }}>
            <use href="#hb" />
            <use href="#hb" x="400" />
          </g>
          <g className="mv n" style={{ fill: "var(--h3)" }}>
            <use href="#hc" />
            <use href="#hc" x="400" />
          </g>
        </g>
        <rect x="34" y="34" width="332" height="300" rx="34" fill="none" stroke="#f6b6ce" strokeWidth="8" />
        <path d="M34 120H366" stroke="#f6b6ce" strokeWidth="5" />
        <rect x="0" y="366" width="400" height="74" fill="#4d1530" />
        <path d="M268 366V338a8 8 0 0 1 8-8h34a8 8 0 0 1 8 8V366Z" fill="#fff3df" />
        <path d="M318 340c18-2 18 20 0 18" fill="none" stroke="#fff3df" strokeWidth="5" />
        <path d="M0 366H400" stroke="#f6b6ce" strokeWidth="3" />
      </svg>
      <h3>
        <a href="https://www.instagram.com/kahani.mp4/">kahani.mp4</a>
      </h3>
      <p>Travel edits and mini vlogs. Turning life into cinematic montages.</p>
      <button onClick={() => setT((t + 1) % 3)}>{TIMES[t].next}</button>
    </div>
  );
}
