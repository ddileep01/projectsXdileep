"use client";

import { Fragment, useEffect, useRef, useState } from "react";

/** Splits text into words that blur in one after another. */
export function WordSpans({ text }: { text: string }) {
  return text.split(" ").map((w, j) => (
    <Fragment key={j}>
      <i style={{ animationDelay: `${j * 0.08}s` }}>{w}</i>{" "}
    </Fragment>
  ));
}

/** An h2 whose words animate in the first time it scrolls into view. */
export function RevealHeading({ children }: { children: string }) {
  const ref = useRef<HTMLHeadingElement>(null);
  const [go, setGo] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el || matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const io = new IntersectionObserver(
      ([e]) => {
        if (e.isIntersecting) {
          setGo(true);
          io.disconnect();
        }
      },
      { threshold: 0.4 },
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  return (
    <h2 ref={ref} className={go ? "go" : undefined}>
      {go ? <WordSpans text={children} /> : children}
    </h2>
  );
}
