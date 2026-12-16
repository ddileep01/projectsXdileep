"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { useSeen } from "./motion";
import { features } from "@/lib/content";

type Item = (typeof features.items)[number];
type Preview =
  | { type: "video"; src: string; poster: string }
  | { type: "logos"; items: { src: string; alt: string }[] }
  | { type: "image"; src: string; alt: string }
  | { type: "text"; text: string };

/** How long each answer stays up while the section cycles on its own (ms). */
const CYCLE = 5000;

function Clip({ src, poster }: { src: string; poster: string }) {
  const ref = useRef<HTMLVideoElement>(null);
  useEffect(() => {
    if (!matchMedia("(prefers-reduced-motion: reduce)").matches) ref.current?.play().catch(() => {});
  }, []);
  return <video ref={ref} src={src} poster={poster} muted loop playsInline preload="metadata" disablePictureInPicture />;
}

function PreviewBox({ preview }: { preview: Preview }) {
  switch (preview.type) {
    case "video":
      return <Clip src={preview.src} poster={preview.poster} />;
    case "image":
      return <Image src={preview.src} alt={preview.alt} fill sizes="(min-width: 768px) 480px, 100vw" className="cover" unoptimized={preview.src.endsWith(".svg")} />;
    case "logos":
      return (
        <div className="paths-logos">
          {preview.items.map((l) => (
            <Image key={l.src} src={l.src} alt={l.alt} width={96} height={96} unoptimized={l.src.endsWith(".svg")} />
          ))}
        </div>
      );
    case "text":
      return <p className="paths-say">{preview.text}</p>;
  }
}

/**
 * "What brings you here?" The visitor finishes the sentence "I'm here to…" and gets a short answer
 * with a preview and a link. It cycles through the options on its own until someone picks one.
 */
export default function Features() {
  const [ref, seen] = useSeen<HTMLDivElement>();
  const [active, setActive] = useState(0);
  const [auto, setAuto] = useState(true);
  const [hover, setHover] = useState(false);
  const n = features.items.length;
  const item: Item = features.items[active];
  const cycling = auto && seen && !hover;

  useEffect(() => {
    if (!cycling || matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const t = setTimeout(() => setActive((a) => (a + 1) % n), CYCLE);
    return () => clearTimeout(t);
  }, [cycling, active, n]);

  const pick = (i: number) => {
    setAuto(false);
    setActive(i);
  };

  // Arrow keys move between options, as in any tab list.
  const onKey = (e: React.KeyboardEvent) => {
    const d = e.key === "ArrowRight" || e.key === "ArrowDown" ? 1 : e.key === "ArrowLeft" || e.key === "ArrowUp" ? -1 : 0;
    if (!d) return;
    e.preventDefault();
    const next = (active + d + n) % n;
    pick(next);
    document.getElementById(`path-tab-${next}`)?.focus();
  };

  return (
    <section id="crafts" className="section paths">
      <div
        ref={ref}
        className="paths-card"
        onMouseEnter={() => setHover(true)}
        onMouseLeave={() => setHover(false)}
      >
        <div className="paths-ask">
          <p className="eyebrow">{features.eyebrow}</p>
          <h2 className="display sm">{features.title}</h2>
          <p className="paths-lead">
            {features.lead}
            <span className="dots" aria-hidden="true">…</span>
          </p>
          <div className="paths-options" role="tablist" aria-label={features.lead} onKeyDown={onKey}>
            {features.items.map((it, i) => (
              <button
                key={it.label}
                id={`path-tab-${i}`}
                role="tab"
                aria-selected={i === active}
                aria-controls="path-panel"
                tabIndex={i === active ? 0 : -1}
                className={i === active ? "on" : ""}
                onClick={() => pick(i)}
              >
                {it.label}
                {i === active && cycling && <span key={active} className="timer" style={{ animationDuration: `${CYCLE}ms` }} aria-hidden="true" />}
              </button>
            ))}
          </div>
          <p className="paths-hint">{auto ? features.hint : " "}</p>
        </div>

        <div id="path-panel" role="tabpanel" aria-labelledby={`path-tab-${active}`} className="paths-answer" key={active}>
          <div className={`paths-preview ${item.preview.type}`}>
            <PreviewBox preview={item.preview as Preview} />
          </div>
          <div className="paths-text">
            <p>{item.answer}</p>
            <Link className="btn sm" href={item.link.href}>
              {item.link.label} <span aria-hidden="true">→</span>
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
