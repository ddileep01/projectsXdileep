"use client";

import { useRef, useState } from "react";
import { Reveal } from "./motion";
import { reel } from "@/lib/content";

/** A vertical video framed by lines you can tap to jump to that moment. */
export default function Reel() {
  const video = useRef<HTMLVideoElement>(null);
  const [active, setActive] = useState<number | null>(null);
  const [sound, setSound] = useState(false);

  const jump = (i: number) => {
    setActive(i);
    const v = video.current;
    if (v) {
      v.currentTime = reel.lines[i].at;
      v.play().catch(() => {});
    }
  };

  const toggleSound = () => {
    const v = video.current;
    if (v) {
      v.muted = sound;
      if (!sound) v.play().catch(() => {});
    }
    setSound(!sound);
  };

  const line = (i: number, align: "left" | "right") => (
    <button
      key={i}
      type="button"
      className={`line ${align} ${active === i ? "on" : ""}`}
      onClick={() => jump(i)}
      aria-label={`Jump to: ${reel.lines[i].text}`}
    >
      {reel.lines[i].text}
    </button>
  );
  const half = Math.ceil(reel.lines.length / 2);
  const left = reel.lines.slice(0, half).map((_, i) => line(i, "right"));
  const right = reel.lines.slice(half).map((_, i) => line(i + half, "left"));

  return (
    <section id="reel" className="section reel">
      <Reveal className="center">
        <p className="eyebrow">{reel.eyebrow}</p>
        <h2 className="display lg narrow">{reel.title}</h2>
        <p className="sub">{reel.intro}</p>
      </Reveal>

      <Reveal className="reel-card hairline">
        <div className="reel-panel">
          <div className="reel-grid">
            <div className="lines desktop">{left}</div>
            <div className="phone hairline-soft">
              {reel.video ? (
                <video ref={video} src={reel.video} poster={reel.poster || undefined} muted loop playsInline autoPlay preload="metadata" />
              ) : (
                <div className="placeholder" aria-label="Reel video placeholder">
                  <span>9 : 16 reel</span>
                </div>
              )}
            </div>
            <div className="lines desktop">{right}</div>
            <div className="lines mobile">{reel.lines.map((_, i) => line(i, "left"))}</div>
          </div>
        </div>
        <div className="reel-foot">
          <div>
            <p className="t">{reel.caption}</p>
            <p className="s">{reel.sub}</p>
          </div>
          <button type="button" className="round pill" onClick={toggleSound} aria-label={sound ? "Mute" : "Play with sound"}>
            <svg viewBox="0 0 24 24" aria-hidden="true">
              <path d="M4 9v6h4l5 4V5L8 9z" fill="currentColor" />
              {sound ? (
                <path d="M16 8.5a5 5 0 0 1 0 7M18.5 6a8.5 8.5 0 0 1 0 12" />
              ) : (
                <path d="m17 9.5 5 5m0-5-5 5" />
              )}
            </svg>
          </button>
        </div>
      </Reveal>
    </section>
  );
}
