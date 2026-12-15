"use client";

import { useEffect, useRef, useState } from "react";
import { RevealHeading } from "./Words";

const EMAIL = "dileep18052001@gmail.com";

export default function Contact() {
  const [copyLabel, setCopyLabel] = useState("Copy email");
  const [telugu, setTelugu] = useState(false);
  const [fading, setFading] = useState(false);
  const timers = useRef<ReturnType<typeof setTimeout>[]>([]);

  useEffect(() => () => timers.current.forEach(clearTimeout), []);

  const later = (fn: () => void, ms: number) => timers.current.push(setTimeout(fn, ms));

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(EMAIL);
      setCopyLabel("Email copied");
    } catch {
      setCopyLabel("Select the address to copy");
    }
    later(() => setCopyLabel("Copy email"), 2200);
  };

  const flipName = () => {
    setFading(true);
    later(() => {
      setTelugu((t) => !t);
      setFading(false);
    }, 200);
  };

  return (
    <section className="b" id="contact">
      <div className="in">
        <div className="two">
          <RevealHeading>Have something to build, predict or animate?</RevealHeading>
          <div>
            <a id="em" href={`mailto:${EMAIL}`}>
              {EMAIL}
            </a>
            <br />
            <button className="cta" onClick={copy}>
              {copyLabel}
            </button>
          </div>
        </div>

        <button
          id="nm"
          aria-label="Dileep. Switch between Telugu and English"
          style={{ opacity: fading ? 0 : 1 }}
          onClick={flipName}
        >
          {telugu ? "దిలీప్" : "Dileep"}
        </button>

        <footer>
          <span>Dileep, Hyderabad</span>
          <span>
            <a href="https://github.com/ddileep01">GitHub</a> &nbsp;{" "}
            <a href="https://www.instagram.com/projects_dileep/">Instagram</a>
          </span>
          <a href="#top">Back to top</a>
        </footer>
      </div>
    </section>
  );
}
