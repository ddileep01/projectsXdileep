"use client";

import { useEffect, useRef, useState } from "react";

/** True once the element has scrolled into view (or immediately if `now`). */
export function useSeen<T extends Element>(now = false) {
  const ref = useRef<T>(null);
  const [seen, setSeen] = useState(false);
  useEffect(() => {
    if (now) {
      const t = requestAnimationFrame(() => setSeen(true));
      return () => cancelAnimationFrame(t);
    }
    const io = new IntersectionObserver(
      ([e]) => {
        if (e.isIntersecting) {
          setSeen(true);
          io.disconnect();
        }
      },
      { threshold: 0.2 },
    );
    io.observe(ref.current!);
    return () => io.disconnect();
  }, [now]);
  return [ref, seen] as const;
}

/** Fades and lifts its children in when they scroll into view. */
export function Reveal({
  children,
  className = "",
  delay = 0,
  now = false,
}: {
  children: React.ReactNode;
  className?: string;
  delay?: number;
  now?: boolean;
}) {
  const [ref, seen] = useSeen<HTMLDivElement>(now);
  return (
    <div ref={ref} className={`reveal ${seen ? "in" : ""} ${className}`} style={{ transitionDelay: `${delay}s` }}>
      {children}
    </div>
  );
}

/** A heading whose words un-blur one after another. */
export function BlurWords({
  text,
  as: Tag = "h2",
  className,
  now = false,
  delay = 0,
}: {
  text: string;
  as?: "h1" | "h2";
  className?: string;
  now?: boolean;
  delay?: number;
}) {
  const [ref, seen] = useSeen<HTMLHeadingElement>(now);
  return (
    <Tag ref={ref} className={`${className ?? ""} words ${seen ? "in" : ""}`} aria-label={text}>
      {text.split(" ").map((w, i) => (
        <span key={i} aria-hidden="true" style={{ transitionDelay: `${delay + i * 0.045}s` }}>
          {w}{" "}
        </span>
      ))}
    </Tag>
  );
}

/** Rolls each digit up from 0 to its value, like the reference's stat counters. */
export function Counter({ value, delay = 0 }: { value: string; delay?: number }) {
  const [ref, seen] = useSeen<HTMLSpanElement>();
  return (
    <span ref={ref} className="counter" aria-label={value}>
      {[...value].map((ch, i) =>
        /\d/.test(ch) ? (
          <span key={i} className="digit" aria-hidden="true">
            <span
              style={{
                transform: seen ? `translateY(-${+ch * 10}%)` : "none",
                transitionDelay: `${delay + i * 0.08}s`,
              }}
            >
              {"0123456789".split("").map((d) => (
                <span key={d}>{d}</span>
              ))}
            </span>
          </span>
        ) : (
          <span key={i} aria-hidden="true">
            {ch}
          </span>
        ),
      )}
    </span>
  );
}
