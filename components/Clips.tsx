"use client";

import { useEffect, useRef, useState } from "react";
import { clips } from "@/lib/content";

type Clip = (typeof clips.items)[number] & { position?: string };

/** Enough tiles in one pass to cover very wide screens before the loop repeats. */
const MIN_TILES = 8;

/** A silent looping preview that only plays while it's on screen. */
function LoopVideo({ clip }: { clip: Clip }) {
  const ref = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    const v = ref.current!;
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) return; // poster only
    const io = new IntersectionObserver(
      ([e]) => {
        if (e.isIntersecting) v.play().catch(() => {});
        else v.pause();
      },
      { rootMargin: "0px 200px" },
    );
    io.observe(v);
    return () => io.disconnect();
  }, []);

  return (
    <video
      ref={ref}
      src={clip.src}
      poster={clip.poster}
      muted
      loop
      playsInline
      preload="none"
      disablePictureInPicture
      style={clip.position ? { objectPosition: clip.position } : undefined}
    />
  );
}

export default function Clips() {
  const items = clips.items as Clip[];
  const [open, setOpen] = useState<Clip | null>(null);
  const dialog = useRef<HTMLDialogElement>(null);
  const player = useRef<HTMLVideoElement>(null);

  // Open the full video with sound from the start; the click itself allows audio playback.
  useEffect(() => {
    const d = dialog.current!;
    const v = player.current!;
    if (open) {
      if (!d.open) d.showModal();
      v.currentTime = 0;
      v.muted = false;
      v.play().catch(() => {});
    } else {
      v.pause();
      if (d.open) d.close();
    }
  }, [open]);

  if (!items.length) return null;
  const pass: Clip[] = [];
  while (pass.length < MIN_TILES) pass.push(...items);

  return (
    <div id="clips" className={`clips ${open ? "paused" : ""}`}>
      <div className="marquee last">
        <div className="track" style={{ animationDuration: `${pass.length * 9}s` }}>
          {[...pass, ...pass].map((c, i) => {
            const copy = i >= items.length; // later repeats are hidden from screen readers and keyboard
            return (
              <button
                key={i}
                type="button"
                className="clip"
                onClick={() => setOpen(c)}
                aria-hidden={copy || undefined}
                tabIndex={copy ? -1 : undefined}
                aria-label={`Play ${c.title} with sound`}
              >
                <LoopVideo clip={c} />
                <span className="clip-shade" aria-hidden="true" />
                <span className="clip-play" aria-hidden="true">
                  <svg viewBox="0 0 24 24">
                    <path d="M8 5.5v13l11-6.5z" fill="currentColor" />
                  </svg>
                </span>
                <span className="clip-meta" aria-hidden="true">
                  <b>{c.title}</b>
                  <span>{c.note}</span>
                </span>
              </button>
            );
          })}
        </div>
        <p className="clips-hint">
          <svg viewBox="0 0 24 24" aria-hidden="true">
            <path d="M4 9v6h4l5 4V5L8 9z" fill="currentColor" />
            <path d="M16 8.5a5 5 0 0 1 0 7M18.5 6a8.5 8.5 0 0 1 0 12" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
          </svg>
          {clips.hint}
        </p>
      </div>

      <dialog
        ref={dialog}
        className="player"
        aria-label={open ? `${open.title}: ${open.note}` : "Video player"}
        onClose={() => setOpen(null)}
        onClick={(e) => e.target === e.currentTarget && setOpen(null)} // click on the backdrop closes
      >
        <div className="player-frame">
          <video ref={player} src={open?.src} poster={open?.poster} controls playsInline />
          <div className="player-bar">
            <p>
              <b>{open?.title}</b> <span>{open?.note}</span>
            </p>
            <button type="button" className="round pill" onClick={() => setOpen(null)} aria-label="Close video">
              <svg viewBox="0 0 24 24" aria-hidden="true">
                <path d="M6 6l12 12M18 6L6 18" />
              </svg>
            </button>
          </div>
        </div>
      </dialog>
    </div>
  );
}
